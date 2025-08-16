# Backend Actualités

Ce projet est un backend développé avec Node.js et Express pour gérer une application de type réseau social, permettant aux utilisateurs de publier des actualités, de commenter et d'interagir avec les publications.

## Structure du Projet

Le projet est organisé comme suit :

```
backend_Actu/
├─ src/
│  ├─ app.js
│  ├─ routes/
│  │  ├─ posts.js
│  │  ├─ likes.js
│  │  ├─ comments.js
│  │  ├─ imagekit.js
│  │  └─ maintenance.js
│  ├─ lib/
│  │  ├─ supabase.js
│  │  └─ imagekit.js
│  ├─ utils/
│  │  └─ validators.js
│  └─ middleware/
│     └─ auth.js   (optionnel pour plus tard)
├─ package.json
├─ .env.example
└─ README.md
```

## Fonctionnalités

- **Publications** : Les utilisateurs peuvent créer, lire, mettre à jour et supprimer des publications. Chaque publication contient un nom d'utilisateur, un avatar, un contenu, une image (optionnelle), une date d'envoi et une date d'expiration de deux semaines.
- **Commentaires** : Les utilisateurs peuvent ajouter des commentaires aux publications. Chaque commentaire est associé à un utilisateur et contient des informations similaires à celles des publications.

- **Gestion des utilisateurs** : Les utilisateurs peuvent s'inscrire, se connecter et gérer leur profil.

- **Stockage des données** : Les données des publications et des commentaires sont stockées dans Supabase, tandis que les images sont téléchargées sur ImageKit.

- **Fonctionnalité de rafraîchissement** : Les publications sont chargées de manière aléatoire par lot de 10, et un nouveau lot est chargé lors du rafraîchissement de l'interface.

## Installation

1. Clonez le dépôt :

   ```
   git clone <URL_DU_DEPOT>
   cd backend-actualites
   ```

2. Installez les dépendances :

   ```
   npm install
   ```

3. Configurez les variables d'environnement dans le fichier `.env`.

4. Démarrez le serveur :
   ```
   npm start
   ```

## Technologies Utilisées

- Node.js
- Express
- Supabase
- ImageKit
- JWT pour l'authentification
- Middleware pour la gestion des erreurs (A venir)
