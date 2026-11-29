import { test, expect, type Page } from '@playwright/test';

const userEmail = process.env.E2E_USER_EMAIL;
const userPassword = process.env.E2E_USER_PASSWORD;
const adminEmail = process.env.E2E_ADMIN_EMAIL;
const adminPassword = process.env.E2E_ADMIN_PASSWORD;
if (!userEmail || !userPassword || !adminEmail || !adminPassword) throw new Error('Faltan credenciales E2E');
test.describe.configure({ mode: 'serial' });
let orderId: string;

async function login(page: Page, email: string, password: string) {
  await page.goto('/login');
  await page.locator('input[name="email"]').fill(email);
  await page.locator('input[name="password"]').fill(password);
  const response = page.waitForResponse(r => r.url().includes('/api/auth/login') && r.request().method() === 'POST');
  await page.getByRole('button', { name: 'Enviar' }).click();
  expect((await response).status()).toBe(200);
}

test('cliente: acceso, catálogo, carrito, pedido y restricción de administración', async ({ page }) => {
  await login(page, userEmail!, userPassword!);
  const forbidden = await page.request.get('/api/ordenes/admin');
  expect(forbidden.status()).toBe(403);
  await page.goto('/productos');
  await page.getByRole('searchbox', { name: 'Buscar repuestos' }).fill('Repuesto E2E');
  await page.getByRole('link', { name: /Ver detalle de Repuesto E2E/ }).click();
  const add = page.waitForResponse(r => r.url().endsWith('/api/carrito/items') && r.request().method() === 'POST');
  await page.getByRole('button', { name: 'Agregar al carrito' }).click();
  expect((await add).status()).toBe(201);
  await page.goto('/carrito');
  await expect(page.getByText('Repuesto E2E')).toBeVisible();
  const order = page.waitForResponse(r => r.url().endsWith('/api/ordenes') && r.request().method() === 'POST');
  await page.getByRole('button', { name: 'Realizar pedido' }).click();
  const created = await order;
  expect(created.status()).toBe(201);
  orderId = (await created.json()).data.id;
  expect(orderId).toBeTruthy();
  await expect(page.getByText('¡Tu pedido fue generado!')).toBeVisible();
});

test('administrador: ingreso, consulta de pedidos y usuarios', async ({ page }) => {
  await login(page, adminEmail!, adminPassword!);
  await page.goto('/admin');
  await expect(page.getByRole('heading', { name: 'GESTIÓN DE PEDIDOS' })).toBeVisible();
  await expect(page.getByPlaceholder('Buscar por cliente, producto, fecha o ID...')).toBeVisible();
  expect((await page.request.get('/api/ordenes/admin')).status()).toBe(200);
  await page.getByPlaceholder('Buscar por cliente, producto, fecha o ID...').fill(orderId);
  const row = page.locator('tbody tr').filter({ hasText: orderId });
  await expect(row).toBeVisible();
  await row.locator('button').last().click();
  await expect(page.getByText('ACTUALIZAR PEDIDO')).toBeVisible();
  await page.locator('form select').selectOption({ label: 'Preparando' });
  const update = page.waitForResponse(r => /\/api\/ordenes\//.test(r.url()) && r.request().method() === 'PATCH');
  await page.getByRole('button', { name: 'Actualizar' }).click();
  expect((await update).status()).toBe(200);
  await expect(row.getByText('Preparando')).toBeVisible();
  await page.goto('/admin?tab=users');
  await expect(page.getByRole('heading', { name: 'GESTIÓN DE USUARIOS' })).toBeVisible();
  await page.getByPlaceholder('Buscar por cliente, email o ID...').fill(userEmail!);
  await expect(page.getByText(userEmail!)).toBeVisible();
});
