# Wedding Planner

Application web fullstack de planification de mariage développée dans le cadre d'un exercice scolaire. Elle permet à des utilisateurs authentifiés de créer et gérer leurs mariages, d'y associer des invités et des prestataires.

---

## Technologies utilisées

### Backend
| Technologie | Rôle |
|---|---|
| Node.js | Environnement d'exécution JavaScript |
| Express.js | Framework HTTP pour l'API REST |
| MongoDB Atlas | Base de données NoSQL hébergée dans le cloud |
| Mongoose | ODM (Object Document Mapper) pour MongoDB |
| JSON Web Token | Authentification stateless via tokens signés |
| bcryptjs | Hachage sécurisé des mots de passe |
| dotenv | Chargement des variables d'environnement |
| CORS | Autorisation des requêtes cross-origin |

### Frontend
| Technologie | Rôle |
|---|---|
| React 18 | Bibliothèque UI basée sur des composants |
| Vite | Bundler et serveur de développement rapide |
| React Router DOM | Navigation SPA côté client |
| Axios | Client HTTP pour les appels à l'API |
| Bootstrap 5 | Framework CSS pour le style et les composants |

---

## Architecture du projet

```
wedding_planner/
│
├── server.js                   # Point d'entrée du serveur Express
├── package.json                # Dépendances backend
├── .env                        # Variables d'environnement (non versionné)
│
├── models/                     # Schémas Mongoose
│   ├── User.js                 # Utilisateur (auth)
│   ├── Wedding.js              # Mariage
│   ├── Guest.js                # Invité (lié à un mariage)
│   ├── Vendor.js               # Prestataire (lié à un mariage)
│   └── Budget.js               # Budget
│
├── routes/                     # Routes Express
│   ├── authRoutes.js           # Inscription et connexion
│   ├── weddingRoutes.js        # CRUD mariages (protégé)
│   ├── guestRoutes.js          # CRUD invités (protégé)
│   ├── vendorRoutes.js         # CRUD prestataires (protégé)
│   └── budgetRoutes.js         # CRUD budgets (protégé)
│
├── middleware/
│   └── auth.js                 # Vérification du token JWT
│
└── client/                     # Application React (Vite)
    ├── package.json
    └── src/
        ├── main.jsx            # Point d'entrée React
        ├── App.jsx             # Routeur principal
        │
        ├── api/
        │   └── axios.js        # Instance Axios + intercepteur token
        │
        ├── components/
        │   ├── Navbar.jsx      # Barre de navigation
        │   └── PrivateRoute.jsx# Garde de route (redirige si non connecté)
        │
        └── pages/
            ├── Login.jsx       # Page de connexion
            ├── Register.jsx    # Page d'inscription
            ├── WeddingList.jsx # Liste des mariages avec invités et prestataires
            ├── AddWedding.jsx  # Formulaire création mariage
            ├── AddGuest.jsx    # Formulaire ajout invité
            └── AddVendor.jsx   # Formulaire ajout prestataire
```

---

## Installation

### Prérequis

- [Node.js](https://nodejs.org/) version 18 ou supérieure
- Un compte [MongoDB Atlas](https://www.mongodb.com/atlas) avec un cluster créé et une base de données accessible

### 1. Cloner le projet

```bash
git clone <url-du-repo>
cd wedding_planner
```

### 2. Installer les dépendances backend

```bash
npm install
```

### 3. Configurer les variables d'environnement

Créer un fichier `.env` à la racine du projet :

```env
MONGO_URI=<votre_chaine_de_connexion_mongodb_atlas>
PORT=3001
JWT_SECRET=<une_clé_secrète_longue_et_aléatoire>
```

| Variable | Description |
|---|---|
| `MONGO_URI` | Chaîne de connexion MongoDB Atlas (format `mongodb+srv://...`) |
| `PORT` | Port d'écoute du serveur backend (défaut : `3001`) |
| `JWT_SECRET` | Clé secrète utilisée pour signer et vérifier les tokens JWT |

> Ne commitez jamais le fichier `.env`. Il est déjà listé dans `.gitignore`.

### 4. Installer les dépendances frontend

```bash
cd client
npm install
```

---

## Lancer l'application

### Backend

Depuis la racine du projet :

```bash
npm start
```

Le serveur démarre sur **http://localhost:3001**. La connexion à MongoDB Atlas est confirmée par le message `MongoDB connecté` dans le terminal.

### Frontend

Depuis le dossier `client/` :

```bash
cd client
npm run dev
```

L'interface est accessible sur **http://localhost:5173**.

> Les deux serveurs doivent tourner simultanément dans deux terminaux distincts.

---

## Routes de l'API

### Authentification — publiques

| Méthode | URL | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Créer un compte utilisateur |
| `POST` | `/api/auth/login` | Se connecter et obtenir un token JWT |

**Corps de la requête — register :**
```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "motdepasse123"
}
```

**Corps de la requête — login :**
```json
{
  "email": "alice@example.com",
  "password": "motdepasse123"
}
```

**Réponse (les deux routes) :**
```json
{
  "token": "<jwt_token>",
  "user": { "id": "...", "name": "Alice", "email": "alice@example.com" }
}
```

---

### Mariages — protégées

> Toutes ces routes nécessitent le header : `Authorization: Bearer <token>`

| Méthode | URL | Description |
|---|---|---|
| `GET` | `/api/weddings` | Lister tous les mariages |
| `GET` | `/api/weddings/:id` | Obtenir un mariage par son ID |
| `POST` | `/api/weddings` | Créer un nouveau mariage |
| `PUT` | `/api/weddings/:id` | Modifier un mariage existant |
| `DELETE` | `/api/weddings/:id` | Supprimer un mariage |

**Corps de la requête — POST/PUT :**
```json
{
  "name": "Alice & Bob",
  "date": "2026-06-15",
  "location": "Château de Versailles"
}
```

---

### Invités — protégées

| Méthode | URL | Description |
|---|---|---|
| `GET` | `/api/guests` | Lister tous les invités |
| `GET` | `/api/guests?weddingId=<id>` | Lister les invités d'un mariage spécifique |
| `GET` | `/api/guests/:id` | Obtenir un invité par son ID |
| `POST` | `/api/guests` | Ajouter un invité |
| `PUT` | `/api/guests/:id` | Modifier un invité |
| `DELETE` | `/api/guests/:id` | Supprimer un invité |

**Corps de la requête — POST :**
```json
{
  "name": "Jean Dupont",
  "weddingId": "<id_du_mariage>"
}
```

---

### Prestataires — protégées

| Méthode | URL | Description |
|---|---|---|
| `GET` | `/api/vendors` | Lister tous les prestataires |
| `GET` | `/api/vendors?weddingId=<id>` | Lister les prestataires d'un mariage spécifique |
| `GET` | `/api/vendors/:id` | Obtenir un prestataire par son ID |
| `POST` | `/api/vendors` | Ajouter un prestataire |
| `PUT` | `/api/vendors/:id` | Modifier un prestataire |
| `DELETE` | `/api/vendors/:id` | Supprimer un prestataire |

**Corps de la requête — POST :**
```json
{
  "name": "Studio Photo Martin",
  "type": "Photographe",
  "contact": "06 12 34 56 78",
  "weddingId": "<id_du_mariage>"
}
```

---

## Authentification JWT

Le système d'authentification repose sur les **JSON Web Tokens (JWT)**, un standard ouvert (RFC 7519).

### Fonctionnement

1. L'utilisateur s'inscrit (`/register`) ou se connecte (`/login`) avec son email et son mot de passe
2. Le backend vérifie les identifiants. Si valides, il génère un token JWT signé avec `JWT_SECRET`, valable **7 jours**
3. Le token est retourné au frontend et stocké dans le `localStorage` du navigateur
4. À chaque requête vers une route protégée, le frontend joint automatiquement le token dans le header HTTP via un intercepteur Axios :
   ```
   Authorization: Bearer <token>
   ```
5. Le middleware `auth.js` intercepte la requête, vérifie la signature du token et autorise ou rejette l'accès

### Sécurité des mots de passe

Les mots de passe ne sont jamais stockés en clair. Avant la sauvegarde en base, **bcryptjs** applique un hachage avec un facteur de coût de 10 rounds. La comparaison lors du login se fait également via bcrypt, sans jamais déchiffrer le hash.

### Protection des routes frontend

Le composant `PrivateRoute` vérifie la présence du token dans le `localStorage` avant d'afficher une page. Si le token est absent, l'utilisateur est automatiquement redirigé vers `/login`.

---

## Stockage des données dans MongoDB

Les données sont hébergées sur **MongoDB Atlas**, une base de données NoSQL orientée documents dans le cloud. Mongoose est utilisé comme ODM pour définir des schémas typés et interagir avec la base.

### Collections

| Collection | Champs principaux |
|---|---|
| `users` | `name`, `email`, `password` (hashé), `createdAt` |
| `weddings` | `name`, `date`, `location` |
| `guests` | `name`, `weddingId` (référence vers `weddings`) |
| `vendors` | `name`, `type`, `contact`, `weddingId` (référence vers `weddings`) |
| `budgets` | `title`, `amount`, `paid` |

### Relations

Les invités et prestataires sont liés à un mariage via le champ `weddingId` (de type `ObjectId`), qui référence le document `Wedding` correspondant. Mongoose permet de résoudre ces références avec `.populate()` pour obtenir les détails du mariage associé dans une seule requête.

---

## Fonctionnement global

```
[Navigateur]
     │
     │  1. Inscription / Connexion
     ▼
[React Frontend :5173]
     │  Axios + token JWT dans localStorage
     │
     │  2. Requêtes API avec Authorization: Bearer <token>
     ▼
[Express Backend :3001]
     │
     ├── middleware/auth.js  →  Vérifie le token JWT
     │
     ├── /api/weddings       →  CRUD mariages
     ├── /api/guests         →  CRUD invités (filtrables par weddingId)
     └── /api/vendors        →  CRUD prestataires (filtrables par weddingId)
                                          │
                                          ▼
                                 [MongoDB Atlas]
                                 Collections : users, weddings,
                                               guests, vendors, budgets
```

1. L'utilisateur crée un compte ou se connecte — le backend renvoie un token JWT
2. Le token est stocké côté client et joint à chaque requête via l'intercepteur Axios
3. Le middleware backend valide le token avant d'accéder aux données
4. Les mariages, invités et prestataires sont créés et liés entre eux via leurs identifiants MongoDB
5. La page `WeddingList` affiche chaque mariage avec ses invités et prestataires chargés dynamiquement depuis l'API
