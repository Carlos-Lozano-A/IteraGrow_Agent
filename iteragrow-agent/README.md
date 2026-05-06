# IteraGrow Agent

Proyecto separado en dos areas para trabajar frontend y backend de forma independiente.

## Estructura

```text
iteragrow-agent/
├── frontend/   # React + Vite
├── backend/    # API Node/Express
├── package.json
└── README.md
```

## Frontend

La app React actual quedo en `frontend/`.

```bash
npm --prefix frontend install
npm run dev:frontend
```

URL local por defecto:

```text
http://127.0.0.1:5173/
```

## Backend

La API base quedo en `backend/`.

```bash
npm --prefix backend install
npm run dev:backend
```

URL local por defecto:

```text
http://127.0.0.1:3001/
```

## Flujo de usuarios

```text
Cliente externo
└── /onboarding
    └── Diligencia el formulario y solo ve confirmacion.

Equipo IteraGrow
└── /login
    └── /dashboard
        ├── /seguimiento
        │   └── Clientes registrados que aun no aceptan trabajar con IteraGrow
        ├── /operacion
        │   └── Clientes que aceptaron y pasan a produccion
        └── /clientes/:clientId
        ├── Informacion diligenciada
        ├── Fase A: diagnostico, prompt, propuesta, embudo, landing, KPIs
        └── Fase B: pendiente para produccion
```

Actualmente los registros se guardan temporalmente en `localStorage` desde `frontend/src/services/clientRepository.js`. Para produccion, el backend debe reemplazar esa capa con endpoints y base de datos.

Credenciales demo del login local:

```text
Email: admin@iteragrow.test
Clave: IteraGrow123
```

## Flujo recomendado

- Frontend trabaja principalmente en `frontend/src`.
- Backend trabaja principalmente en `backend/src`.
- Cambios de contrato API deben documentarse en `backend/README.md`.
- Variables de entorno van en `.env`, usando `.env.example` como referencia.
- No subir `node_modules`, `dist`, logs ni archivos `.env` reales.
