# PasPirate : consignes pour Claude

Ce fichier est lu au début de chaque session. Il sert de mémoire au projet : ce qui doit être su d'une session à
l'autre s'écrit ici ou dans `PLAN.md`, jamais seulement dans la conversation.

## Le projet

Site statique Astro (paspirate.fr) qui aide les microentrepreneurs à protéger leur activité, une protection à la
fois. Aucun compte, aucune donnée collectée. Tout est expliqué dans `README.md` (démarrer, écrire une protection,
mise en ligne, mesure d'audience, structure) : lisez-le avant de modifier quoi que ce soit.

## Avant de commencer

1. Lisez `PLAN.md` : ce qui est fait, ce qui reste, les décisions déjà prises.
2. Ne remettez pas en cause une décision notée dans `PLAN.md` sans le signaler à la personne qui porte le projet.
3. Restez dans le périmètre de la v1 décrit dans `PLAN.md` : la section « Plus tard » n'est pas à construire.

## Règles

- Tout le contenu et les messages de commit sont en **français**.
- Public non technique : phrases courtes, vocabulaire courant, titres formulés comme des actions.
- On parle de « protections », jamais de « défis ».
- Les étapes d'une protection s'appuient sur l'aide officielle de la plateforme et sur une recommandation officielle
  (Cybermalveillance.gouv.fr, ANSSI…). Ne jamais inventer un menu ou un intitulé : vérifier, sinon le signaler.
- Rien qui collecte des données ou appelle un service tiers (polices hébergées sur le site, pas de Google Fonts).
- Après un changement : `npm run build` doit passer (le schéma refuse une protection publiée incomplète).
- La branche `main` est mise en ligne automatiquement par Cloudflare Pages : on n'y pousse pas directement.

## En fin de session

Mettre à jour `PLAN.md` (fait, reste à faire, décisions), faire un commit et pousser.
