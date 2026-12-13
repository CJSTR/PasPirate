# Plan de PasPirate

Mis à jour en fin de session. Dernière mise à jour : 13 décembre 2026.

## Fait

- Site Astro en place : accueil avec progression, page type d'une protection, écran « bravo ».
- Style « terminal en clair » choisi (maquette des trois styles comparés dans un artifact Claude).
- Déploiement sur Cloudflare Pages depuis `main`, Node fixé par `.node-version`.
- Protection n° 1 rédigée et publiée : Gmail, validation en deux étapes.

## Protections à rédiger (en brouillon)

- [ ] 2. Gmail : récupération et contrôle de sécurité (`gmail-recuperation.md`)
- [ ] 3. Gestionnaire de mots de passe (`gestionnaire-mots-de-passe.md`)
- [ ] 4. Instagram et Facebook : double authentification (`meta-double-authentification.md`)
- [ ] 5. Instagram et Facebook : appareils et alertes (`meta-appareils-alertes.md`)
- [ ] 6. Fiche Google : qui a accès (`fiche-google-acces.md`)
- [ ] 7. Téléphone : verrouillage et mises à jour (`telephone.md`)
- [ ] 8. Ordinateur : mises à jour et session protégée (`ordinateur.md`)
- [ ] 9. Sauvegardes (`sauvegardes.md`)
- [ ] 10. Les 3 arnaques classiques (`arnaques.md`)
- [ ] 11. Plan d'urgence (`plan-urgence.md`)

## Avant le lancement

- [ ] Compléter `src/pages/mentions-legales.astro` (passages surlignés en jaune)
- [ ] Vérifier `src/pages/confidentialite.astro` selon la mesure d'audience réellement activée
- [ ] Activer Cloudflare Web Analytics (une seule des deux méthodes, voir `README.md`)
- [ ] Tester tout le parcours sur un vrai téléphone

## Décisions prises

- Aucun compte, aucune donnée collectée : la progression reste dans le navigateur (localStorage).
- Mesure d'audience anonyme : une visite de `/bravo/<protection>/` = une protection activée.
- Pas de captures d'écran dans les étapes (les interfaces changent trop souvent) ; on renvoie vers l'aide officielle.

## Idées et questions ouvertes

<!-- À compléter : ce qui avait été prévu dans les conversations précédentes et n'a pas été enregistré. -->
