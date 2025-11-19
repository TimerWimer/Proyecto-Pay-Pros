# Frontend — To-do List (React + TypeScript + Tailwind + Vite)

Descripción
Cliente React para la To-Do List. Se comunica con el backend por JWT (Authorization: Bearer <token>).

Requisitos
- Node.js 22.21.1
- npm

Instalación y ejecución
1. Instalar dependencias
   cd frontend
   npm install

2. Ejecutar
   npm run dev
   - Por defecto Vite abre http://localhost:5173

Flujo de uso (pasos rápidos)
1. Abrir http://localhost:5173
2. Registrarse (Register) — crea usuario en backend
3. Iniciar sesión (Login) — guarda token en localStorage
4. Ir a "Mis tareas" y crear/editar/eliminar tareas.

Integración con el backend
- `src/services/api.ts` es la instancia axios que añade Authorization con el token guardado por `src/services/auth.ts`.
- Asegurate de que VITE_API_BASE apunte al backend.

Problemas comunes y soluciones
- net::ERR_FAILED o CORS: habilitar CORS en backend (ver backend/README.md) o usar proxy de Vite.
- Tailwind / PostCSS errors: instalar `@tailwindcss/postcss` o usar versión de Tailwind compatible.