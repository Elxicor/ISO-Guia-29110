# Manual técnico de instalación — borrador

## Requisitos

Docker Desktop actualizado y ejecutándose.

## Arranque

En PowerShell, desde la raíz del repositorio:

```powershell
Copy-Item .env.example .env
# Opcional: edite .env y defina una contraseña local distinta.
docker compose up --build
```

En navegador: `http://localhost:3000`; salud de API: `http://localhost:3000/api/health`.

## Operación

- `docker compose ps`: revisar contenedores.
- `docker compose logs -f app`: revisar API.
- `docker compose down`: detener servicios y conservar datos.
- `docker compose down -v`: elimina permanentemente el volumen de PostgreSQL y las evaluaciones almacenadas. Ejecutar solo si el equipo acepta perder esos datos.

## Variables

`POSTGRES_PASSWORD` en `.env` controla credencial local de PostgreSQL. No publicar `.env` ni usar el valor predeterminado en un servidor compartido. Los datos son académicos de demostración y no deben contener información sensible. La app todavía no tiene autenticación.

## Arquitectura

El servicio `frontend` sirve el bundle React en Nginx por el puerto 3000 del host y envía las rutas `/api` al servicio `backend` (Express/Node.js, puerto 3000 dentro de la red Compose). El servicio `db` usa PostgreSQL 16 con volumen persistente y no publica su puerto al host. El esquema se aplica al inicializar un volumen nuevo. El API siembra las 14 partes, los 13 ítems del Perfil Básico y cinco ítems específicos para cada una de las demás partes al arrancar.
