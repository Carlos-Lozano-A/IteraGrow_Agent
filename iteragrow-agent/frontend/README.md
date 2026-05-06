# IteraGrow Agent Frontend

Aplicacion React + Vite para el formulario de diagnostico y panel IteraGrow.

## Scripts

```bash
npm install
npm run dev
npm run build
```

## Estructura principal

```text
frontend/src/
├── app/
│   ├── router.jsx
│   └── store.js
├── pages/
├── features/
│   └── onboarding/
├── components/
├── services/
├── App.jsx
└── main.jsx
```

## Flujo actual

- Cliente externo: `/onboarding`
- Login equipo IteraGrow: `/login`
- Dashboard interno: `/dashboard`
- Modulo Seguimiento: `/seguimiento`
- Modulo Operacion: `/operacion`
- Detalle interno por cliente: `/clientes/:clientId`

Credenciales demo:

```text
Email: admin@iteragrow.test
Clave: IteraGrow123
```

La autenticacion local esta en `src/services/authService.js`.

La informacion de clientes ya intenta consumirse desde el backend usando `VITE_API_URL`:

```text
GET    /api/clients?module=seguimiento
GET    /api/clients?module=operacion
GET    /api/clients/:clientId
POST   /api/clients
PATCH  /api/clients/:clientId/accept
POST   /api/diagnostic
```

Si el backend no responde, `src/services/clientRepository.js` mantiene un fallback temporal en `localStorage` para desarrollo.

## API

Configura la URL del backend en `.env`:

```text
VITE_API_URL=http://127.0.0.1:3001
```

Por ahora el frontend mantiene un fallback local en `src/services/aiService.js`. Cuando el backend este listo, ese archivo debe llamar a `POST /api/diagnostic`.
