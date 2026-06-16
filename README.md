📝 Wedding Planner

Application web fullstack de planification de mariage développée dans le cadre d'un exercice scolaire.

Cette version inclut une fonctionnalité principale de gestion de tâches (To-Do List) associée aux mariages.

🚀 Fonctionnalité principale
📌 Gestion des tâches (To-Do List)

Chaque utilisateur peut :

Créer des tâches liées à un mariage
Voir toutes ses tâches
Modifier le statut d’une tâche
Mettre à jour une tâche
Supprimer une tâche
🔄 Statuts disponibles
todo
in-progress
done


🧱 Technologies utilisées
Backend
Technologie	Rôle
Node.js	Environnement d'exécution
Express.js	Framework API REST
MongoDB Atlas	Base de données cloud
Mongoose	ODM MongoDB
JWT	Authentification
bcryptjs	Hash des mots de passe
dotenv	Variables d’environnement
CORS	Sécurité cross-origin

Frontend
Technologie	Rôle
React 18	Interface utilisateur
Vite	Build tool rapide
React Router DOM	Navigation SPA
Axios	Requêtes API
Bootstrap 5	UI styling


⚙️ Installation

1. Cloner le projet
git clone <repo-url>
cd wedding_planner

2. Backend
npm install

Créer un fichier .env à la racine :

MONGO_URI=<mongodb_connection>
PORT=3001
JWT_SECRET=<secret_key>

3. Frontend
cd client
npm install

▶️ Lancer le projet

Backend
npm start

Serveur :

http://localhost:3001

Frontend
cd client
npm run dev

Frontend :

http://localhost:5173


📡 API Routes (Tasks)
Method	Route	Description
GET	/api/tasks	Liste des tâches
POST	/api/tasks	Créer une tâche
PUT	/api/tasks/:id	Modifier une tâche
DELETE	/api/tasks/:id	Supprimer une tâche

## 📸 Screenshot

Task page

![task pages](Screenshots/task_page.png)

Db tables in Db compass

![Db tables](Screenshots/db_tables.png)

Db task tables in Db compass

![Db task tables](Screenshots/db_task_table.png)

Delete request in Bruno

![Delete request](Screenshots/delete_request.png)

Put request in Bruno

![Put request](Screenshots/put_request.png)

Post request in Bruno

![Post request](Screenshots/post_request.png)

Creating and editing new task 

![New task](Screenshots/new_task.png)

![task editing](Screenshots/editing_task.png)

![task edited](Screenshots/task_edited.png)









