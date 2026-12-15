# Arquitectura y diseño vigente

React y Vite producen archivos estáticos que Express sirve desde `frontend/dist`. Las rutas `/api` gestionan sesiones, roles, catálogo, organizaciones, evaluaciones y PDF. `pg` conecta Express con PostgreSQL; en producción se usa Neon y en local Docker Compose. No se usa ORM.

| Entidad | Función | Relación principal |
|---|---|---|
| `families` | Familias normativas | Una familia contiene normas |
| `standards` | Partes y fichas | Una norma contiene apartados e ítems |
| `sections` | Procesos y actividades | `parent_id` permite jerarquía |
| `items` | Criterios de evaluación | Cada ítem pertenece a una norma y puede pertenecer a un apartado |
| `orgs` | Organizaciones evaluables | Una organización tiene evaluaciones |
| `evaluations` | Revisiones históricas | Cada revisión guarda instantánea de sus ítems |
| `answers` | Respuesta, evidencia, observaciones y mejora | Una respuesta por ítem y revisión |
| `users` | Cuentas y roles | Contraseña con hash `scrypt` |
| `sessions` | Tokens con caducidad | Sesión asociada a usuario |

La matriz de permisos es: administrador mantiene catálogo y usuarios; evaluador registra organizaciones y evaluaciones; consultor consulta. El backend aplica el control en las rutas, además de ocultar acciones no autorizadas en React. Los archivos pequeños se guardan como URL de datos dentro de `answers.data` (JSONB). La aplicación limita el archivo a 500 KB en el formulario.

El motor de cumplimiento aplica `(C + 0,5P)/(T - NA) × 100`. Los pendientes permanecen en `T`. Una evaluación conserva una instantánea de los ítems para que cambios posteriores al catálogo no alteren su historial. Las evaluaciones antiguas sin instantánea del Perfil Básico se completan con el catálogo anterior antes de retirar los 13 ejemplos iniciales.

El despliegue ejecuta las migraciones aditivas al iniciar Express. Las 67 tareas nuevas se insertan solo si no existen; por ello una edición administrativa del texto no se sobreescribe durante reinicios. Consulte `docs/trazabilidad-perfil-basico.md` para la fuente y su límite editorial.
