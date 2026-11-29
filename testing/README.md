# Pruebas de presentación

Estas pruebas crean un pedido y cambian su estado. Usar exclusivamente una base PostgreSQL local y descartable llamada `ecommerce_e2e`. No usar Supabase ni una copia con datos reales. La semilla actualiza las cuentas indicadas y el producto con SKU `E2E-001` y repone su stock; las órdenes se conservan entre ejecuciones.

## Preparación en Windows con Docker Desktop

Desde la raíz del proyecto, iniciar Docker Desktop y ejecutar en PowerShell:

```powershell
docker run -d --name ecommerce-e2e -e POSTGRES_USER=e2e -e POSTGRES_PASSWORD=e2e-local -e POSTGRES_DB=ecommerce_e2e -p 127.0.0.1:55439:5432 postgres:18
npm ci
npx playwright install chromium
```

Esperar a que PostgreSQL esté listo (`docker logs ecommerce-e2e`). Si el contenedor ya existe, usar `docker start ecommerce-e2e`. Si el puerto está ocupado, elegir otro y cambiarlo en la URL siguiente. Se necesitan los dos JSON locales del chatbot para compilar la aplicación.

En la misma terminal, configurar variables de prueba y preparar los datos:

```powershell
$env:E2E_DATABASE_URL = 'postgresql://e2e:e2e-local@127.0.0.1:55439/ecommerce_e2e'
$env:E2E_USER_EMAIL = 'cliente-e2e@example.test'
$env:E2E_USER_PASSWORD = 'test-cliente-e2e'
$env:E2E_ADMIN_EMAIL = 'admin-e2e@example.test'
$env:E2E_ADMIN_PASSWORD = 'test-admin-e2e'
$env:DATABASE_URL = $env:E2E_DATABASE_URL
$env:DIRECT_URL = $env:E2E_DATABASE_URL
npx prisma migrate deploy
node testing/seed.cjs
npm run test:e2e
```

El comando de pruebas inicia un servidor propio en `127.0.0.1:3100`; no utiliza un servidor ya abierto. Al terminar, Playwright lo detiene. La prueba usa un navegador sin ventana; para verlo durante la presentación, ejecutar `npm run test:e2e -- --headed`. Las capturas de errores se guardan en `test-results/`, excluida de Git.

Los recorridos cubren páginas públicas, protección sin sesión, login de cliente, búsqueda, detalle, carrito, creación de pedido, rechazo de acceso administrativo, login de administrador, consulta y actualización del pedido y consulta de usuarios. No prueban el pago real ni el registro con verificación manual de correo.
