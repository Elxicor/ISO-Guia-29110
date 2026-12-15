# Matriz de cierre frente a la guía ESPE — 15-12-2026

**Criterio de estado:** «Verificado» significa que existe prueba funcional o documental indicada; «Parcial» identifica una parte comprobada y una comprobación aún pendiente; «Pendiente» requiere evidencia que no está disponible. Esta matriz es cierre técnico, no aprobación del equipo ni del docente.

## Módulos

| Módulo | Estado | Evidencia y límite |
|---|---|---|
| M1 Biblioteca | Verificado | 14 normas en producción, búsqueda y grupos en captura actual |
| M2 Fichas | Parcial | 14 fichas con fuentes y estructura; revisión editorial íntegra pendiente |
| M3 Acceso oficial | Verificado con límite externo | Las fichas abren el catálogo oficial; el acceso al texto completo depende de ISO |
| M4 Lista de verificación | Parcial | 67 tareas PM/SI, respuestas, apartados y guardado; equivalencia íntegra ISO 2011 pendiente |
| M5 Tablero | Verificado localmente | Indicadores, proceso, brechas e historial visibles; diferencia temporal añadida y pendiente de comprobar tras el último despliegue |
| M6 Reportes | Verificado | PDF generado y descargado en producción; CSV implementado sin prueba final de navegador |
| M7 Administración | Parcial | Gestión de familias, normas, apartados, ítems y usuarios probada en API; recorrido de interfaz parcial |

## Requisitos funcionales

| ID | Estado | Evidencia o límite |
|---|---|---|
| RF-01 | Verificado | 14 partes agrupadas en producción |
| RF-02 | Parcial | Fichas propias con fuente; falta cotejo editorial completo |
| RF-03 | Verificado | Mapa navegable visible en captura de biblioteca |
| RF-04 | Verificado con límite externo | Botón «Consultar en ISO» y tipos de acceso disponibles; la compra de normas depende de ISO |
| RF-05 | Verificado | Organización ficticia creada en producción |
| RF-06 | Parcial | Jerarquía y 67 tareas; discrepancia 2011/2012 de fuente complementaria |
| RF-07 | Verificado | Cuatro opciones en interfaz y validación de API |
| RF-08 | Verificado | Revisión ficticia en producción contiene archivo, enlace, observación, responsable y fecha; recuperable desde la API |
| RF-09 | Verificado | Tres revisiones ficticias de 67 tareas; tablero de 84,92 % consolidado, GP/IS por proceso y pruebas unitarias de fórmula |
| RF-10 | Verificado | Estados y límites cubiertos por pruebas unitarias |
| RF-11 | Verificado | Tablero público presenta 84,92 % global, avance 67/67, GP/IS, distribución y 14 brechas |
| RF-12 | Verificado | Brecha parcial y acción de mejora persistidas en Neon |
| RF-13 | Verificado | PDF real descargado; CSV queda como opción adicional sin prueba final |
| RF-14 | Parcial | Tres revisiones conservadas; diferencia en puntos añadida al frontend, pendiente de comprobar tras último despliegue |
| RF-15 | Parcial | Roles y API verificados; recorrido completo de todos los formularios pendiente |

## Requisitos no funcionales

| ID | Estado | Evidencia o límite |
|---|---|---|
| RNF-01 | Verificado con condición | Dos clics desde ficha con organización preseleccionada, prueba local previa |
| RNF-02 | Verificado | API reiniciada con datos conservados; producción guardada en Neon |
| RNF-03 | Parcial | `scrypt`, tres roles autenticados y dos rechazos 403; auditoría de seguridad completa no realizada |
| RNF-04 | Pendiente | Falta medición en equipo de laboratorio y tras despertar del plan gratuito |
| RNF-05 | Verificado | GitHub público, historial, README e instalación Docker |
| RNF-06 | Pendiente | Falta instalación por el equipo en un segundo equipo |
| RNF-07 | Parcial | Axe WCAG A/AA local: cero infracciones en acceso, inicio, biblioteca, evaluación, tablero e historial tras corregir contraste; recorrido completo por teclado pendiente |

Las pruebas están detalladas en `docs/informe-pruebas.md`. La adaptación TCVN y su discrepancia editorial están documentadas en `docs/trazabilidad-perfil-basico.md`. No se calcularon porcentajes de cumplimiento global de requisitos porque la guía no define cómo ponderar estados parciales.
