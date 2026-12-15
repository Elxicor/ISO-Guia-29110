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
