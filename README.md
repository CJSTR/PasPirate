# paspirate.fr

Site statique (Astro) qui aide les microentrepreneurs à protéger leur activité, une protection à la fois.
Aucun compte, aucune donnée collectée : la progression est enregistrée dans le navigateur du visiteur.

## Style

« Terminal en clair » : base claire et lisible, avec des touches de terminal (police à chasse fixe pour les
étiquettes, numéros et compteur). La progression est une vague : une ondulation se remplit par protection activée.
Polices Inter et JetBrains Mono hébergées sur le site (paquets `@fontsource`) : aucune requête vers Google Fonts.
Les animations (curseur, bouton) s'arrêtent si le visiteur a demandé à réduire les animations.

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

## Mettre en ligne (Cloudflare Pages, gratuit)

1. Sur GitHub, l'application **Cloudflare Workers and Pages** doit avoir accès au dépôt (privé)
   (Settings → Applications → Configure).
2. Cloudflare → Workers & Pages → Create → onglet **Pages** → Import an existing Git repository → ce dépôt.
3. Branche de production : `main`. Préréglage du framework : **Astro** (commande `npm run build`, dossier `dist`).
   La version de Node est fixée par `.node-version` (Astro 7 exige Node 22.23.4 ou plus).
4. Dans le projet → Custom domains → ajoutez `paspirate.fr`.

Chaque push sur `main` reconstruit et met en ligne le site. Les autres branches obtiennent une adresse d'aperçu
(`<branche>.paspirate.pages.dev`) sans toucher au site en ligne. L'historique et les journaux de build sont dans
l'onglet Deployments du projet.

## Mesure d'audience anonyme

La protection activée renvoie vers `/bravo/<protection>/`. Chaque visite de cette page correspond donc à une
protection activée. Dans les statistiques, regardez les pages `/bravo/…`.

Activer Cloudflare Web Analytics (sans cookie), au choix :
- le plus simple : dans le projet Pages → Metrics → activer Web Analytics (le script est ajouté automatiquement) ;
- ou créez un site dans Web Analytics et définissez la variable d'environnement `PUBLIC_CF_BEACON_TOKEN`
  dans les réglages du projet Pages : le script est alors inclus par le site au moment du build.

Ne faites pas les deux à la fois.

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
