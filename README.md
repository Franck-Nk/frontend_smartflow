# SmartFlow

Plateforme de gestion d'événements (concerts, conférences, festivals, etc.).

## Démarrage rapide

### Backend

Voir le guide complet : **[backend/README.md](./backend/README.md)**

```bash
# 1. PostgreSQL (Docker)
docker compose up -d

# 2. Backend
cd backend
npm install
cp .env.example .env
npx prisma db push
npm run db:seed
npm run dev
```

### Frontend

```bash
npm install
npm run dev
```

- Frontend : http://localhost:5173
- API : http://localhost:3000

## Compte admin par défaut

| Email | Mot de passe |
|-------|--------------|
| admin@smartflow.com | password123 |
