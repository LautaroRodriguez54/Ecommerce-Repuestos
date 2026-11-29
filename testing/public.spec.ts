import { expect, test } from "@playwright/test";

test("presenta las páginas públicas y los formularios de acceso", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("body")).toBeVisible();
  await page.goto("/login");
  await expect(page.locator('input[type="email"]')).toBeVisible();
  await expect(page.locator('input[type="password"]')).toBeVisible();
  await page.goto("/register");
  await expect(page).toHaveURL(/\/login/);
});

test("protege administración y datos privados sin sesión", async ({ page, request }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/login\?next=/);
  expect((await request.get("/api/carrito")).status()).toBe(401);
  expect((await request.get("/api/ordenes")).status()).toBe(401);
  expect((await request.get("/api/ordenes/admin")).status()).toBe(401);
});
