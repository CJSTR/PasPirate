# paspirate.fr

Site statique (Astro) qui aide les microentrepreneurs à protéger leur activité, une protection à la fois.
Aucun compte, aucune donnée collectée : la progression est enregistrée dans le navigateur du visiteur.

## Style

« Terminal en clair » : base claire et lisible, avec des touches de terminal (police à chasse fixe pour les
étiquettes, numéros, compteur et barre de progression). Polices Inter et JetBrains Mono hébergées sur le site
(paquets `@fontsource`) : aucune requête vers Google Fonts. Les animations (curseur, bouton) s'arrêtent si le
visiteur a demandé à réduire les animations.

## Démarrer

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # génère dist/
npm run preview   # sert dist/ en local
```

## Écrire une protection

Chaque protection est un fichier Markdown dans `src/content/protections/`.
Le nom du fichier donne l'adresse de la page (`sauvegardes.md` → `/protections/sauvegardes/`) et `order` donne
sa place dans le parcours.

1. Ouvrez le fichier en brouillon (`draft: true`) et copiez le frontmatter de `gmail-validation-deux-etapes.md`.
2. Remplissez chaque champ :
   - `title` : formulé comme une action (« Bloquez votre Gmail… »)
   - `short` : nom court pour la liste
   - `duration`, `difficulty` (`facile` ou `moyen`)
   - `why` : 2-3 phrases, avec un scénario concret
   - `needs` : ce qu'il faut avoir sous la main
   - `verify` : un critère simple et observable pour savoir que c'est fait
   - `officialHelp` : lien(s) vers l'aide officielle de la plateforme
   - `source` : la recommandation officielle (Cybermalveillance.gouv.fr, ANSSI…)
   - `verifiedAt` : date de dernière vérification des étapes
3. Écrivez les étapes dans le corps du fichier, en liste numérotée, sans capture d'écran.
4. Passez `draft: false`.

Le build échoue si une protection publiée a un champ manquant : impossible de mettre en ligne une page incomplète.

**Entretien :** les menus de Google et Meta changent souvent. Relisez les pages dont `verifiedAt` date de plus de
3 mois et mettez la date à jour.

## Mettre en ligne (Cloudflare Workers, gratuit)

1. Poussez le projet sur un dépôt GitHub **privé**.
2. Cloudflare → Workers & Pages → créer une application → importer le dépôt.
3. Commande de build : `npm run build` ; commande de déploiement : `npx wrangler deploy`.
   `wrangler.jsonc` indique à Wrangler de publier le dossier `dist/` (site statique, aucun Worker).
4. Dans le projet → Domaines personnalisés → ajoutez `paspirate.fr`.

Chaque push sur `main` (branche de production) reconstruit et met en ligne le site. Les autres branches sont
construites aussi, sans toucher au site en ligne : pratique pour vérifier qu'un changement passe le build.
L'historique et les journaux de build sont dans l'onglet Déploiements du projet.

## Mesure d'audience anonyme

La protection activée renvoie vers `/bravo/<protection>/`. Chaque visite de cette page correspond donc à une
protection activée. Dans les statistiques, regardez les pages `/bravo/…`.

Activer Cloudflare Web Analytics (sans cookie) :
1. Cloudflare → Web Analytics → ajoutez un site et copiez son jeton (token).
2. Dans le projet → Settings → Build → variables **de build**, ajoutez `PUBLIC_CF_BEACON_TOKEN` avec ce jeton.
   C'est une variable lue au moment du build (pas à l'exécution) : le script est alors inclus dans chaque page.
3. Relancez un déploiement (un push sur `main` suffit).

L'injection automatique du script proposée par Cloudflare Pages ne s'applique pas à ce projet, qui est un Worker.

## Avant le lancement

- [ ] Compléter `src/pages/mentions-legales.astro` (passages surlignés en jaune)
- [ ] Vérifier `src/pages/confidentialite.astro` selon la mesure d'audience réellement activée
- [ ] Rédiger les 10 protections en brouillon
- [ ] Tester tout le parcours sur un vrai téléphone

## Structure

```
src/
  content.config.ts         schéma d'une protection (champs obligatoires)
  content/protections/      une protection = un fichier .md
  pages/index.astro         accueil + liste + progression
  pages/protections/[slug]  page type d'une protection
  pages/bravo/[slug]        écran de félicitations + compteur anonyme
  scripts/progress.ts       progression (localStorage, rien ne sort de l'appareil)
  layouts/Base.astro        en-tête, pied de page, mesure d'audience
  styles/global.css
```
