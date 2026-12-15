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

Aplicación pública: **https://iso-guia-29110-7db0.onrender.com**. `render.yaml` define un servicio web gratuito; la instancia publicada utiliza este repositorio y una base PostgreSQL persistente en Neon mediante `DATABASE_URL` con TLS. Las contraseñas de demostración están configuradas como variables privadas de Render y no se publican. La aplicación puede tardar en responder tras un período de inactividad del plan gratuito. El esquema y las semillas se aplican al iniciar Express; consulte [despliegue](docs/despliegue.md) para operación y límites.

## Documentación

El material original del equipo, incluidas las actas firmadas, se conserva fuera del repositorio público. `SEGUIMIENTO.md` registra pruebas, límites y pendientes reales.

## Recorrido de la interfaz

La barra lateral separa Inicio, Biblioteca, Mapa, Organizaciones, Evaluar (solo evaluador), Tablero, Historial, Reportes y Administración (solo administrador). Las fichas llevan a la lista de verificación; los criterios del Perfil Básico se agrupan por GP.1–GP.4 e IS.1–IS.6. La evaluación conserva temporalmente cambios sin guardar dentro de la sesión. El tablero consolida la última revisión de cada parte y presenta resultados por proceso y brechas. El historial muestra la evolución entre revisiones y permite descargar el PDF.

La instancia pública contiene una organización identificada como **demostración ficticia** con tres revisiones sucesivas para exponer el cálculo y el historial. No representa una auditoría real. Las cuentas y claves se entregan por un canal privado.

Para crear un ZIP de código seguro, use `git archive` sobre un commit revisado; no comprima la carpeta de trabajo porque contiene credenciales locales, dependencias y documentación privada. Consulte `.gitignore` y `.dockerignore`.
