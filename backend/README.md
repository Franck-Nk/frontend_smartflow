# SmartFlow — Backend API

API Node.js / Express alignée sur le contrat du frontend (`src/services/`).

## Prérequis

- Node.js 18+
- PostgreSQL

## Installation

```bash
cd backend
npm install
cp .env.example .env   # adapter DATABASE_URL
npx prisma db push
npm run db:seed
npm run dev
```

Le serveur démarre sur `http://localhost:3000`.

## Frontend

À la racine du projet :

```bash
npm install
npm run dev
```

Le proxy Vite redirige `/api` vers le backend.

## Comptes de test (seed)

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Admin | admin@smartflow.com | password123 |
| Organisateur | organizer@smartflow.com | password123 |
| Participant | participant@smartflow.com | password123 |

## Configuration `.env`

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/smartflow?schema=public"
JWT_SECRET="change-me-in-production"
JWT_EXPIRES_IN="7d"
PORT=3000
CORS_ORIGIN="http://localhost:5173"
```

## Endpoints

Voir les services frontend : `src/services/*.service.ts`
