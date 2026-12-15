# Especificación inicial de requisitos

**Proyecto:** ISO-Guía 29110  
**Asignatura:** Aseguramiento de la Calidad del Software — ESPE  
**Integrantes:** Danna Andrade, David Pilaguano, Erick Tufiño  
**Versión:** 0.1 — 8 de diciembre de 2026  
**Estado:** Borrador para validación del equipo/docente

## Propósito y alcance

Construir una aplicación web para consultar resúmenes de las partes ISO/IEC 29110 indicadas en la guía del proyecto, registrar respuestas de autoevaluación con notas de evidencia y generar un reporte de estado. Esta herramienta es orientativa y no reemplaza el texto oficial, una evaluación formal ni una certificación.

## Usuarios

- Visitante/estudiante: consulta fichas y enlaces.
- Evaluador: registra nombre de organización y responde el checklist.
- Docente: revisa la demostración y el reporte.

La autenticación y roles configurables están pendientes; la versión inicial no debe usarse para información sensible.

## Requisitos funcionales

| ID | Requisito | Prioridad |
|---|---|---|
| RF-01 | Mostrar las 14 entradas de la Tabla 6 agrupadas por categoría. | Alta |
| RF-02 | Presentar código, título, edición, propósito, audiencia, tipo de acceso y fuente oficial. | Alta |
| RF-03 | Mostrar la lista de verificación por norma; incluir al menos cinco ítems en cada una. | Alta |
| RF-04 | Para el Perfil Básico, incluir los 13 ítems mínimos/desglosados de GP e IS de la guía. | Alta |
| RF-05 | Permitir las respuestas Cumple, Parcial, No cumple y No aplica, junto con nota de evidencia. | Alta |
| RF-06 | Guardar evaluaciones y respuestas en PostgreSQL. | Alta |
| RF-07 | Calcular índice y estado por norma y global con la fórmula documentada. | Alta |
| RF-08 | Exportar un reporte CSV con porcentajes, estados y conteos. | Media |
| RF-09 | Servir aplicación y API mediante Docker Compose. | Alta |
| RF-10 | Permitir agregar o editar normas sin compilar manualmente la interfaz. | Media; pendiente módulo de administración |
| RF-11 | Administrar usuarios/roles y exportar PDF. | Media; pendiente |

## Requisitos no funcionales

- RNF-01: Aplicación web adaptable a escritorio y móvil moderno.
- RNF-02: Separación de presentación, lógica de negocio y persistencia.
- RNF-03: PostgreSQL persiste evaluaciones entre reinicios.
- RNF-04: No redistribuir textos ISO protegidos; enlazar a catálogos oficiales y declarar modalidad de acceso.
- RNF-05: Las fichas son paráfrasis con fuentes y fecha de revisión.
- RNF-06: El esquema permite asociar nuevas familias de normas en futuras versiones.
- RNF-07: Los nombres del equipo no deben convertirse en credenciales ni datos sensibles.

## Reglas de cálculo

Se cuentan solo respuestas con Cumple, Parcial o No cumple. No aplica y pendientes no entran en el denominador. Índice (%) = redondear(100 × (Cumple + 0,5 × Parcial) / (Cumple + Parcial + No cumple)). Si no hay respuestas aplicables, el índice es 0 y debe presentarse como sin datos suficientes. Rangos provisionales de estado: Inicial 0–29 %, En proceso 30–59 %, Gestionado 60–84 %, Implementado 85–100 %. El equipo debe validar estos umbrales, pues la guía pide estados pero no fija los cortes.

## Arquitectura inicial

- Frontend: React + Vite.
- API: Node.js + Express.
- Persistencia: PostgreSQL 16.
- Contenedores: Docker Compose; una imagen final sirve estáticos y API, PostgreSQL es servicio separado.
- Datos iniciales: catálogo de paráfrasis en semilla, posteriormente editable por administración.

## Restricciones y pendientes

Verificar edición y disponibilidad de las 14 referencias, corregir enlaces ISO, redactar referencias APA 7 consultadas y completar listas específicas de cada parte. Validar fórmula y estados con docente/cliente. Definir quién actuará como cliente de validación de otro equipo, como especifica la metodología. Asignar roles reales y registrar horas, acuerdos y cambios reales; no inventar evidencias.
