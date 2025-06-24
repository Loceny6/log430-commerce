# TITLE: Choix de Next.js comme framework principal

## STATUS
Acceptée  

---

## CONTEXT

Le projet consiste à développer une application web de gestion commerciale (produits, ventes, magasins, approvisionnement).  
Je souhaite utiliser une stack moderne, maintenable et efficace pour une application full-stack.  
Le framework choisi doit permettre :
- Le rendu côté serveur (SSR)
- La gestion de routes dynamiques
- Une bonne séparation logique frontend/backend
- L’intégration facile avec Prisma et PostgreSQL
- Une structure modulaire compatible avec CI/CD et déploiement Docker
- Qui pourrait être aussi facile à intégrer les API REST

---

## DECISION

Le système sera développé avec Next.js, qui offre à la fois :

- Le rendu côté serveur (SSR) pour les pages React

- Des routes API intégrées

- Une structure monolithique simple à déployer

---

## CONSEQUENCE

* Le projet est structuré selon une convention modulaire avec les dossiers suivants dans src/ :

    - ``app/ pour`` les pages et routes (Next.js App Router)

    - ``components/`` pour les composants UI réutilisables

    - ``actions/`` pour les fonctions serveur exposées ou appelées depuis les routes

    - ``lib/`` pour les fonctions partagées et l’accès aux données (prisma-client.ts)

* Les composants sont clairement séparés :

    - use client pour les composants interactifs côté client

    - use server pour les fonctions serveur ou les actions côté backend

* Le projet est déployable facilement sur des plateformes modernes comme Vercel, Railway, ou via Docker.

* L’ensemble du code est regroupé dans un mono-repo, simplifiant le développement, la maintenance et le CI/CD.

---

## COMPLIANCE

* La structure suit les recommandations officielles de Next.js 13+ (App Router).

* Le code applique une séparation des responsabilités claire :

    - UI dans ``components/`` et ``app/``, logique serveur dans ``actions/``, accès BD dans ``lib/``.

* Utilisation systématique de TypeScript pour le typage statique et la robustesse.

* Des tests unitaires sont mis en place avec Jest pour les services critiques.

---

## NOTE

Ce choix pourra être révisé si le besoin émerge de séparer complètement le frontend du backend (ex. architecture microservices).  
Next.js reste pertinent à moyen terme pour un projet modulaire, scalable et bien documenté.

