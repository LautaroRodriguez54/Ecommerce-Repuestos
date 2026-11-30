# Ecommerce Repuestos — Altamira Group S.A.

Aplicación web para la consulta y gestión de repuestos automotrices. Incluye un catálogo con filtros, carrito y generación de pedidos, un panel de administración, publicaciones en PDF y un asistente conversacional para consultas sobre repuestos.

El proyecto utiliza Next.js tanto para la interfaz como para los endpoints del servidor, y PostgreSQL como base de datos a través de Prisma. Está preparado para trabajar con Supabase y para desplegarse en Netlify.

## Tecnologías

- **Frontend:** Next.js 16 con App Router, React 19, TypeScript, CSS Modules, Tailwind CSS y Motion.
- **Backend:** Route Handlers de Next.js, servicios y repositorios, con validaciones mediante Zod.
- **Base de datos:** PostgreSQL, Supabase y Prisma 6.
- **Autenticación:** sesiones persistidas en base de datos y contraseñas protegidas con bcrypt.
- **Integraciones:** Gemini para el asistente, EmailJS con Ethereal para correo de prueba y React PDF para publicaciones.
- **Pruebas:** Playwright para recorridos de extremo a extremo.

## Funcionalidades

### Público

- Página de inicio, información institucional, formularios de contacto y solicitud para ser cliente.
- Catálogo de repuestos con búsqueda, filtros y vista de detalle.
- Revista y catálogos en PDF.
- Inicio de sesión y recuperación de contraseña.

### Cliente

- Carrito asociado a la cuenta: agregar y quitar productos y modificar cantidades.
- Resumen de compra calculado en el servidor y selección del plazo de pago.
- Generación y consulta de pedidos desde el panel de usuario.

### Administración

- Panel para consultar usuarios y pedidos, y actualizar su información o estado según los permisos de la aplicación.
- Gestión de productos y de datos asociados, como categorías, marcas y modelos.
- Alta de usuarios por un administrador. El registro no es de autoservicio público.

### Asistente

El chatbot utiliza la API de Gemini y archivos de datos locales sobre vehículos y productos. El servicio se ejecuta del lado del servidor; la clave de Gemini no debe incluirse en código accesible desde el navegador.

## Requisitos

- Node.js **20.9 o superior** y npm. Se recomienda utilizar una versión LTS compatible.
- Una base PostgreSQL accesible. Puede usarse un proyecto de Supabase.
- Los archivos de datos del chatbot o las variables de build indicadas más abajo.
- Credenciales opcionales de Gemini y Ethereal para probar esas integraciones.

## Instalación local

1. Clonar el repositorio y entrar en su directorio:

   ```bash
   git clone https://github.com/LautaroRodriguez54/Ecommerce-Repuestos.git
   cd Ecommerce-Repuestos
   ```

2. Instalar las dependencias:

   ```bash
   npm ci
   ```

3. Crear un archivo `.env` a partir de `.env.example` y completar las conexiones y credenciales necesarias. No subir `.env` ni compartir sus valores.
4. Obtener del responsable del chatbot `chatbot-knowlege.json` y `chatbot-products.json` y ubicarlos en la raíz del proyecto. El nombre `knowlege` es intencional: coincide con el import actual.
5. Generar el cliente de Prisma:

   ```bash
   npm run prisma:generate
   ```

6. Si se trata de una base nueva y separada de desarrollo, aplicar las migraciones existentes:

   ```bash
   npx prisma migrate deploy
   ```

   Verificar siempre el destino antes de ejecutar migraciones. No ejecutar `prisma:reset` sobre una base compartida o con datos que se deban conservar: ese comando elimina sus datos. Una migración incluida agrega columnas obligatorias a `Order`, por lo que debe revisarse antes de aplicarla a una base que ya tenga pedidos.

7. Iniciar la aplicación:

   ```bash
   npm run dev
   ```

   Abrir [http://localhost:3000](http://localhost:3000).

## Variables de entorno

| Variable | Uso |
| --- | --- |
| `DATABASE_URL` | Conexión PostgreSQL utilizada por la aplicación. |
| `DIRECT_URL` | Conexión directa utilizada por Prisma para operaciones de esquema y migraciones. |
| `GEMINI_API_KEY` | Clave del servicio Gemini para el chatbot. |
| `ETHEREAL_USER` | Usuario de Ethereal utilizado por el servicio de correo de prueba. |
| `ETHEREAL_PASSWORD` | Contraseña de Ethereal. |
| `CHATBOT_KNOWLEDGE_GZIP_BASE64` | Contenido comprimido y codificado de `chatbot-knowlege.json` para entornos de build sin el archivo local. |
| `CHATBOT_PRODUCTS_GZIP_BASE64` | Contenido comprimido y codificado de `chatbot-products.json` para entornos de build sin el archivo local. |

Las dos variables `CHATBOT_*` no son necesarias si los JSON ya existen en la raíz. Si faltan, `npm run build` los reconstruye a partir de esas variables; el script valida que sean JSON y no sobrescribe archivos existentes. Son datos de entrada del chatbot, no sustituyen `GEMINI_API_KEY`.

Ethereal es el servicio de correo configurado para pruebas. Revisar la configuración de correo y entrega antes de utilizarla para comunicaciones reales.

## Comandos

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo. |
| `npm run build` | Prepara los datos del chatbot si faltan, genera Prisma Client y compila la aplicación. |
| `npm start` | Inicia la aplicación previamente compilada. |
| `npm run lint` | Ejecuta ESLint. |
| `npx tsc --noEmit` | Comprueba los tipos de TypeScript. |
| `npm run prisma:generate` | Genera Prisma Client. |
| `npx prisma validate` | Valida el esquema de Prisma. |
| `npm run prisma:migrate` | Crea y aplica migraciones de desarrollo. |
| `npm run prisma:studio` | Abre Prisma Studio. |
| `npm run test:e2e` | Ejecuta las pruebas de Playwright. |

## Pruebas end-to-end

Las pruebas usan un servidor local independiente y una base PostgreSQL local dedicada llamada `ecommerce_e2e`. Cubren páginas públicas, control de acceso, inicio de sesión, catálogo, carrito, creación de pedido y operaciones del panel administrativo. La semilla y las pruebas **crean o modifican datos**, por lo que deben ejecutarse exclusivamente contra una base descartable.

Las instrucciones completas para preparar Docker, crear los datos de prueba y ejecutar las pruebas están en [testing/README.md](testing/README.md). Para visualizar el navegador durante la ejecución, utilizar `npm run test:e2e -- --headed` después de preparar el entorno.

## Estructura del proyecto

```text
app/              Páginas, layouts y endpoints API de Next.js
components/       Componentes de interfaz por funcionalidad
services/         Reglas de negocio e integraciones
repositories/     Acceso a datos mediante Prisma
validators/       Validación de entradas con Zod
lib/              Cliente Prisma y funciones para consumir APIs
prisma/           Esquema y migraciones de base de datos
public/           Imágenes y documentos estáticos
styles/           Estilos de páginas
testing/          Pruebas E2E, datos de prueba e instrucciones
```

Los endpoints se organizan bajo `app/api/`: autenticación, usuarios, productos, categorías, marcas, modelos, carrito, órdenes, contacto y chatbot. Los endpoints administrativos y los datos de cada usuario deben validar la sesión y los permisos del lado del servidor.

## Pedidos y stock

El servidor calcula los importes del carrito y crea el pedido dentro de una transacción que verifica el stock y descuenta las unidades disponibles. El cálculo actual contempla bonificación, IVA y descuento según el plazo de pago. Esas reglas deben validarse con el negocio antes de utilizarlas como condiciones comerciales definitivas.

Si el stock cambia mientras un producto está en el carrito, la confirmación puede rechazarse. Está pendiente mejorar la comunicación al usuario cuando la cantidad solicitada supera el stock disponible.

## Despliegue en Netlify

El repositorio puede conectarse a Netlify seleccionando la rama correspondiente. El proyecto se detecta como Next.js; el comando de compilación es `npm run build` y el directorio de publicación habitual es `.next`.

Configurar las variables de entorno necesarias en Netlify, con valores apropiados para el entorno de destino. Para el chatbot, además de `GEMINI_API_KEY`, proporcionar los dos JSON mediante las variables `CHATBOT_*` cuando no estén presentes en el repositorio. Mantener las credenciales fuera de Git y de los logs.

Los PDF de muestra se encuentran en `public/documents/`. Al reemplazarlos, conservar los nombres esperados por la revista o actualizar las referencias de `MagazineActions` en `components/pageData.js`.

## Alcance y puntos pendientes

- La página `/checkout` está en construcción; la generación de pedidos se realiza desde el carrito y no equivale a un pago integrado.
- La mejora de mensajes y validación visual de stock en el carrito está pendiente.
- El registro de clientes y las credenciales deben administrarse de acuerdo con el procedimiento de la empresa.
- Antes de una puesta en producción, revisar integraciones de correo, seguridad, dependencias, disponibilidad de datos y configuración del entorno.
