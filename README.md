<img width="500" height="500" alt="All Service" src="https://github.com/user-attachments/assets/73be8b2d-d9ab-4142-ba3b-bafb9c094619" />

# All Service Front

Frontend de **Service**, una app de tipo "marketplace de servicios": un Prestador se
registra y publica Servicios (agrupados por categoría), un Cliente los busca y
solicita, y le llega una notificación al Prestador para aprobar o rechazar esa
solicitud. Hecho en React + Vite, consume la API en [Service-Python](../../Service-Python).

## Stack

- React 19 + React Router
- Vite
- Bootstrap (estilos) + Swiper (carruseles)
- Context API propio para la sesión (login con JWT, separado Cliente/Prestador)

## Estructura

```
src/
  Service/    llamadas a la API del backend (una por entidad: Cliente, Prestador, Servicio, ...)
  context/    AuthContext (sesión / token / login)
  components/ piezas reutilizables (carruseles, rutas protegidas)
  layout/     header, layout del dashboard
  pages/      pantallas (login, registro, perfiles, servicio, social, etc.)
```

## Cómo correrlo

Requisitos: Node.js, y el backend de [Service-Python](../../Service-Python) corriendo
(por defecto en `http://localhost:8000`).

1. Instalar dependencias:

   ```
   npm install
   ```

2. Copiar `.env.example` a `.env` y apuntar a donde esté corriendo el backend:

   ```
   cp .env.example .env
   ```

   `.env` **no se versiona** (ver `.gitignore`) porque ahí va la URL del backend, que
   puede cambiar según quién lo corra.

3. Levantar el servidor de desarrollo:

   ```
   npm run dev
   ```

   Por defecto queda en `http://localhost:5177` (puerto fijado en `vite.config.js`
   para que coincida con `CORS_ORIGIN` del backend).

## Variables de entorno

| Variable | Para qué | Default si no está |
|---|---|---|
| `VITE_API_URL` | URL base de la API del backend | `http://localhost:8000` |
