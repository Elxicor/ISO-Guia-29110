# Seguimiento

## Estado al 15 de diciembre de 2026

Proyecto existente inspeccionado. No hay repositorio Git en esta carpeta. Se identificaron 14 normas y 13 ítems del Perfil Básico; las demás normas tienen cinco ítems cada una según el catálogo de código, pendiente de validación normativa completa contra la guía y fuentes oficiales.

## Cambios

- Cálculo de estado con porcentaje bruto, conservando porcentaje mostrado a dos decimales.
- Estado `No aplica` cuando todos los ítems son no aplicables.
- Enlace y archivo adjunto reconocidos como evidencias de respuestas `cumple`.
- Instantánea de ítems en evaluaciones nuevas para proteger su resultado histórico ante cambios posteriores. Las evaluaciones antiguas sin instantánea aún dependen del catálogo vigente.
- Pruebas unitarias añadidas para los tres casos anteriores.

## Pruebas

- `npm ci`: correcto.
- `npm test`: cinco pruebas pasaron antes de añadir las tres nuevas; prueba API omitida porque falta `TEST_DATABASE_URL`. Repetir tras últimos cambios.
- `npm run build`: correcto.

## Pendientes prioritarios

1. Revisar íntegramente el PDF, extraer matriz de 15 RF y siete RNF y comparar con código.
2. Completar y verificar tareas del Perfil Básico con fuente normativa autorizada.
3. Completar modelo de familias, apartados, administración y roles.
4. Corregir tablero consolidado, flujo de evaluación y reportes PDF.
5. Mejorar interfaz, ejecutar pruebas completas y generar entregables académicos.
6. Crear o vincular repositorio Git y desplegar con base y archivos persistentes. No existe URL pública verificada.

## Fase de pruebas con PostgreSQL (15-12-2026)

Se inició un contenedor temporal independiente `iso29110-test-db` en puerto 55432, sin volumen del proyecto. `TEST_DATABASE_URL` apuntó exclusivamente a `iso_test`. La primera prueba descubrió serialización incorrecta de `item_snapshot` hacia JSONB; corregida. Resultado: `npm test`, 9/9 pruebas aprobadas con la prueba de API y persistencia incluida. No se ejecutó ninguna operación destructiva en la base principal.

La fuente ISO oficial confirma la edición 2025 de 29110-5-1-2; el PDF académico cita la edición 2011. La cobertura de tareas detalladas aún requiere cotejo con el texto autorizado de 2011. Referencias: https://www.iso.org/standard/82669.html y https://preview.sist.si/sist-preview/51153/360ee03ad5a8419d9db50a2d0a8a8349/ISO-IEC-TR-29110-5-1-2-2011.pdf

## Fase de extensibilidad (15-12-2026)

Se añadieron tablas de familias y apartados, y referencias de familia en normas y apartado en ítems. La administración permite crear/editar familias, normas, apartados e ítems; la biblioteca agrupa por familia y categoría desde la base de datos. Se impide borrar una familia con normas, un apartado con contenido o una norma con evaluaciones. `npm test` con PostgreSQL exclusivo: 9/9; `npm run build`: correcto. Falta verificar el flujo completo desde la interfaz y ampliar pruebas de autorización/extensibilidad.

## Cambio de alcance y recuperación (15-12-2026)

Se recibió un nuevo objetivo que sustituye el rediseño general y la generación indiscriminada de documentación. Se conservó el CSS visual del commit inicial; los controles nuevos siguen los componentes existentes. El ZIP privado `Informe_y_Actas_firmadas_ISO29110.zip` está presente (informe LaTeX, siete actas, capturas y firmas) y se excluyó de Git. No se modificaron actas. Se eliminó el texto temporal extraído del PDF.

La documentación del equipo define: administrador gestiona catálogo y usuarios, evaluador autoevalúa, consultor consulta. Se ajustó la autorización del backend y la navegación. Se añadió cierre de sesión en servidor. Las fichas ahora admiten introducción, contenido principal, perfiles, relaciones y fuentes; las 14 entradas tienen textos iniciales propios y fuente ISO, aún pendientes de cotejo editorial completo. El reporte PDF se genera desde el backend y la prueba de API comprueba su cabecera PDF.

Pruebas tras recuperación y permisos: `npm test` con PostgreSQL de prueba 9/9; `npm run build` correcto. No se ha probado todavía el despliegue público ni la navegación en navegador.

Inventario académico localizado: `Informe_y_Actas_firmadas_ISO29110.zip` contiene `Informe/01_Informe_tecnico.tex`, `Informe/images/` y `Actas/ACT_01.tex` a `ACT_07.tex` con firmas; estado EXISTENTE, REQUIERE ACTUALIZACIÓN para el informe por fórmula y modelo de datos desactualizados; EXISTENTE, PENDIENTE DE VALIDACIÓN para actas, que se conservarán intactas. `docs/requisitos.md` es especificación v0.1, EXISTENTE, REQUIERE ACTUALIZACIÓN mediante v1.1 separada. `docs/manual-tecnico.md` y `docs/manual-usuario.md`: EXISTENTE, REQUIERE ACTUALIZACIÓN. Presentación, registro SC-01 e informe de esfuerzo: NO LOCALIZADO en carpetas locales consultadas; no se infiere que no existan en otras ubicaciones.

## Informe y despliegue (15-12-2026)

El ZIP del equipo se conserva sin cambios. Se extrajeron únicamente el informe y sus imágenes a `entrega-privada/Informe/` (excluido de Git) para preparar `01_Informe_tecnico_actualizado.tex` y un PDF compilado de 19 páginas. El original permanece intacto. Se corrigieron en la copia la fórmula, los estados, nombres de tablas y descripción de capas; otras secciones requieren cotejo final. La portada se inspeccionó visualmente. Las capturas heredadas corresponden a una versión anterior y deben revisarse antes de entregar el informe actualizado como final.

La búsqueda en GitHub conectado no encontró un repositorio del equipo con 29110 y el repositorio local no tiene remoto. No se ha publicado código ni desplegado una URL. Según documentación actual, PostgreSQL gratuito de Render vence a los 30 días; `render.yaml` se ajustó para usar una `DATABASE_URL` externa persistente (p. ej., Neon). Las credenciales y cuentas de proveedor serán necesarias para publicar.

`docs/requisitos-v1.1.md` contiene los RF/RNF oficiales con verificaciones pendientes, sin declarar aprobación académica. Manuales existentes actualizados al código actual. `docs/requisitos.md` v0.1 y los documentos firmados se conservaron.

## Prueba funcional de navegador y Docker (15-12-2026)

En `iso29110-smoke` (proyecto Compose aislado): salud API correcta; usuario evaluador autenticado; 14 normas, 78 ítems y una familia. Tras recrear el contenedor, persistió la organización de prueba. Una nueva imagen excluyó el ZIP privado, `entrega-privada` y `.env`, comprobado dentro del contenedor.

Recorrido real en navegador local: evaluador abre ficha 29110-5-1-2, pulsa «Evaluar esta parte» y marca «Cumple» en el segundo clic, con organización ya seleccionada; el avance pasa a 1/13 y el cumplimiento a 7,69 %. Guarda, consulta tablero e historial y descarga un PDF válido de una página. Consultor ve solo Biblioteca y Tablero; administrador ve Biblioteca, Tablero y Administración, sin acción de evaluar. Se detectó desorden de ítems básicos por orden lexicográfico de IDs; se corrigió el orden natural en la interfaz después de la prueba. No se observaron etiquetas br/em literales en las pantallas recorridas. Esta prueba no sustituye una revisión completa de accesibilidad.

Cinco mediciones de `GET /api/data` en este equipo local: 32,8; 41,9; 16,7; 20; 24,8 ms. No son mediciones en equipo de laboratorio. La prueba de RNF-04 formal sigue pendiente.

La presentación y SC-01 no se localizaron localmente. Se requiere confirmación del equipo sobre material alojado fuera de estas carpetas. No se recrearon actas ni firmas.

## Cierre local adicional (15-12-2026)

Se añadieron formularios de edición para usuarios, familias y apartados, con control de rol en API. Se mantuvo el estilo visual existente. Nueva prueba de API comprueba edición de usuario, presencia de 14 partes y al menos cinco ítems por cada parte distinta del Perfil Básico. `npm test` con base exclusiva: 9/9, `npm run build`: correcto.

Se prepararon `docs/SC-01-pendiente.md` y `docs/esfuerzo-retrabajo-pendiente.md` como plantillas explícitas, sin inventar solicitudes ni horas. No se localizaron registros originales locales. El equipo indicó que aún no hay repositorio GitHub del proyecto ni cuentas de alojamiento; la publicación requiere esas cuentas. Se solicitó la fuente completa autorizada de la edición 2011 y los documentos que puedan estar fuera de las carpetas locales.

Los 14 enlaces ISO devuelven 403 a peticiones HEAD automáticas, por lo que ese método no permite calificarlos como rotos; el buscador web confirma al menos las páginas de 29110-1-1, 29110-5-1-2 y 29110-5-4. La verificación individual de los 14 destinos sigue pendiente.

`npm audit --omit=dev` no reporta vulnerabilidades de producción. `npm audit` reporta una moderada en esbuild y una alta en Vite, ambas en herramientas de desarrollo; la solución sugerida requiere actualizar Vite a versión mayor y deberá probarse antes de adoptarse.

## Brecha documental de interfaz (15-12-2026)

Se inspeccionó una captura del ZIP del equipo: muestra una aplicación con barra lateral y diseño distinto de la interfaz que contiene el código actual de `ProyectoFinal` y que se probó en navegador. El directorio académico cercano `PryFinal` contiene el mismo frontend sencillo que sirvió de base a `ProyectoFinal`; no se localizó allí el código de la interfaz de la captura. Se pidió al equipo la ruta o fuente de esa versión. No se usarán las capturas antiguas como prueba de la interfaz actual. El informe actualizado compila, pero sigue siendo borrador hasta sustituir o identificar correctamente esas imágenes.

Se añadieron 12 apartados iniciales para el Perfil Básico: dos procesos y diez actividades GP.1--GP.4 e IS.1--IS.6, con ítems existentes vinculados a sus actividades. Esto organiza la jerarquía; **no** completa las tareas normativas faltantes. `npm test` con PostgreSQL exclusivo: 9/9; `npm run build`: correcto.

El equipo confirmó que no existe otra copia del código que produjo las capturas antiguas. Por tanto, esas imágenes son evidencia histórica y no deben figurar como prueba del estado actual. El informe actualizado sigue en borrador hasta disponer de capturas de la aplicación vigente. Se añadió `docs/informe-pruebas.md` con resultados, condiciones y límites de las pruebas reales ejecutadas.

Se verificaron mediante el índice web de ISO las páginas principales de las 14 partes y sus estados de publicación; detalle en `docs/verificacion-fuentes.md`. La comprobación no proporciona el contenido íntegro de la edición 2011 ni valida por sí sola los criterios normativos de las listas.

## Nueva fase de cierre (15-12-2026)

El equipo proporcionó el repositorio remoto y las cuentas. Se inspeccionaron archivos y commits de Git: no se hallaron `.env`, firmas, actas, ZIP privado ni dependencias generadas en el historial; las cadenas de conexión coincidentes eran ejemplos locales de Compose y el manual. Se configuró `origin` y se publicaron los seis commits existentes en `master` de `https://github.com/Elxicor/ISO-Guia-29110`.

Se instaló Neon CLI 9.16.2, se revisó su ayuda y se autorizó el inicio de sesión en navegador. `neon init` vinculó el proyecto **existente** `hidden-darkness-60890353` de `org-empty-mountain-18164961`; `.neon` y `.env.local` quedaron excluidos de Git. Las dependencias y `neon.ts` añadidos por la CLI se retiraron porque el backend existente usa `pg` y solo necesita `DATABASE_URL`. Una consulta de solo lectura confirmó conexión TLS a Neon. No se ejecutaron pruebas destructivas ni migraciones en producción.

La adaptación TCVN 10606-5-1-2:2014 expone tablas PM.1–PM.4 y SI.1–SI.6. Su título identifica ISO/IEC TR 29110-5-1-2:2011, pero el prólogo y una lista interna dicen 2012; ISO reconoce 2011 como edición anterior a 2025. Se trata como fuente complementaria con discrepancia editorial sin afirmar equivalencia íntegra. Se añadieron 67 criterios de tarea con código PM/SI original, agrupados en GP/IS, parafraseados, con roles y evidencias. Los 13 ejemplos iniciales se retiran del catálogo al iniciar: antes se captura el catálogo anterior en las evaluaciones antiguas sin instantánea. La inserción de las 67 tareas usa `ON CONFLICT DO NOTHING` para no duplicar ni sobrescribir ediciones administrativas. Pruebas API con PostgreSQL exclusivo: 9/9, incluidas cantidades por actividad y reinicio sin duplicados. Build frontend: correcto.

## Cierre y entrega (15-12-2026)

Render creó un servicio Docker gratuito a partir de `master`, con healthcheck `/api/health` y variables privadas `DATABASE_URL`, `ADMIN_PASSWORD`, `EVALUATOR_PASSWORD`, `CONSULTANT_PASSWORD`. URL pública: https://iso-guia-29110-7db0.onrender.com. La prueba de producción confirmó HTTPS y salud HTTP 200, tres roles, 14 normas y 132 ítems. El consultor recibió 403 al intentar administrar y el administrador recibió 403 al intentar registrar una organización. El evaluador creó una organización y evaluación ficticias; una consulta de solo lectura a Neon confirmó evidencia adjunta y acción de mejora en JSONB. El consultor vio el historial y descargó PDF válido. No se probó reinicio forzado en producción.

Se obtuvieron seis capturas actuales de la URL pública con Edge/Chromium headless independiente. Se sustituyeron las capturas históricas del informe privado actualizado y se compiló un PDF de 17 páginas. El ZIP original, actas y firmas permanecen intactos. Se generó presentación editable de 11 diapositivas y PDF, además de un reporte real de evaluación ficticia. `docs/matriz-cumplimiento-final.md` registra M1–M7, RF-01–RF-15 y RNF-01–RNF-07 con estados parciales y límites. Los entregables privados están reunidos en `entrega-privada/EntregaFinal/`.

Pendientes humanos: validación/aprobación académica; confirmación del registro SC-01 y horas reales; cotejo íntegro de ISO 2011 por la discrepancia editorial TCVN; medición RNF-04 en equipo de laboratorio, instalación RNF-06 en otro equipo y revisión completa de accesibilidad RNF-07. Ninguno se presenta como realizado.

## Nuevo alcance de mejora visual y seguridad (15-12-2026)

El equipo anuló expresamente la instrucción de conservar el frontend y autorizó un rediseño integral sin alterar la arquitectura. Se actualizó `AGENTS.md`. Se detectó que `.env.local` y `entrega-privada/render.env` permanecen fuera de Git y que el archivo ZIP privado original contiene actas, no credenciales de Neon. El nuevo ZIP de código se generará exclusivamente desde archivos rastreados por Git; el académico desde una lista cerrada de entregables. Se reforzaron `.gitignore` y `.dockerignore` para los archivos `.env` y ZIP. La rotación de la credencial Neon expuesta en un ZIP previo queda pendiente de coordinar con Render para evitar interrupción.

## Rediseño y verificación local (15-12-2026)

Se implementó una estructura de aplicación con navegación lateral, encabezado compacto, inicio operativo, biblioteca tabular con búsqueda y filtro, mapa normativo, ficha, evaluación por actividades y tablero con resultados por parte/proceso, distribución y brechas. Se conservaron React, Express, PostgreSQL y los permisos. El flujo de organizaciones ahora conserva la selección al entrar en Evaluar. Los borradores de evaluación se guardan temporalmente por organización y parte en `sessionStorage` y solo se descartan tras confirmarse el guardado en la API. El formulario de organización ya no se limpia si el servidor rechaza el registro.

Se inspeccionaron mediante Edge headless independiente Inicio, Biblioteca, Evaluar y Tablero en 1920×1080, 1366×768, 1280×720, 768×1024 y 390×844: veinte capturas locales en `entrega-privada/visual-local/`, sin desbordamiento horizontal ni errores de JavaScript en esos recorridos. La base local de Docker aún conserva el catálogo de 13 ejemplos; las capturas finales y la verificación de 67 tareas requieren la versión publicada. `npm test` en PostgreSQL de pruebas exclusivo: 9/9. `npm run build`: correcto.

El informe privado se compiló con XeLaTeX, Times New Roman 12, interlineado 1,5 y sangría de 1,27 cm; PDF de 24 páginas pendiente de revisión de maquetación y actualización con capturas del nuevo frontend. No se alteró el ZIP original ni las actas firmadas.

**Bloqueo externo:** el navegador integrado de este chat informó que el acceso local está indisponible, por lo que no fue posible editar la variable privada `DATABASE_URL` en Render. No se reinició la contraseña Neon porque eso interrumpiría la producción antes de poder actualizar Render. La rotación preventiva sigue pendiente; se mantiene el servicio activo. El rediseño aún no está publicado. No declarar la entrega como final hasta desplegar, verificar producción y generar los ZIP seguros.

## Producción rediseñada y regresión (15-12-2026)

Tras despliegue manual del commit `20bb795` por el equipo, la URL pública sirvió un nuevo paquete React y `/api/health` respondió HTTP 200. Chromium headless independiente confirmó 14 fichas, tres roles sin errores de JavaScript, cinco secciones de administración y ocultación de Evaluar para consultor. Se conservaron tres revisiones de la organización ficticia de demostración, con 20,90 %, 51,49 % y 84,92 %; la última tiene 67 respuestas, 14 brechas y un PDF real descargado. No son resultados de auditoría real. Se detectaron ajustes menores posteriores al despliegue: contraste secundario, nombre GP/IS del tablero, comparación del historial y visibilidad de la actividad activa. Requieren un último despliegue y comprobación.

Los manuales de usuario y técnico se actualizaron y generaron en PDF (2 y 3 páginas) desde Markdown. El informe privado se compiló en A4 con Times New Roman incorporada (confirmada por `pdffonts`), 12 puntos, interlineado 1,5 y sangría 1,27 cm; tiene 24 páginas y mantiene la portada y las actas originales intactas. La última compilación y revisión visual deben realizarse tras reemplazar las capturas con el frontend final.

## Entrega académica tras el último despliegue (15-12-2026)

Render publicó el commit `e4659dc`: HTTPS y `/api/health` HTTP 200, paquete React nuevo `index-v7vNoFeN.js`. Consulta autenticada final: 14 normas, 132 ítems, 67 del Perfil Básico, tres revisiones ficticias (última 84,92 %) y archivo/enlace/responsable/fecha recuperables. La captura del Historial muestra +30,59 y +33,43 puntos entre revisiones. Chromium headless verificó evaluador, administrador y consultor sin errores de JavaScript; la opción Evaluar no aparece para consultor. Axe-core en la versión pública registró cero infracciones automáticas WCAG A/AA en seis vistas; no se afirma conformidad WCAG completa.

Se sustituyeron las seis capturas anteriores del informe privado por capturas actuales de la aplicación rediseñada y se añadió una séptima de Historial. Las anteriores quedaron etiquetadas `antes_` en la entrega, para comparación. El informe LaTeX se compiló con XeLaTeX dos veces, 25 páginas A4; `pdffonts` confirma Times New Roman. Se inspeccionó una hoja de contacto de las 25 páginas sin observar cortes notorios. El manual de usuario PDF contiene capturas actuales (4 páginas), el técnico PDF tiene 3 páginas. La presentación editable y PDF conserva 11 diapositivas, actualizadas con capturas actuales e inspeccionadas en hoja de contacto. La evaluación ficticia actual generó un PDF real desde la API pública.

Se generó un ZIP de código mediante `git archive`, 50 entradas, sin rutas sensibles ni coincidencias con credenciales de Neon; se regenerará después del último commit documental. El ZIP académico se preparó mediante lista cerrada, 32 entradas, sin secretos ni actas. La copia privada de las actas firmadas se archivó fuera de `EntregaFinal`; el original sigue intacto. **Rotación Neon pendiente de intervención en Render:** no se cambió el rol ni la contraseña de producción porque el navegador integrado de este chat no permite editar la variable privada en Render. El equipo debe coordinar el cambio según las instrucciones finales; hasta entonces el riesgo residual de la credencial presente en un ZIP anterior no está cerrado. Siguen pendientes la aceptación académica, datos reales de SC-01/esfuerzo, cotejo completo de ISO 2011, medición formal RNF-04 en laboratorio, instalación RNF-06 en otro equipo y prueba de accesibilidad con usuarios/teclado completa.

## Preparación de rotación de Neon (15-12-2026)

Se investigó el procedimiento oficial de Neon para rotar sin interrupción mediante un rol paralelo. Se creó temporalmente `iso29110_app_v2` en el proyecto existente y se comprobó conexión TLS de lectura a las 14 normas y cuatro evaluaciones existentes. La inicialización del backend con ese rol falló por `permission denied for schema public`: el backend ejecuta `ALTER TABLE` al arrancar y el nuevo rol no es propietario de las tablas. El intento de concederle membresía del rol propietario fue rechazado por PostgreSQL (requiere ADMIN sobre `neondb_owner`). Se eliminó el rol temporal; sus credenciales locales se invalidaron y se sobrescribieron. **No se rotó la clave del rol actual** porque Render no puede actualizarse desde este chat. La aplicación siguió respondiendo HTTP 200 después de esta preparación.

Para completar la rotación, el equipo debe coordinar la opción de restablecer la contraseña del rol propietario en Neon con la variable privada `DATABASE_URL` de Render. Neon advierte que la contraseña antigua deja de autenticar en la siguiente conexión, por lo que puede existir una breve interrupción entre ambos cambios; no se promete cero tiempo de inactividad. Es indispensable verificar salud y datos tras el cambio, y actualizar cualquier copia local de la URL. No publicar la nueva cadena.

## Cierre de administración y cambio de prioridad (15-12-2026)

En PostgreSQL exclusivo de pruebas se recorrió la administración desde navegador: alta y edición de familia; alta de norma, apartado, ítem y usuario; lectura de persistencia; eliminación de los cinco registros de prueba. Cero errores de JavaScript. M7 y RF-15 pasan a verificados según `docs/matriz-cumplimiento-final.md`. El servidor temporal de pruebas se detuvo.

El usuario canceló definitivamente la rotación de credenciales Neon e indicó no modificar contraseñas ni Render. No se realizará ninguna acción adicional de rotación. Los ZIP finales se comprobarán nuevamente para asegurar que no incluyan credenciales. La aceptación académica, las horas/solicitud SC-01, el cotejo normativo completo y las verificaciones RNF que requieren laboratorio u otro equipo permanecen identificados como pendientes humanos.
