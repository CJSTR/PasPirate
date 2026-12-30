# Plan de PasPirate

Mis à jour en fin de session. Dernière mise à jour : 30 décembre 2026.

## Le projet

paspirate.fr est un side project gratuit, en code fermé. Il aide les microentrepreneurs non spécialistes à
**réellement protéger** leur activité, pas seulement à connaître les risques. Un petit tarif est possible un jour,
mais rien n'est prévu pour l'instant.

**Cible :** des microentrepreneurs en France, présents sur les réseaux sociaux pour leur activité. La cible est
large volontairement : c'est le parcours concret qui fait la différence, pas une niche.

## Contenu : 11 « protections »

Le mot « défi » n'apparaît nulle part sur le site.

- [x] 1. Gmail : validation en deux étapes (`gmail-validation-deux-etapes.md`), rédigée et publiée
- [ ] 2. Gmail : récupération du compte et contrôle de sécurité (`gmail-recuperation.md`)
- [ ] 3. Gestionnaire de mots de passe, avec un mot de passe unique par compte (`gestionnaire-mots-de-passe.md`)
- [ ] 4. Instagram et Facebook : double authentification, dans l'Espace comptes de Meta (`meta-double-authentification.md`)
- [ ] 5. Instagram et Facebook : appareils connectés et alertes de connexion (`meta-appareils-alertes.md`)
- [ ] 6. Fiche Google : qui a accès (`fiche-google-acces.md`)
- [ ] 7. Téléphone : verrouillage et mises à jour (`telephone.md`)
- [ ] 8. Ordinateur : mises à jour et session protégée (`ordinateur.md`)
- [ ] 9. Sauvegardes (`sauvegardes.md`)
- [ ] 10. Les trois arnaques classiques des indépendants (`arnaques.md`)
- [ ] 11. Plan d'urgence en cas de piratage (`plan-urgence.md`)

## Page type d'une protection

Dans cet ordre :

1. un titre formulé comme une action ;
2. pourquoi c'est important, avec un scénario concret ;
3. la durée et la difficulté ;
4. ce qu'il faut avoir sous la main ;
5. des étapes courtes, sans capture d'écran ;
6. le lien vers l'aide officielle de la plateforme ;
7. « Comment vérifier que c'est bon » ;
8. le bouton « Protection activée ✓ » ;
9. la source et la date de vérification.

## Fiabilité

- Chaque étape s'appuie sur une source officielle (ANSSI, Cybermalveillance.gouv.fr), citée avec sa date de
  vérification.
- Pas de relecteur pour la phase de test auprès du réseau.
- Un relecteur expert avant toute diffusion plus large.

## Technique

- Site statique Astro, pensé d'abord pour le mobile.
- Protections rédigées en Markdown.
- Progression enregistrée dans le navigateur (« 7/11 protections activées »).
- Aucun compte, aucune donnée personnelle.
- Hébergement gratuit sur Cloudflare Pages, avec un dépôt privé.
- Mesure d'audience anonyme sans cookie (Cloudflare Web Analytics) : une visite de `/bravo/<protection>/` = une
  protection activée.
- Seule dépense : le domaine, environ 10 € par an.
- Pages obligatoires : mentions légales et confidentialité.

### Déjà en place

- Accueil avec la liste et la progression, page type d'une protection, écran « bravo ».
- Style « terminal en clair » choisi (les trois styles ont été comparés dans un artifact Claude).
- Logo « Le petit bateau » choisi : un bateau dont le drapeau pirate porte une coche à la place de la tête de mort
  (variante du « pavillon », retenu d'abord parmi six pistes). Il est dans l'en-tête (`src/components/Logo.astro`),
  l'icône d'onglet et l'icône de téléphone. Fichiers à réutiliser ailleurs : `public/logo.svg` et
  `public/logo-fond-fonce.svg`.
- La progression s'affiche sous forme de vague : une ondulation par protection. La vague ne sert qu'à cela (ni dans le
  logo, ni dans le pied de page).
- Déploiement sur Cloudflare Pages depuis `main`, version de Node fixée par `.node-version`.

## Avant le lancement

- [ ] Rédiger les 10 protections restantes
- [ ] Compléter `src/pages/mentions-legales.astro` (passages surlignés en jaune)
- [ ] Vérifier `src/pages/confidentialite.astro` selon la mesure d'audience réellement activée
- [ ] Activer Cloudflare Web Analytics (une seule des deux méthodes, voir `README.md`)
- [ ] Vérifier qu'aucune marque ou logo trop proche n'existe déjà (base de l'INPI)
- [ ] Brancher le domaine `paspirate.fr`
- [ ] Tester tout le parcours sur un vrai téléphone

## Lancement

- Quand les 11 protections sont prêtes. Pas de date fixe.
- Un message personnel à 15 à 20 microentrepreneurs du réseau, de métiers variés.
- Accès en libre-service.
- Une relance manuelle environ deux semaines plus tard.
- Pour finir, des appels de 15 minutes pour recueillir les retours et des témoignages.

## Critère de réussite

Une dizaine de personnes ont suivi les tutos et activé plusieurs protections, et on a recueilli quelques
témoignages.

## Plus tard (v2 et au-delà)

- Relance ou « défi » par e-mail automatisé
- Diagnostic personnalisé
- Relecteur expert
- Référencement naturel (une page par protection)
- LinkedIn et d'autres plateformes
- Peut-être un petit tarif

Ces idées ne font **pas** partie de la v1 : ne pas les construire sans qu'on le demande.
