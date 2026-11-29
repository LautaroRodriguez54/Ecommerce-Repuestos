import { expect, test, type APIRequestContext } from "@playwright/test";

async function login(request: APIRequestContext, email: string, password: string) {
  const response = await request.post("/api/auth/login", { data: { email, password } });
  expect(response.status()).toBe(200);
}

test("una cookie inventada no da acceso a páginas protegidas ni a la API", async ({ page }) => {
  await page.context().addCookies([{ name: "session", value: "inventada", url: "http://127.0.0.1:3100" }]);
  for (const path of ["/admin", "/register", "/panel"]) {
    await page.goto(path);
    await expect(page).toHaveURL(/\/acceso-denegado\?reason=unauthenticated|\/login\?next=/);
    await expect(page.getByRole("heading", { name: /GESTIÓN DE|PANEL DE USUARIO|CREAR USUARIO/ })).toHaveCount(0);
  }
  expect((await page.request.get("/api/ordenes/admin")).status()).toBe(401);
});

test("cliente y administrador solo acceden a páginas de su rol", async ({ browser }) => {
  const client = await browser.newContext({ baseURL: "http://127.0.0.1:3100" });
  const admin = await browser.newContext({ baseURL: "http://127.0.0.1:3100" });
  try {
    await login(client.request, process.env.E2E_USER_EMAIL!, process.env.E2E_USER_PASSWORD!);
    await login(admin.request, process.env.E2E_ADMIN_EMAIL!, process.env.E2E_ADMIN_PASSWORD!);
    const clientPage = await client.newPage();
    const adminPage = await admin.newPage();
    for (const path of ["/admin", "/register"]) {
      await clientPage.goto(path);
      await expect(clientPage).toHaveURL(/\/acceso-denegado\?reason=admin-required|\/$/);
      await expect(clientPage.getByRole("heading", { name: /GESTIÓN DE|CREAR USUARIO/ })).toHaveCount(0);
    }
    await clientPage.goto("/panel");
    await expect(clientPage.getByText("PANEL DE USUARIO")).toBeVisible();
    for (const path of ["/admin", "/register"]) {
      await adminPage.goto(path);
      await expect(adminPage.getByRole("heading", { name: path === "/admin" ? /GESTIÓN DE/ : /CREAR USUARIO/ })).toBeVisible();
    }
    await adminPage.goto("/panel");
    await expect(adminPage).toHaveURL(/\/acceso-denegado\?reason=client-required|\/$/);
    await expect(adminPage.getByText("PANEL DE USUARIO")).toHaveCount(0);
  } finally {
    await client.close();
    await admin.close();
  }
});
