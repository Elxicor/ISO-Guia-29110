# Informe de pruebas — versión local del 15-12-2026

**Sistema:** ISO-Guía 29110. **Entorno:** Windows, Node.js 24, PostgreSQL 16 en contenedor exclusivo para pruebas; Docker Compose en proyecto aislado `iso29110-smoke`. **Estado:** pruebas locales realizadas; no equivale a aceptación académica ni prueba pública.

| ID | Requisito | Precondición y procedimiento | Esperado | Obtenido | Estado | Evidencia |
|---|---|---|---|---|---|---|
| P-01 | RF-09/10 | Ejecutar `npm test` con `TEST_DATABASE_URL` exclusivo | Fórmula y límites correctos | 8 pruebas unitarias aprobadas | Aprobado | Salida `node --test`, 15-12-2026; `backend/test/scoring.test.js` |
| P-02 | RF-05/14/15, RNF-02/03 | API crea organización y evaluación; reinicia Express; consulta resultados y roles | Persistencia y restricciones | Prueba de integración aprobada | Aprobado | `backend/test/api.test.js` |
| P-03 | RF-13 | Solicitar `/api/reports/:id.pdf` con sesión válida | PDF descargable | HTTP 200, tipo PDF y cabecera `%PDF` | Aprobado | `backend/test/api.test.js` |
| P-04 | RF-01/06, RNF-01 | Desde ficha 29110-5-1-2, con organización ya seleccionada, pulsar «Evaluar esta parte» y «Cumple» | Ítem marcado en menos de tres clics | Dos clics; avance 1/13, cumplimiento 7,69 % | Aprobado bajo precondición | Recorrido en navegador local, 15-12-2026 |
| P-05 | RF-14, RNF-02 | Guardar evaluación; consultar tablero y PDF; recrear contenedor | Registro conservado | Historial y organización persistieron | Aprobado | Recorrido en navegador y Docker Compose |
| P-06 | RNF-03 | Iniciar sesión con evaluador, consultor y administrador; inspeccionar navegación | Menús según rol | Evaluador: Biblioteca/Evaluar/Tablero; consultor: Biblioteca/Tablero; administrador: Biblioteca/Tablero/Administrar | Aprobado para navegación | Recorrido en navegador; API restringida en P-02 |
| P-07 | RF-01/06 | Consultar datos del catálogo tras la actualización normativa | 14 partes, 67 tareas PM/SI, 5 ítems por otras 13 partes | 14 normas; 67 tareas y 65 criterios de otras partes; 132 ítems totales | Aprobado para cantidad y jerarquía | API y aserciones de integración, 15-12-2026 |
| P-08 | RNF-04 | Medir cinco GET `/api/data` locales | Menos de 2 s en equipo de laboratorio | 32,8; 41,9; 16,7; 20; 24,8 ms en este equipo | Parcial: equipo distinto | PowerShell `Stopwatch`, 15-12-2026 |
| P-09 | RNF-05 | Compilar frontend y revisar Git | Build correcto, código versionado | `npm run build` correcto; cuatro commits locales | Aprobado localmente | Salida Vite y `git log` |
| P-10 | RNF-06 | Instalar en otro equipo | Arranque reproducible | No se dispone de segundo equipo | Pendiente | Manual técnico actualizado |
| P-11 | RNF-07 | Inspeccionar contraste, etiquetas y teclado | Navegación accesible | Etiquetas visibles y foco definido en CSS; sin auditoría de contraste/teclado completa | Pendiente | Código y recorrido parcial |

## Resultados y límites

## Verificación pública del 15-12-2026

| ID | Procedimiento | Resultado |
|---|---|---|
| PR-01 | Solicitar `/api/health` por HTTPS | HTTP 200, `{"ok":true}` |
| PR-02 | Iniciar sesión con las tres cuentas de demostración privadas | Administrador, evaluador y consultor autenticados |
| PR-03 | Consultar catálogo | 14 normas, 67 tareas del Perfil Básico, 132 ítems en total |
| PR-04 | Consultor intenta administrar; administrador intenta registrar organización | Ambas operaciones rechazadas con HTTP 403 |
| PR-05 | Evaluador crea organización y evaluación ficticias | HTTP 201 en ambos casos |
| PR-06 | Comprobar evidencia adjunta y acción de mejora mediante consulta de solo lectura a Neon | Persistencia confirmada en JSONB |
| PR-07 | Consultor descarga reporte de la evaluación | HTTP 200 y cabecera `%PDF` |
| PR-08 | Consultor consulta historial | Evaluación ficticia presente |
| PR-09 | Chromium headless independiente abre la aplicación publicada | Se obtuvieron seis capturas actuales: acceso, biblioteca, ficha, evaluación, tablero y administración |

Las credenciales y la URL de conexión no se registran en este documento. La prueba creó una organización ficticia y una evaluación; esos registros siguen en Neon. No se provocó un reinicio del servicio de producción para medir persistencia, aunque la lectura directa confirmó que la evidencia se guardó en PostgreSQL.

La pantalla de evaluación mostró inicialmente los ítems del Perfil Básico fuera de orden lexicográfico; se corrigió en código. La nueva cobertura de 67 tareas se cotejó contra la adaptación TCVN, que contiene una discrepancia editorial de año; el cotejo íntegro directo con ISO 2011 sigue pendiente. La interfaz actualizada aún requiere recorrido en navegador. Los 14 enlaces se cotejaron con el índice web ISO; las peticiones HEAD directas devolvieron 403. La URL pública, presentación con capturas actuales y aceptación académica siguen pendientes.

No se usaron datos reales de organizaciones. La organización «Organización de prueba Docker» es ficticia y pertenece al entorno aislado de prueba.

## Revisión visual y datos de demostración (15-12-2026)

Tras el rediseño, se recorrieron Inicio, Biblioteca, Evaluar y Tablero mediante Edge/Chromium headless en 1920×1080, 1366×768, 1280×720, 768×1024 y 390×844. Las 20 combinaciones no mostraron desbordamiento horizontal ni errores de JavaScript. Las cinco secciones de Administración se abrieron con la cuenta de administrador local, sin errores de JavaScript. Las capturas locales se conservan fuera de Git en `entrega-privada/visual-local`. La revisión no sustituye una auditoría WCAG completa.

Se crearon en producción tres revisiones sucesivas de una organización **ficticia** denominada «Taller de Software Horizonte (demostración ficticia)», sin borrar datos previos. Sus resultados fueron 20,90 % (22 respuestas), 51,49 % (44 respuestas) y 84,92 % (67 respuestas). Incluyen respuestas de los cuatro tipos, notas y archivo ficticios, enlace al repositorio, responsables y acciones de mejora. Son datos didácticos, no resultados de una auditoría. Se descargó desde la API de producción el PDF de la última revisión y se verificó su cabecera `%PDF`; está en la entrega privada. La comparación temporal visual del nuevo frontend requiere todavía que Render publique el commit del rediseño.

La regresión automatizada posterior al rediseño aprobó 9/9 pruebas con `TEST_DATABASE_URL` apuntando exclusivamente a PostgreSQL de pruebas. La compilación de React pasó. No se ejecutaron pruebas destructivas sobre Neon.

## Accesibilidad, eficiencia y rendimiento (15-12-2026)

Axe-core evaluó las reglas WCAG 2 A/AA y 2.1 AA en acceso, inicio, biblioteca, evaluación, tablero e historial. La primera ejecución detectó contraste 4,47:1 en el texto secundario sobre el fondo gris; se oscureció el token de texto y la segunda ejecución local informó **cero infracciones automáticas** en esas seis vistas. Esta comprobación automatizada no demuestra por sí sola conformidad WCAG completa. Se verificó foco visible por CSS y ausencia de desbordamiento horizontal en cinco tamaños; faltan pruebas con usuarios reales y recorrido exhaustivo por teclado.

En una prueba local con organización preseleccionada, desde la ficha se abrió la evaluación y se marcó un criterio en dos clics. Tras navegar a Biblioteca y regresar a Evaluar, el borrador seguía marcado. Se detectó y corrigió que un error de guardado podía descartar el borrador. También se corrigió la visibilidad de la actividad activa en el menú de evaluación y la denominación GP/IS en el tablero.

Cinco descargas consecutivas de `/api/data` desde este equipo hacia Render, ya activo, tardaron 220, 162, 162, 178 y 163 ms (mediana 163 ms), sin incluir el despertar inicial de Render. No sustituyen la medición RNF-04 en el equipo del laboratorio.

## Confirmación final de Render (15-12-2026)

El equipo desplegó manualmente `e4659dc`. La URL pública respondió HTTP 200 y sirvió los archivos `index-v7vNoFeN.js` y el CSS nuevo. En Chromium headless, evaluador, administrador y consultor ingresaron sin errores de JavaScript; el consultor no recibió la opción Evaluar. Biblioteca mostró 14 fichas, Administración cinco paneles y el Historial tres revisiones ficticias con diferencias de +30,59 y +33,43 puntos. Las capturas finales proceden de esta versión desplegada. Axe-core en producción encontró cero infracciones automáticas en las seis vistas examinadas (acceso, inicio, biblioteca, evaluación, tablero e historial). El servidor conservó las evaluaciones previas después de ambos despliegues.

## Administración y extensibilidad en base de pruebas (15-12-2026)

Se inició Express con `DATABASE_URL` apuntando exclusivamente a `iso_test` en el puerto 3002. En Edge headless, un administrador creó una familia nueva desde el formulario, editó su nombre y creó una norma, un apartado, un ítem y un usuario ficticios vinculados. Una lectura de `/api/data` confirmó la persistencia de los cinco registros y cero errores de JavaScript. Después se eliminaron desde los controles de la interfaz en orden de dependencias; otra lectura confirmó que no quedaban esos registros de prueba. No se alteró Neon ni la base local principal. Esto verifica la extensibilidad sin cambio de código y cierra el recorrido de administración M7/RF-15 dentro del alcance de pruebas.
