# Despliegue verificado — 15-12-2026

**URL:** https://iso-guia-29110-7db0.onrender.com  
**Salud:** https://iso-guia-29110-7db0.onrender.com/api/health

Un servicio web de Render en plan gratuito construye el Dockerfile de la rama `master`. El contenedor ejecuta `npm ci`, compila React con Vite y arranca Express con `npm start`. Express sirve el frontend y la API en el puerto asignado por Render; `/api/health` es el healthcheck. Render termina TLS en la URL pública. El plan gratuito puede suspender el servicio por inactividad.

El backend lee `DATABASE_URL` desde variables privadas de Render. La URL apunta al proyecto Neon `hidden-darkness-60890353` y solicita TLS. Al iniciar, `openStore` crea tablas si faltan, aplica cambios aditivos y carga el catálogo sin duplicar las 67 tareas del Perfil Básico. La base local de Docker Compose y la base exclusiva de pruebas son distintas de Neon. No ejecutar `npm test` con la URL de producción: la prueba de integración crea y elimina un esquema.

`ADMIN_PASSWORD`, `EVALUATOR_PASSWORD` y `CONSULTANT_PASSWORD` son secretos de Render. Las cuentas iniciales son `admin@iso.local`, `evaluador@iso.local` y `consultor@iso.local`; sus contraseñas no figuran en Git ni en esta guía. Los archivos adjuntos de hasta 500 KB se almacenan como datos en PostgreSQL, por lo que sobreviven a la suspensión del contenedor. Las nuevas cuentas creadas por la administración también quedan en PostgreSQL.

**Verificación real:** salud HTTP 200; inicio de sesión de los tres roles; 14 normas y 132 criterios, de los cuales 67 son tareas PM/SI del Perfil Básico; organización y evaluación ficticias creadas por el evaluador; administración rechazada para consultor (403); creación de organización rechazada para administrador (403); evidencia y acción de mejora comprobadas mediante consulta de solo lectura a Neon; historial visible y reporte PDF descargable. La prueba no constituye aceptación académica ni medición de rendimiento de laboratorio.

El repositorio se conectó en Render como repositorio Git público porque la integración GitHub de la cuenta no mostraba `Elxicor/ISO-Guia-29110` en su selector. Para sincronización automática futura, el propietario puede conceder acceso a ese repositorio en la integración GitHub de Render o disparar despliegues manuales. El archivo `render.yaml` sirve como especificación reproducible; el primer servicio se creó desde el panel de Render.
