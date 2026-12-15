# Especificación de requisitos v1.1 — pendiente de validación

**Proyecto:** ISO-Guía 29110. **Fuente:** `Guia_Actividad_ISO_29110_ESPE.pdf`, secciones 4.3 y 4.4. **Estado:** actualización técnica no aprobada por el equipo ni por el docente.

## Control de cambios

La versión 0.1 (`requisitos.md`, 8-12-2026) contiene identificadores RF/RNF internos y una fórmula provisional. Esta versión 1.1 adopta los identificadores oficiales de la guía, la fórmula y los estados de la Tabla 4. El borrador original se conserva intacto para trazabilidad.

## Requisitos funcionales y verificación

| ID | Criterio de la guía | Implementación actual | Verificación pendiente |
|---|---|---|---|
| RF-01 | Partes agrupadas por tipo | Biblioteca basada en normas y categorías de BD | 14 partes verificadas en producción |
| RF-02 | Introducciones propias con fuentes | Campos de ficha y fuente oficial | Revisión editorial de 14 fichas |
| RF-03 | Mapa gráfico navegable | Mapa de grupos con botones a fichas | Navegador |
| RF-04 | Acceso al documento oficial | Enlace de catálogo por norma | 14 destinos cotejados con índice ISO; acceso completo depende de ISO |
| RF-05 | Organizaciones evaluables | `orgs`, API y formulario | Registro ficticio en producción aprobado |
| RF-06 | Listas jerárquicas | 67 tareas PM/SI agrupadas en GP/IS | Navegador y API aprobados; cotejo íntegro ISO 2011 pendiente |
| RF-07 | Cuatro respuestas | API y botones de evaluación | API y navegador |
| RF-08 | Evidencia, observación, responsable y fecha | JSONB de respuestas y controles | Archivo y acción de mejora persistidos en Neon; enlace pendiente de caso público |
| RF-09 | Cumplimiento por norma, proceso y organización | `summarize` y tablero | Unitarias y navegador |
| RF-10 | Estado automático | `scoring.js` | Unitarias aprobadas |
| RF-11 | Tablero e indicadores | Tablero desde evaluaciones reales | Navegador |
| RF-12 | Brechas y acciones | Respuestas parcial/no cumple y acción | Navegador |
| RF-13 | Exportar PDF u hoja de cálculo | PDF backend y CSV frontend | PDF en producción aprobado; CSV navegador pendiente |
| RF-14 | Historial | Registro nuevo por guardado e instantánea de ítems | Historial público aprobado; comparación de revisiones pendiente |
| RF-15 | Administración con control de acceso | Familias, normas, apartados, ítems, usuarios | API de roles/extensibilidad aprobada; interfaz pendiente |

Ningún requisito se declara plenamente aceptado solo por la existencia de código. El estado de la matriz debe actualizarse tras la prueba funcional final.

## Requisitos no funcionales

| ID | Criterio oficial | Estado de verificación |
|---|---|---|
| RNF-01 | Marcar ítem en menos de tres clics desde ficha | Flujo de dos clics con organización preseleccionada; medir en navegador |
| RNF-02 | Conservar evaluaciones tras cerrar y abrir | Prueba de integración con reinicio aprobada; persistencia JSONB de producción confirmada sin reinicio |
| RNF-03 | Contraseña protegida y permisos por rol | `scrypt`, sesiones y tres logins públicos; dos rechazos 403 verificados |
| RNF-04 | Ficha y lista en menos de dos segundos | Sin medición en equipo de laboratorio |
| RNF-05 | Git, README e instrucciones de instalación | Git local y manual; revisar clon limpio |
| RNF-06 | Instalación en otro equipo | No verificada; falta segundo equipo |
| RNF-07 | Contraste, textos alternativos y teclado | Pendiente de inspección funcional |

## Regla de cálculo

Cumplimiento (%) = [(C + 0,5 × P) / (T − NA)] × 100. Los pendientes integran T. Se calcula el estado con el valor sin redondear: No iniciado si no hay ítems evaluados; En inicio hasta menos de 40 %; En progreso desde 40 % hasta menos de 80 %; Casi conforme desde 80 % hasta menos de 100 %; Conforme al 100 % con evidencias suficientes. Los casos de 0 % iniciado y todos No aplica se tratan como convenciones complementarias de la aplicación. Una norma completamente No aplica se excluye del consolidado.
