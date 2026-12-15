# Manual técnico de instalación

## Requisitos

Docker Desktop en ejecución y Docker Compose. Para desarrollo sin Docker: Node.js 22 o superior y PostgreSQL 16.

## Arranque con Docker

Desde la raíz del proyecto:

```powershell
Copy-Item .env.example .env
# Edite .env con claves privadas de administrador, evaluador y consultor.
docker compose up --build
```

Abra `http://localhost:3000`. Compruebe `http://localhost:3000/api/health`.

Las variables `ADMIN_PASSWORD`, `EVALUATOR_PASSWORD` y `CONSULTANT_PASSWORD` crean las tres cuentas de demostración si aún no existen. Sus identificadores son `admin`, `evaluador` y `consultor`; también admiten `@iso.local`. No almacene las claves reales en Git. Si una cuenta ya existe, reiniciar la aplicación no cambia su clave.

## Desarrollo y pruebas

```powershell
npm ci
npm run build
$env:DATABASE_URL='postgres://usuario:clave@localhost:5432/iso29110'
$env:ADMIN_PASSWORD='clave-privada'
npm start
```

Para pruebas, configure `TEST_DATABASE_URL` hacia una base PostgreSQL **exclusiva para pruebas**. El test crea y elimina únicamente un esquema temporal en esa base. Nunca utilice la base principal. Ejecute `npm test`.

## Operación y persistencia

`docker compose ps` muestra servicios; `docker compose logs app` muestra errores. `docker compose down` detiene servicios sin eliminar el volumen `pgdata`. La API aplica el esquema y migraciones aditivas al iniciar; conserva organizaciones y evaluaciones existentes. Las respuestas y archivos pequeños adjuntos se guardan como JSONB en PostgreSQL. La interfaz limita cada archivo a 500 KB.

## Arquitectura

React/Vite sirve la interfaz desde Express. La API Express controla autenticación, roles, catálogo, evaluaciones y PDF. PostgreSQL 16 almacena usuarios, sesiones, familias, normas, apartados, ítems, organizaciones, evaluaciones y respuestas. Las evaluaciones nuevas guardan una instantánea de ítems. Las evaluaciones anteriores a esa migración no pueden recuperar criterios históricos que nunca se guardaron.

## Despliegue

La URL pública verificada es https://iso-guia-29110-7db0.onrender.com. Render ejecuta un único contenedor Docker gratuito y usa Neon mediante `DATABASE_URL` privada con TLS. Las tres claves de demostración están en variables privadas de Render. El servicio fue creado desde el panel con repositorio Git público y healthcheck `/api/health`; `render.yaml` conserva la configuración reproducible. Consulte `docs/despliegue.md` para pruebas y límites.

## Despliegue y salud

La instancia pública se sirve en https://iso-guia-29110-7db0.onrender.com. Render construye el contenedor del repositorio GitHub y aporta `PORT`; Express sirve la API y el frontend compilado. `/api/health` es el healthcheck. La base persistente externa es PostgreSQL de Neon, conectada con `DATABASE_URL` y TLS. Las credenciales se gestionan únicamente en variables privadas del servicio. `render.yaml` no contiene secretos.

Para desplegar una actualización, publique un commit en `master`, espere la finalización del despliegue en Render y compruebe salud, autenticación y datos anteriores. En el plan gratuito el primer acceso tras inactividad puede tardar más. No ejecute `npm test` contra producción: defina `TEST_DATABASE_URL` para una base separada.

## Solución de problemas

- **La API no inicia:** compruebe el formato de `DATABASE_URL`, TLS, acceso de red a PostgreSQL y registros del contenedor.
- **No hay contenido:** confirme que las migraciones y semillas se aplicaron al arrancar; revise `/api/health` y los registros antes de modificar datos.
- **Inicio de sesión rechazado:** compruebe el usuario y la variable privada correspondiente. Las claves iniciales no sustituyen el hash de una cuenta ya creada.
- **No se guarda una evaluación:** compruebe que la cuenta tenga rol evaluador, exista la organización y que el archivo adjunto no exceda 500 KB.
- **Interfaz anterior después de publicar:** confirme el último despliegue exitoso y recargue el navegador sin caché.
