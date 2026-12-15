# Instrucciones del proyecto

- Fuente principal: `Guia_Actividad_ISO_29110_ESPE.pdf`; los RF/RNF del borrador `docs/requisitos.md` no son los oficiales.
- Alcance vigente: rediseñar integralmente el frontend para mejorar usabilidad, accesibilidad y calidad visual, conservando reglas de negocio, roles, datos y arquitectura. Esta instrucción sustituye la restricción visual anterior.
- Conservar React, Express, PostgreSQL y Docker. No borrar datos de la aplicación.
- El ZIP `Informe_y_Actas_firmadas_ISO29110.zip` contiene informe LaTeX, capturas y actas firmadas. No modificar actas ni publicar firmas. Actualizar el informe únicamente en una copia.
- Mantener `SEGUIMIENTO.md` como registro único de fases, pruebas y pendientes.
- Ejecutar pruebas de API solo con `TEST_DATABASE_URL` de una base PostgreSQL exclusiva. Verificar `npm test` y `npm run build` después de cambios.
- No declarar requisitos, despliegue ni documentos verificados sin comprobación real. No inventar tareas normativas, evidencias o aprobaciones.
- Matriz de permisos acordada en el informe: administrador gestiona catálogo y usuarios; evaluador autoevalúa; consultor consulta.
- La entrega de código debe generarse desde archivos rastreados por Git. Nunca comprimir el directorio completo: contiene `.env.local`, `entrega-privada`, `.git` y `node_modules`.
