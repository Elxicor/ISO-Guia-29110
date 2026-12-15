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
| P-07 | RF-01 | Consultar datos del catálogo | 14 partes, 5 ítems por otras 13 partes | 14 normas, 78 ítems totales | Aprobado para cantidad | API y aserciones de integración |
| P-08 | RNF-04 | Medir cinco GET `/api/data` locales | Menos de 2 s en equipo de laboratorio | 32,8; 41,9; 16,7; 20; 24,8 ms en este equipo | Parcial: equipo distinto | PowerShell `Stopwatch`, 15-12-2026 |
| P-09 | RNF-05 | Compilar frontend y revisar Git | Build correcto, código versionado | `npm run build` correcto; cuatro commits locales | Aprobado localmente | Salida Vite y `git log` |
| P-10 | RNF-06 | Instalar en otro equipo | Arranque reproducible | No se dispone de segundo equipo | Pendiente | Manual técnico actualizado |
| P-11 | RNF-07 | Inspeccionar contraste, etiquetas y teclado | Navegación accesible | Etiquetas visibles y foco definido en CSS; sin auditoría de contraste/teclado completa | Pendiente | Código y recorrido parcial |

## Resultados y límites

La pantalla de evaluación mostró los ítems del Perfil Básico fuera de orden lexicográfico; se corrigió en código y la compilación posterior pasó. No se repitió el recorrido de navegador tras ese último cambio. La cobertura de tareas normativas de la edición 2011 sigue incompleta (13 ítems de ejemplo); no se marca RF-06 como aceptado completamente. Los 14 enlaces ISO no pudieron verificarse mediante HEAD porque el sitio respondió 403 a automatización. La URL pública, presentación con capturas actuales y aceptación académica siguen pendientes.

No se usaron datos reales de organizaciones. La organización «Organización de prueba Docker» es ficticia y pertenece al entorno aislado de prueba.
