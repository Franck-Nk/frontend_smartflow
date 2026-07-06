# SmartFlow — Guide de démarrage du backend

API Node.js / Express + Prisma + PostgreSQL pour l'application SmartFlow.

---

## Prérequis

- **Node.js** 18 ou plus
- **Docker** et **Docker Compose** (recommandé pour PostgreSQL)
- **npm**

> Si PostgreSQL est déjà installé sur votre machine, vous pouvez l'utiliser à la place de Docker en adaptant `DATABASE_URL` dans le fichier `.env`.

---

## Démarrage rapide (avec Docker)

### 1. Lancer PostgreSQL

À la **racine du projet** (là où se trouve `docker-compose.yml`) :

```bash
docker compose up -d
```

Vérifier que le conteneur tourne :

```bash
docker compose ps
```

Le statut doit afficher `healthy` pour `smartflow-postgres`.

### 2. Installer les dépendances du backend

```bash
cd backend
npm install
```

### 3. Configurer les variables d'environnement

```bash
cp .env.example .env
```

Le fichier `.env.example` contient déjà la configuration compatible avec Docker :

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/smartflow?schema=public"
JWT_SECRET="change-me-in-production-use-a-long-random-string"
JWT_EXPIRES_IN="7d"
PORT=3000
CORS_ORIGIN="http://localhost:5173"
```

### 4. Initialiser la base de données

```bash
npx prisma db push
npm run db:seed
```

- `db push` — crée les tables dans PostgreSQL
- `db:seed` — insère des comptes de test et un événement exemple

### 5. Lancer le serveur API

```bash
npm run dev
```

Le backend démarre sur **http://localhost:3000**.

Vous devriez voir dans le terminal :

```
SmartFlow API running on http://localhost:3000
```

### 6. Vérifier que tout fonctionne

```bash
curl http://localhost:3000/health
```

Réponse attendue :

```json
{"status":"ok"}
```

---

## Lancer le frontend (connexion au backend)

Dans un **second terminal**, à la racine du projet :

```bash
npm install
npm run dev
```

Le frontend démarre sur **http://localhost:5173**.

Le proxy Vite redirige automatiquement :
- `/api/*` → `http://localhost:3000`
- `/uploads/*` → `http://localhost:3000` (images importées localement)

---

## Comptes disponibles

### Administrateur (créé automatiquement au démarrage)

| Email | Mot de passe |
|-------|--------------|
| admin@smartflow.com | password123 |

> Ce compte est créé automatiquement si il n'existe pas encore. Le rôle administrateur n'est pas disponible à l'inscription publique.

### Comptes de test (via le seed)

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Organisateur | organizer@smartflow.com | password123 |
| Participant | participant@smartflow.com | password123 |

---

## Commandes utiles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Lance l'API en mode développement (rechargement auto) |
| `npm run build` | Compile TypeScript vers `dist/` |
| `npm start` | Lance l'API en production (après `build`) |
| `npm run db:push` | Synchronise le schéma Prisma avec la base |
| `npm run db:seed` | Réinsère les données de test |
| `npm run db:generate` | Régénère le client Prisma |

### Docker

| Commande | Description |
|----------|-------------|
| `docker compose up -d` | Démarre PostgreSQL en arrière-plan |
| `docker compose down` | Arrête PostgreSQL |
| `docker compose logs -f postgres` | Affiche les logs PostgreSQL |

---

## Structure des dossiers importants

```
backend/
├── src/
│   ├── app.ts              # Point d'entrée Express
│   ├── modules/            # Routes métier (auth, events, etc.)
│   ├── middlewares/        # Auth, validation, upload
│   └── lib/                # Prisma, JWT, admin par défaut
├── prisma/
│   ├── schema.prisma       # Schéma de la base de données
│   └── seed.ts             # Données initiales
├── uploads/events/         # Images importées localement (créé auto)
├── .env                    # Variables d'environnement (à créer)
└── .env.example            # Modèle de configuration
```

---

## Configuration avancée

### Variables d'environnement

| Variable | Description | Défaut |
|----------|-------------|--------|
| `DATABASE_URL` | URL de connexion PostgreSQL | — |
| `JWT_SECRET` | Clé secrète pour les tokens JWT (min. 8 caractères) | — |
| `JWT_EXPIRES_IN` | Durée de validité des tokens | `7d` |
| `PORT` | Port du serveur API | `3000` |
| `CORS_ORIGIN` | Origine autorisée pour le frontend | `http://localhost:5173` |

### Production

```bash
npm run build
npm start
```

Assurez-vous que `JWT_SECRET` est une chaîne longue et aléatoire en production.

---

## Dépannage

### `ECONNREFUSED` sur le port 5432

PostgreSQL n'est pas démarré. Lancez :

```bash
docker compose up -d
```

Attendez quelques secondes que le conteneur soit `healthy`, puis relancez le backend.

### `Port 3000 already in use`

Un autre processus utilise le port 3000. Changez `PORT` dans `.env` ou arrêtez le processus existant.

### Erreur Prisma au démarrage

Réinitialisez la base :

```bash
npx prisma db push
npm run db:seed
```

### Le frontend ne communique pas avec l'API

1. Vérifiez que le backend tourne : `curl http://localhost:3000/health`
2. Vérifiez que `CORS_ORIGIN` dans `.env` correspond à l'URL du frontend (`http://localhost:5173`)
3. Relancez le frontend après avoir démarré le backend

### Images uploadées non visibles

Les images sont stockées dans `backend/uploads/events/`. Le dossier est créé automatiquement au premier upload. Vérifiez que le proxy Vite inclut `/uploads` (déjà configuré dans `vite.config.ts`).

---

## Endpoints principaux

| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/health` | Santé de l'API |
| POST | `/api/auth/login` | Connexion |
| POST | `/api/auth/register` | Inscription |
| GET | `/api/events` | Liste des événements |
| POST | `/api/events` | Créer un événement (organisateur) |
| POST | `/api/events/upload-image` | Upload d'image locale |
| POST | `/api/attendance/validate` | Valider un QR Code |

Pour le détail complet, voir les services frontend dans `src/services/*.service.ts`.
