# Express API - Gestion des biens immobiliers

Ce dossier contient l'API Express pour la gestion des biens immobiliers ("items").

## Fonctionnalités principales
- CRUD complet sur les biens immobiliers
- Récupération de tous les biens
- Récupération d'un bien par ID
- Création, modification et suppression d'un bien
- Upload et hébergement de photos (Multer + dossier `/uploads`)

## Endpoints disponibles

| Méthode | Endpoint        | Description                        |
|---------|----------------|------------------------------------|
| GET     | /items         | Liste tous les biens                |
| GET     | /items/:id     | Détail d'un bien par son id         |
| POST    | /items         | Ajoute un bien                      |
| PUT     | /items/:id     | Modifie un bien existant            |
| DELETE  | /items/:id     | Supprime un bien                    |
| POST    | /upload        | Upload jusqu'à 5 images (champ `images`) |

## Exemple de payload (POST/PUT)
```json
{
  "title": "Appartement T3 centre ville",
  "price": 1200,
  "surface": 68,
  "city_id": 1,
  "owner_id": 2,
  "tenant_id": null
}
```

## Configuration
- Créez un fichier `.env` dans `express/` contenant les variables suivantes :
  ```
  DB_HOST=localhost
  DB_PORT=3306
  DB_NAME=cfp
  DB_USER=root
  DB_PASSWORD=secret
  PORT=3000
  ```
- Le dossier `uploads/` est créé automatiquement (racine du projet Express) et exposé publiquement via `GET /uploads/<filename>`.

## Upload d'images
- L'endpoint `POST /upload` (multipart/form-data) accepte jusqu'à 5 fichiers via le champ `images`.
- Chaque fichier est persisté sur disque avec un nom unique (`timestamp-nanoid.ext`) puis renvoyé au client sous la forme :
  ```json
  {
    "files": [
      {
        "filename": "1764140351549-oxOksY.jpg",
        "originalName": "facade.jpg",
        "url": "http://localhost:3000/uploads/1764140351549-oxOksY.jpg"
      }
    ]
  }
  ```
- Le frontend réutilise ces URLs pour alimenter les cartes, les pages de détails et pré-remplir les formulaires d'édition.

## Démarrage

```bash
cd express
npm install
npm start
```

## Exemples d'INSERT pour démarrer la base
Adaptez les colonnes à votre schéma si nécessaire.

```sql
INSERT INTO cities (id, name) VALUES
  (1, 'Paris'),
  (2, 'Lyon'),
  (3, 'Marseille');

INSERT INTO owners (id, name) VALUES
  (1, 'Jean Dupont'),
  (2, 'Marie Durand'),
  (3, 'Pierre Martin');

INSERT INTO tenants (id, name) VALUES
  (1, 'Client A'),
  (2, 'Client B');

INSERT INTO items (title, price, surface, city_id, owner_id, tenant_id, images) VALUES
  (
    'Appartement T3 lumineux',
    1200,
    68,
    1,
    1,
    NULL,
    '[
      {"url":"http://localhost:3000/uploads/1764140351549-oxOksY.jpg","filename":"1764140351549-oxOksY.jpg","originalName":"910ViNC9GHL.jpg"},
      {"url":"http://localhost:3000/uploads/1764140351560-dK_MHs.png","filename":"1764140351560-dK_MHs.png","originalName":"GAZ.png"}
    ]'
  );
```

### Dépendances utilisées

```json
{
  "dependencies": {
    "cors": "^2.8.5",
    "dotenv": "^17.2.3",
    "express": "^4.21.2",
    "helmet": "^8.1.0",
    "morgan": "^1.10.1",
    "mysql2": "^3.15.3",
    "nanoid": "^5.1.6",
    "zod": "^3.25.76",
    "zod-express-middleware": "^1.4.0"
  },
  "devDependencies": {
    "@types/express": "^5.0.5",
    "@types/node": "^24.10.1",
    "nodemon": "^3.1.11",
    "ts-node": "^10.9.2",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.9.3"
  }
}
```

L'API sera disponible par défaut sur `http://localhost:3000` (ou selon la configuration).

## Structure
- `routes/items.route.js` : définition des routes
- `services/items.service.js` : logique métier
- `database/connection.js` : connexion à la base de données

## Notes
- L'API renvoie des erreurs HTTP standard en cas d'échec.
- Le champ `tenant_id` est nullable.

## Ce qui pourrait être fait avec plus de temps
Spécification plus détaillée des biens immobiliers
    Ajouter des champs : catégorie (appartement, maison, bureau…), type (neuf/ancien), description longue, localisation GPS (latitude/longitude), photos multiples, équipements (ascenseur, parking, etc.).
    Permettre la recherche et le filtrage avancé sur ces critères.
CRUD pour les personnes
    Créer une entité "Personne" avec gestion complète (ajout, modification, suppression, consultation).
    Attribuer des rôles ou statuts (propriétaire, locataire, gestionnaire…).
Table roles personnes pour différencier locataires et propriétaires
    Ajouter une table "role_personne" ou un champ "type" dans "Personne" pour distinguer propriétaire, locataire, etc.
    Relations claires : un bien peut avoir plusieurs propriétaires ou locataires dans le futur.
Système de compte pour les propriétaires
    Authentification (inscription, connexion, mot de passe oublié).
    Tableau de bord pour gérer ses biens, voir ses revenus, ajouter ou modifier ses annonces.
    Notifications (nouvelle demande de location, messages…).
Système de panier et de paiement pour les locataires
    Panier pour sélectionner plusieurs biens à réserver ou louer.
    Intégration d’un module de paiement sécurisé (Stripe, PayPal…).
    Gestion des contrats, reçus, historique des locations.
