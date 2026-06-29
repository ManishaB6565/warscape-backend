# WarScape Backend

Express API for WarScape.

## Run locally

```bash
cd warscape-backend
npm install
copy .env.example .env
npm run dev
```

API URL:

```text
http://localhost:5000/api
```

Default demo login:

```json
{
  "soldierId": "WS-001",
  "password": "password123"
}
```

## Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/dashboard/overview`
- `GET /api/missions`
- `POST /api/missions`
- `GET /api/training`
- `PATCH /api/training/:id/progress`
- `GET /api/analytics/summary`
- `GET /api/ar/battlefield`
- `GET /api/assets/presign-upload?fileName=tank.glb&fileType=model/gltf-binary`
