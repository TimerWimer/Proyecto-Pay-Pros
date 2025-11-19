# Backend — To-do List(NestJS + Prisma + MySQL)

Descripción
Servidor REST construido con NestJS que expone endpoints de autenticación (JWT) y CRUD de tareas. Prisma se encarga del acceso a la base de datos MySQL.

Requisitos
- Node.js 20.7.0
- npm
- MySQL (local o remoto)
- npx prisma, prisma cli

Variables de entorno (.env)
Editar '.env' para que incluya:

DATABASE_URL="mysql://todo_user:tu_contraseña@localhost:3306/todo_db"
JWT_SECRET="secreto"
JWT_EXPIRES_IN="1h"
PORT=3000

Instalación y ejecución (pasos exactos)
1. Instalar dependencias
   cd backend
   npm install

2. Generar Prisma Client
   npx prisma generate

3. Crear la base de datos (MySQL)
   Conéctate a MySQL y crea la DB y un usuario (ejemplo):
   ```
   CREATE DATABASE todo_db;
   CREATE USER 'todo_user'@'localhost' IDENTIFIED BY 'tu_contraseña';
   GRANT ALL PRIVILEGES ON todo_db.* TO 'todo_user'@'localhost';
   FLUSH PRIVILEGES;
   ```
   Ajustá DATABASE_URL en `.env` si usás otro usuario/host/puerto.

4. Aplicar migraciones (crea tablas según prisma/schema.prisma)
   npx prisma migrate dev --name init

5. (Opcional) Abrir Prisma Studio para inspeccionar datos
   npx prisma studio

6. Correr el servidor en modo desarrollo
   npm run start:dev
   (o `npm run start` para producción con la compilación previa)

Habilitar CORS
En `src/main.ts` se habilita CORS para que el frontend (por ejemplo http://localhost:5173) pueda hacer peticiones. Si ves errores CORS asegúrate de:
- que main.ts contiene app.enableCors({ origin: 'http://localhost:5173', ... })
- reinicia el servidor después de editar.

Rutas principales (ejemplos)
- POST /auth/register
  Body: { "name":"Nombre", "email":"usuario@example.com", "password":"secreto123" }
  Respuesta: usuario creado (sin password)

- POST /auth/login
  Body: { "email":"usuario@example.com", "password":"secreto123" }
  Respuesta: { accessToken: "...", user: { id, email, name } }

- GET /tasks (Auth)
  Header: Authorization: Bearer <token>

- POST /tasks (Auth)
  Body: { "title":"Tarea", "description":"...", "dueDate":"2025-11-19T12:00:00.000Z", "status":"PENDING" }

- PUT /tasks/:id (Auth)
  Body: campo(s) a actualizar

- DELETE /tasks/:id (Auth)

Ejemplos curl
- Registro:
  curl -i -X POST http://localhost:3000/auth/register \
    -H "Content-Type: application/json" \
    -d '{"name":"Prueba","email":"prueba@example.com","password":"secreto123"}'

- Login:
  curl -i -X POST http://localhost:3000/auth/login \
    -H "Content-Type: application/json" \
    -d '{"email":"prueba@example.com","password":"secreto123"}'

- Crear tarea:
  curl -i -X POST http://localhost:3000/tasks \
    -H "Authorization: Bearer <TOKEN>" \
    -H "Content-Type: application/json" \
    -d '{"title":"Comprar leche","description":"Entera","dueDate":"2025-11-20T10:00:00.000Z"}'

Problemas comunes y cómo resolverlos
- Error PrismaClient not initialized:
  Ejecutá `npx prisma generate` y luego reinicia el servidor.

- Error CORS (preflight blocked):
  Asegurate de que en `main.ts` esté `app.enableCors({ origin: 'http://localhost:5173' })`.

- Campos updatedAt/createdAt en Prisma:
  Si MySQL reclama `updatedAt` al hacer create, confirmá que `updatedAt` en schema.prisma tenga `@updatedAt` y si la tabla ya existe ajustá la columna con SQL:
  ALTER TABLE `Task` MODIFY `updatedAt` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;