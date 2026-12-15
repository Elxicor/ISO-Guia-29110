# ISO-Guía 29110

Aplicación académica de consulta y autoevaluación de la familia ISO/IEC 29110. React/Vite en la interfaz, Express para API y PDF, PostgreSQL 16 para persistencia y Docker Compose para ejecución local. La guía `Guia_Actividad_ISO_29110_ESPE.pdf` es la fuente de requisitos; la especificación actualizada está en `docs/requisitos-v1.1.md` y permanece pendiente de validación académica.

## Ejecución local

1. Copie `.env.example` a `.env` y asigne claves privadas a `ADMIN_PASSWORD`, `EVALUATOR_PASSWORD` y `CONSULTANT_PASSWORD`.
2. Ejecute `docker compose up --build`.
3. Abra `http://localhost:3000`; compruebe `http://localhost:3000/api/health`.

Usuarios iniciales: `admin`, `evaluador` y `consultor`. También se admiten `admin@iso.local`, `evaluador@iso.local` y `consultor@iso.local`. Las claves se configuran exclusivamente en `.env` y se almacenan con hash `scrypt` en PostgreSQL. No use datos personales reales en una instancia pública.

El evaluador registra organizaciones y autoevaluaciones; el administrador mantiene catálogo y usuarios; el consultor solo consulta. Los reportes PDF se descargan desde el historial del tablero. Los archivos adjuntos pequeños se guardan en PostgreSQL.

## Pruebas

`npm ci`, `npm run build` y `npm test`. Las pruebas de API requieren `TEST_DATABASE_URL` con una **base separada** de la principal. Crean y eliminan un esquema temporal. Consulte `docs/manual-tecnico.md` para operación y arquitectura.

## Despliegue

`render.yaml` define un servicio web gratuito. Configure `DATABASE_URL` hacia PostgreSQL persistente externo y las tres claves privadas en el proveedor. [Render informa que su PostgreSQL gratuito caduca a los 30 días](https://render.com/docs/free); una base gratuita de Neon evita esa caducidad bajo sus límites de uso. No hay una URL pública verificada todavía.

## Documentación

El material original del equipo, incluidas las actas firmadas, se conserva fuera del repositorio público. `SEGUIMIENTO.md` registra pruebas, límites y pendientes reales.
