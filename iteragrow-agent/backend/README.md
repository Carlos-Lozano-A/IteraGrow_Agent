# IteraGrow Agent Backend

API Node/Express con base de datos Neon Postgres.

## Configuracion

1. Crea un proyecto en Neon.
2. Copia el connection string pooled o direct.
3. Crea `backend/.env` usando `.env.example`.

```text
PORT=3001
FRONTEND_URL=http://127.0.0.1:5173
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DB?sslmode=require
```

## Scripts

```bash
npm install
npm run db:migrate
npm run dev
```

## Tablas

```text
app_users
clients
client_phase_records
schema_migrations
```

`clients` guarda el estado general del cliente:

```text
module: seguimiento | operacion
status: received | accepted | archived
current_phase: phase-a | phase-b
```

`client_phase_records` guarda la informacion por fase:

```text
phase-a: form_data + generated_system
phase-b: production_data
```

## Endpoints

```text
GET    /health
POST   /api/diagnostic
POST   /api/diagnostic { persist: true, form: {...} }

GET    /api/clients
GET    /api/clients?module=seguimiento
GET    /api/clients?module=operacion
GET    /api/clients/:clientId
POST   /api/clients
PATCH  /api/clients/:clientId/accept
```

## Siguiente integracion

El frontend hoy usa `localStorage` en `frontend/src/services/clientRepository.js`.
Para produccion, reemplazar ese archivo para consumir estos endpoints.
