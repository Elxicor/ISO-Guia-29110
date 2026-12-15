# Plan de proyecto — borrador para aprobación del equipo

**Equipo:** Danna Andrade, David Pilaguano y Erick Tufiño  
**Asignatura:** Aseguramiento de la Calidad del Software — ESPE  
**Fecha prevista de entrega:** 10 de diciembre de 2026  
**Inicio de planificación:** 8 de diciembre de 2026  
**Versión:** 0.1 — propuesta; estimaciones por confirmar

## Objetivo

Construir y documentar una primera versión demostrable de ISO-Guía 29110 que cubra la biblioteca, el checklist de Perfil Básico, cálculo del tablero y reporte, con despliegue local reproducible por Docker Compose.

## Alcance del incremento

Incluye catálogo resumido de 14 entradas, fuentes oficiales enlazadas, 13 controles de Perfil Básico, respuestas con notas, persistencia, cálculo y exportación CSV. Informe APA 7, manuales, documentación GP/IS y presentación son productos del equipo pendientes. Administración de contenido/usuarios, PDF, autenticación y checklists completos de otras partes permanecen por priorizar y cerrar con docente dado el plazo corto.

## Roles propuestos

| Integrante | Responsabilidad primaria | Revisión cruzada |
|---|---|---|
| Danna Andrade | Gestión, cronograma, actas y control de cambios | Informe y aceptación |
| David Pilaguano | Requisitos, fuentes, arquitectura y modelo | Verificación funcional |
| Erick Tufiño | Integración, implementación y empaquetado | Pruebas y manuales |

El equipo puede redistribuir tareas; registrar el acuerdo real en acta. Los tres deben aportar commits y participar en la exposición.

## Calendario de recuperación

| Fecha | Trabajo y producto | Responsable inicial |
|---|---|---|
| 08-dic | Acordar requisitos, roles y organización de ejemplo; validar catálogo y umbrales; plan y acta | Todo el equipo |
| 09-dic | Completar checklists y fuentes; integrar la aplicación y ejecutar verificación manual; manuales | David (catálogo/docs), Erick (app), Danna (integración/actas) |
| 10-dic | Corregir, generar informe/evidencias reales, reporte ejemplo y demo de 10 minutos | Todo el equipo |

Registrar horas reales y desviaciones al cierre; estas fechas no reemplazan las sesiones o validaciones del docente.

## Seguimiento, cambios y riesgos

Reunión diaria breve con acta, checklist de tareas y comparación con la fecha objetivo. Documentar toda solicitud de cambio con fecha, solicitante, impacto, decisión y responsable. Riesgos: plazo de dos días desde el inicio; datos ISO erróneos o enlaces incompletos; alcance funcional mayor al tiempo; falta de cliente externo de validación; problemas de Docker en demo. Respuestas: congelar el incremento prioritario, revisar fuentes primarias, validar en otra máquina y mantener captura/video local de contingencia.

## Criterios de aceptación del incremento

- `docker compose up --build` levanta la aplicación y PostgreSQL.
- Catálogo completo visible y enlaces rotulados.
- Respuestas y evidencias de ejemplo generan un reporte reproducible.
- Las cuatro opciones de respuesta afectan correctamente los conteos y la fórmula excluye No aplica.
- CSV descargable y documentación de ejecución.
- La evaluación de ejemplo se etiqueta como demostrativa; cliente/evidencias reales se obtienen antes de la entrega.

## Control documental

Mantener los artefactos en Git, con commits identificables por los tres integrantes. No inventar firmas, decisiones del cliente, pruebas realizadas, horas o reportes de avance.
