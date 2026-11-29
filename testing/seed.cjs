const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const url = process.env.E2E_DATABASE_URL;
if (!url) throw new Error('Falta E2E_DATABASE_URL');
const parsed = new URL(url);
if (!['localhost', '127.0.0.1', '::1'].includes(parsed.hostname) || parsed.pathname !== '/ecommerce_e2e') {
  throw new Error('Se requiere una base local dedicada llamada ecommerce_e2e');
}
const { E2E_USER_EMAIL, E2E_USER_PASSWORD, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD } = process.env;
if (![E2E_USER_EMAIL, E2E_USER_PASSWORD, E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD].every(Boolean)) throw new Error('Faltan credenciales E2E');
const db = new PrismaClient({ datasources: { db: { url } } });
async function main() {
  for (const [email, password, name, role] of [[E2E_USER_EMAIL, E2E_USER_PASSWORD, 'Cliente E2E', 'CLIENT'], [E2E_ADMIN_EMAIL, E2E_ADMIN_PASSWORD, 'Admin E2E', 'ADMIN']]) {
    const hash = await bcrypt.hash(password, 12);
    await db.user.upsert({ where: { email }, create: { name, email, password: hash, role }, update: { password: hash, role, isActive: true } });
  }
  const brand = await db.brand.upsert({ where: { name: 'Marca E2E' }, create: { name: 'Marca E2E' }, update: {} });
  const model = await db.model.upsert({ where: { brandId_name: { brandId: brand.id, name: 'Modelo E2E' } }, create: { name: 'Modelo E2E', brandId: brand.id }, update: {} });
  const category = await db.category.upsert({ where: { name: 'Categoría E2E' }, create: { name: 'Categoría E2E' }, update: {} });
  await db.product.upsert({ where: { sku: 'E2E-001' }, create: { sku: 'E2E-001', name: 'Repuesto E2E', description: 'Producto de prueba', price: 1000, stock: 1000, compatibleYear: 2024, categoryId: category.id, modelId: model.id }, update: { stock: 1000, isActive: true } });
}
main().finally(() => db.$disconnect()).catch((error) => { console.error(error); process.exitCode = 1; });
