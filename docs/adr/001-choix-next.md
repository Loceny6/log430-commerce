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

j'ai décidé d’utiliser **Next.js 15 (App Router)** comme framework principal. 

---

## CONSEQUENCE

- Le projet sera structuré autour de `app/`, `actions/`, `components/`, `lib/` dans `src/`.
- Les composants serveur et client seront distincts (`"use client"`) pour les clients et (`"use server"`) coté serveur.
- Déploiement possible sur Vercel, Railway, Docker.
- Toute la logique est centralisée dans un seul repo (mono-repo type).

---

## COMPLIANCE

- Respect des pratiques recommandées par la documentation officielle Next.js.
- Séparation des responsabilités maintenue : UI (`components/`), logique serveur (`actions/`), données (`lib/prisma.ts`).
- Utilisation de TypeScript dans l’ensemble du code.
- Mise en place de tests avec Jest.
- Préparation à l’internationalisation et à l’accessibilité.

---

## NOTE

Ce choix pourra être révisé si le besoin émerge de séparer complètement le frontend du backend (ex. architecture microservices).  
Next.js reste pertinent à moyen terme pour un projet modulaire, scalable et bien documenté.

