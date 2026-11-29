import { expect, test } from "@playwright/test";

test("las imágenes de Nosotros y el placeholder están disponibles", async ({ page, request }) => {
  for (const path of ["/aboutusImages/almacen.webp", "/aboutusImages/trabajador.webp", "/images/product-placeholder.webp"]) {
    expect((await request.get(path)).status()).toBe(200);
  }
  await page.goto("/nosotros");
  await expect(page.getByRole("img", { name: "Trabajador en el depósito de repuestos" })).toBeVisible();
});

test("el carrito muestra productos reales y usa el placeholder si falta una foto", async ({ page }) => {
  await page.route("**/api/carrito", (route) => route.fulfill({ json: { success: true, data: {
    id: "cart-test", items: [{ id: "item-test", productId: "in-cart", quantity: 1,
      product: { id: "in-cart", name: "En carrito", image: null, price: 100, stock: 5 } }],
  } } }));
  await page.route("**/api/ordenes/resumen?**", (route) => route.fulfill({ json: { success: true, data: {
    netTotal: 100, bonusAmount: 25, paymentDiscountAmount: 24, vatAmount: 21, total: 72,
  } } }));
  await page.route("**/api/productos", (route) => route.fulfill({ json: { success: true, data: [
    { id: "in-cart", name: "En carrito", sku: "A", image: null, price: 100, stock: 5, category: null, model: null },
    { id: "real-product", name: "Otro repuesto", sku: "B", image: null, price: 200, stock: 5, category: null, model: null },
  ] } }));
  await page.goto("/carrito");
  await expect(page.locator('a[href="/productos/real-product"]')).toBeVisible();
  await expect(page.getByRole("img", { name: "Otro repuesto" })).toHaveAttribute("src", /product-placeholder/);
  await expect(page.getByRole("img", { name: "En carrito" })).toHaveAttribute("src", /product-placeholder/);
  await expect(page.locator('a[href="/productos/in-cart"]')).toHaveCount(1);
});
