# Mon Vieux Grimoire

Site de notation de livres. Le dépôt contient deux parties :

- `frontend/` : l'application React fournie. Elle n'est pas modifiée.
- `backend/` : l'API Node.js / Express / MongoDB développée dans ce projet.

## Fonctionnement

Le front (http://localhost:3000) envoie des requêtes HTTP à l'API (http://localhost:4000). L'API lit et écrit les données dans une base MongoDB Atlas.

Le back-end suit une organisation en couches :

| Dossier / fichier | Rôle |
|---|---|
| `server.js` | Charge `.env`, se connecte à MongoDB, puis démarre le serveur HTTP. |
| `app.js` | Crée l'application Express : CORS, lecture du JSON, branchement des routes. |
| `routes/` | Associe chaque URL et méthode HTTP à une fonction de contrôleur. |
| `controllers/` | Contient la logique de chaque route (lecture, écriture, réponses). |
| `models/` | Décrit la forme des données stockées dans MongoDB (schémas Mongoose). |

### Modèles

- **Book** : `userId`, `title`, `author`, `imageUrl`, `year`, `genre`, `ratings` (liste de `{ userId, grade }`), `averageRating` (0 par défaut).
- **User** : `email` (unique), `password` (stocké haché avec bcrypt, jamais en clair).

### Routes

| Méthode | URL | Rôle | État |
|---|---|---|---|
| GET | `/api/books` | Liste de tous les livres | Fait |
| GET | `/api/books/:id` | Un livre par son id (404 s'il n'existe pas) | Fait |
| POST | `/api/books` | Crée un livre | Fait |
| PUT | `/api/books/:id` | Modifie un livre | Fait |
| DELETE | `/api/books/:id` | Supprime un livre | Fait |
| GET | `/api/books/bestrating` | Les 3 livres les mieux notés | À faire |
| POST | `/api/books/:id/rating` | Note un livre | À faire |
| POST | `/api/auth/signup` | Inscription : `{ email, password }` → `{ message }` | Fait |
| POST | `/api/auth/login` | Connexion : `{ email, password }` → `{ userId, token }` | Fait |

À la connexion, l'API renvoie un token JWT valable 24 h, signé avec `JWT_SECRET`.

## Lancer le projet en local

Prérequis : Node.js et npm, et un accès à une base MongoDB Atlas (votre adresse IP doit être autorisée dans Atlas, rubrique *Network Access*).

### 1. Configurer le back-end

Créer le fichier `backend/.env` avec ces trois variables :

```
PORT=4000
MONGODB_URI=<adresse de connexion MongoDB Atlas>
JWT_SECRET=<longue chaîne aléatoire>
```

Ce fichier contient des secrets. Il est ignoré par Git et ne doit jamais être publié.

### 2. Démarrer l'API (terminal 1)

```
cd backend
npm install
npm run dev
```

`npm run dev` utilise nodemon et recharge l'API à chaque modification. `npm start` lance la même API sans rechargement.

Le terminal doit afficher `Connexion à MongoDB réussie !` puis `API à l'écoute sur le port 4000`. Vérification : http://localhost:4000/api/test doit répondre `{"message":"API OK"}`.

### 3. Démarrer le front (terminal 2)

```
cd frontend
npm install
npm start
```

Le site s'ouvre sur http://localhost:3000.

## Technologies

Node.js, Express 5, MongoDB Atlas, Mongoose, dotenv, cors, bcrypt, jsonwebtoken, nodemon (développement).