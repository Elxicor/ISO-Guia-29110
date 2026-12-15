# ISO-Guía 29110
Biblioteca, listas de verificación y tablero de la familia ISO/IEC 29110.

## Instalar con Docker
1. Copie `.env.example` a `.env` y cambie la clave.
2. `docker compose up --build` y abra http://localhost:3000

Sin Docker (Node 22 y PostgreSQL): defina `DATABASE_URL` y `ADMIN_PASSWORD`, luego `npm ci && npm run build && npm start`.
Pruebas completas: `TEST_DATABASE_URL=postgres://... npm test`.

## Publicar en Render
Suba el repositorio a GitHub, en Render cree un Blueprint desde él y escriba `ADMIN_PASSWORD`. Revise las condiciones del plan gratuito.

Primer acceso: `admin@iso.local` con la clave de `ADMIN_PASSWORD`.

## Uso
1. En **Administrar**, cree evaluadores y consultores.
2. En **Evaluar**, registre la organización, marque los ítems y guarde.
3. En **Tablero**, revise brechas e historial y exporte.

## Arquitectura
Presentación (`frontend`), lógica (`app.js`, `scoring.js`) y datos (`store.js`, PostgreSQL).
