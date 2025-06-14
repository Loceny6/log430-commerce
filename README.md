# Système de gestion de produit multi-stores

Ce projet est un système de gestion multi magasin développé avec :
* Next.JS : Framework de développement d'application web full-stack
* Prisma : ORM
* TypeScript comme langage de programmation
*  PostgreSQL comme base de données

Le projet expose également des endpoints API REST via un serveur **Express.js** séparé du frontend Next.js (backend).

---

## Structure du projet

```text
log430-commerce/
├── .github/                    # Workflows GitHub Actions (CI/CD)
│   └── workflows/
├──backend/
│    ├── controllers/           # Définition de la logique metier
│    ├── middlewares/           # Définition des middlewares comme les autorisations
│    ├── routes/                # Définition des routes REST
│    ├── services/              # Les services metiers (product.service, store.service, etc.)
│    ├── types/                 # Définition de certains types
│    ├── utils/                 # Définition des fonctions utilitaires
│    ├── server.ts              # Entrée principale du serveur Express
│    └── Dockerfile             # Image du backend API
├── docs/                       # Tests unitaires Jest
│   ├── adr/                    # Fonctions utilitaires
│   ├── architecture_4plus1/    # Diagramme UML (4+1)
│   └── swagger/                # Pour la documentation swagger
├── prisma/                     # Schéma et migrations Prisma
├── public/                     # Pour tout ce qui est static (image, logo, etc.)
├── src/                        # Code source principal
│   ├── actions/                # Menus CLI (interface utilisateur)
│   ├── app/                    # les pages routes APP (Next.js)
│   ├── components/             # les composants réutilisables
│   └── lib/                    # Fichiers utilitaires (Prisma, et Swagger config)
├── tests/                      # Tests unitaires avec Jest
│   ├── collections/            # les collections de requêtes (Postman)
│   ├── api/                    # les tests des endpoints api
│   ├── frontend/               # les tests des logiques webservice de l'application
│   └── __mocks__/              # les mocks
├── .env                        # Variables d’environnement
├── docker-compose.yml          # Configuration Docker multi-services
├── Dockerfile                  # Image Docker pour l'application
├── docker-entrypoint.sh        # Script de démarrage (Docker)
├── package.json                # Dépendances et scripts du projet
├── tsconfig.json               # Configuration TypeScript
├── jest.config.ts              # Configuration Jest pour les tests
├── postcss.config.mjs          # Configuration pour la transformation CSS (Tailwindcss)
└── README.md                   # Documentation du projet

```

---

## Modèles de données (Prisma)

L'application repose sur les modèles suivants définis avec Prisma :

| Modèle                 | Description                                                                                          |
|------------------------|------------------------------------------------------------------------------------------------------|
| `HeadOffice`           | Maison mère associé à des magasin et des utilisateurs (employée, gestionnaire).                      |
| `Store`                | Magasin physique associé à des produits, ventes et utilisateurs.                                     |
| `StoreType`            | Enumération : `REGULAR`, `LOGISTICS`.                                                                |                         |
| `User`                 | Représente un utilisateur (employé, responsable, admin maison mère).                                 |
| `UserRole`             | Enumération : `EMPLOYEE`, `MANAGER`.                                                                 |
| `Product`              | Représente un article avec nom, description, prix et catégorie.                                      |
| `Stock`                | Quantité d’un produit dans un magasin.                                                               |
| `Sale`                 | Vente associée à un magasin et un employé, contenant des produits vendus.                            |
| `SaleItem`             | Articles vendus, associés à une vente et un produit.                                                 |
| `Payment`              | Associé à une `Sale`. Contient le montant payé, la devise et la méthode de paiement.                 |
| `PaymentMethod`        | Enumération : `CASH`, `CARD`.                                                                        |
| `Return`               | Retour de vente, associé à une `Sale`, avec une raison et une date.                                  |
| `ReturnedItem`         | Table de jonction entre `Return` et `SaleItem`, indiquant les articles retournés et leurs quantités. |
| `ReplenishmentRequest` | Demande de réapprovisionnement envoyée au centre logistique.                                         |

---

## Pour démarrer le projet
1. Cloner le dépôt Git du projet

````bash
git clone https://github.com/Loceny6/log430-commerce.git
````
2. Se placer à la racine du projet
```bash
cd log430-commerce
```
3. Installer les dépendances
````bash
npm install
````
4. Créer un fichier `.env` en vous basant sur le fichier `.env.example`
````text
DB_NAME="db_name"
DB_USER="db_username"
DB_PASSWORD="db_password"
DATABASE_URL="postgresql://db_username:db_password@localhost:5432/db_name?schema=public"
````
5. Générer le client prisma
```bash
npm run generate
``` 

---

## Fonctionnalités (use cases) disponibles via l'interface web

1. Se connecter à un compte
2. Générer un rapport consolidé des ventes
3. Consulter le stock central et déclencher un réapprovisionnement
4. Visualiser les performances de magasins dans un tableau de bord
5. Mettre à jour les produits depuis la maison mère
6. Approvisionnement un magasin depuis la maison mère


---
## Lancement de l'application (frontend et backend)
Il existe deux façons de lancer l'application 

### 1. Lancement avec Docker Compose (récommandé)

Démarrer les services :

```bash
docker compose up --build -d
```
Arrêter les services et supprimer les containers

```bash
docker compose down
```
---
### 2. Lancement en développement
* créer une base de données postgres avec docker
````bash
docker run --name my_db -e POSTGRES_USER=db_username -e POSTGRES_PASSWORD=db_password -e POSTGRES_DB=db_name -p 5432:5432 -d postgres
````
* Appliquer le schéma Prisma à la base de données

```bash
npm run push

```
* (Optionnel) Peupler la base de données avec les utilisateurs, produits, magasins, ect. fictifs

```bash
npm run seed
```
* Lancer le frontend
```bash
npm run dev
```
* Lancer le backend
```bash
npm run server
```
> Pour tous les types de lancement, le frontend sera accessible via l'adresse : http://localhost:3000 ou http://ip_machine:3000 et le backend http://localhost:5000

## Description des endpoints

Les endpoints sont décrit dans des fichiers ``.yaml`` dans le dossier [swagger](docs/swagger)

Chaque fichier correspond à un endpoint spécifique et un fichier pour les composants communs comme la pagination

---
## Tests
Il existe deux types de texts : Les unitaires réalisés avec **[Jest](https://jestjs.io/)** et les tests d'API réalisés avec **Postman** et **Swagger**
### Tests unitaires
Les tests sont implémentés à l’aide de Jest pour valider les services et la logique métier.
Lancer le test
```bash
npm test
```
### Tests API
Les tests API, indépendamment des tests unitaires, peuvent se faire via Postman ou Swagger


---
## Analyse de code avec ESLint

ESLint est inclus dans le projet via next lint.

Pour lancer une analyse :

```bash
npm run lint
```

---

## Intégration et déploiement continu (CI/CD)

Un fichier de configuration du pipeline (`ci_cd.yml`) se trouve dans `.github/workflows/`.
Le workflow est déclenché à chaque `push` ou `pull request` sur la branche `main`.

Le pipeline effectue les étapes suivantes :

* Lint du code
* Tests unitaires
* Build de l'image Docker
* Publication automatique sur Docker Hub

Assurez-vous d'avoir configuré vos identifiants Docker Hub dans GitHub secrets:

* `DOCKER_USERNAME`
* `DOCKER_PASSWORD`


#### image des résultats d'exécution du pipeline
  ![alt text](/public/workflow_success_image.png)

