# Ejercicio2 Frontend (Angular 21)

Interfaz CRUD de personas conectada al backend FastAPI en la nube.

## Produccion (Firebase Hosting, sin tarjeta)

```powershell
.\install.ps1
.\deploy.ps1
```

| Servicio | URL |
|----------|-----|
| **App** | https://ing-web-93d49.web.app |
| **API** | https://pierox123274-ejercicio2-api.hf.space/api |

## Local

```powershell
.\install.ps1
npm start -- --port 4201
```

Requiere el backend en `http://localhost:8001` (proxy `/api`).

## Repositorios

- Frontend: https://github.com/Pierox123274/ejercicio2-frontend
- Backend: https://github.com/Pierox123274/ejercicio2-backend

En produccion la app usa el API del backend. Si el API no responde, conecta directamente a Firestore.
