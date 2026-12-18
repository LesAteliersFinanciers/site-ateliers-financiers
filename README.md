# Site des Ateliers Financiers

Site de l'association Les Ateliers Financiers, éducation financière gratuite et indépendante à La Réunion.

Site statique : Netlify publie le dépôt tel quel, sans étape de build (`netlify.toml`).

## Contenu

- `index.html` : accueil de l'association (animations GSAP, ScrollTrigger et Lenis dans `js/`).
- `outils.html` : 13 outils budget et entreprise.
- Simulateurs de crédit, chacun sur sa propre URL :
  `/simulateurs/`, `/simulation-credit-immobilier/`, `/calcul-capacite-emprunt/`,
  `/simulation-rachat-credit/`, `/simulation-credit-professionnel/`, `/calcul-taux-endettement/`.
- `/docs/hypotheses-de-calcul/`, `/confidentialite/`, `/merci/`, `404.html`.

## Simulateurs

- `js/finance.js` : moteur de calcul (fonctions pures, sans dépendance).
- `js/ui.js` : composants partagés (champs, graphiques SVG, lien de partage, formulaire).
- `js/sim-*.js` : un script par simulateur.
- `css/base.css` et `css/sim.css` : styles communs ; `fonts/` : polices auto-hébergées.

Les pages des simulateurs sont générées à partir de `tools/pages/*.js` (textes, FAQ, données structurées)
et `tools/layout.js` (navigation, pied de page, composants). Après une modification :

```
npm run build   # régénère les pages HTML (à versionner)
npm test        # tests du moteur de calcul
```

Les fichiers générés sont versionnés : Netlify n'a rien à construire.

## Formulaires

Netlify Forms : `contact` (accueil) et `accompagnement` (simulateurs). Activer les notifications par e-mail dans Netlify.

## Reste à compléter

- E-mail de contact, mentions légales, n° RNA et siège (pied de page et page Confidentialité)
- Durée de conservation des messages (page Confidentialité)
- Lien de la plateforme de dons (`DON_URL` dans `index.html`)
- Nom de domaine propre et Google Search Console
