# ADR-02: Adoption de Prisma comme ORM

## TITLE
Choix de Prisma pour l’accès à la base de données PostgreSQL

## STATUS
Acceptée

## CONTEXT
Le projet nécessite un accès à une base relationnelle (PostgreSQL) avec typage statique, sécurité, et migration facile.  
Une solution ORM est préférée au SQL brut pour des raisons de maintenabilité et de cohérence avec TypeScript. Prisma offre une bonne intégration avec Next.js et génère des types TS automatiquement à partir du schéma.

## DECISION
Le projet utilise **Prisma** comme ORM. Le schéma est défini dans `prisma/schema.prisma`, compilé avec `prisma generate`, et géré via `prisma migrate`.

## CONSEQUENCE

- Typage automatique TypeScript pour les entités de la base.
- Requêtes plus lisibles, sécurisées, et robustes.
- Initialisation de l’ORM centralisée dans `lib/prisma.ts`.
- Gestion facilitée de la migration (`prisma migrate dev`) et des données de test (`prisma db seed`).

## COMPLIANCE

- Prisma est officiellement recommandé avec Next.js et supporte PostgreSQL nativement.
- Le code suit une séparation claire :
  - ORM dans `lib/prisma.ts`
  - Accès aux entités dans les services (`saleService`, `productService`, etc.)
- Prisma est compatible avec Docker via `DATABASE_URL` dans `.env`.

## NOTE
Un refactoring sera nécessaire si un jour on bascule vers une base NoSQL ou vers un schéma de microservices.

