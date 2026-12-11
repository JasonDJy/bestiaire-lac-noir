# Le Bestiaire du Lac Noir

Défi « Framework côté client » — EAFC Charlemagne (UE 75 34 71 U32 D1).
Réalisé par Jason Delbovier.

## Liens

- **Application déployée** : https://bestiaire-lac-noir-sable.vercel.app
- **Dépôt GitHub** : https://github.com/JasonDJy/bestiaire-lac-noir

## Le projet

Une application Vue pour consulter les créatures du Bestiaire du Lac Noir,
choisir ses favoris et en invoquer de nouvelles.

- **Écran 1 — Bestiaire** (`#/`) : les monstres affichés en cartes, avec les boutons
  « favori » et « bannir », et le résumé des favoris (nombre, PV totaux,
  attaque totale, attaque moyenne).
- **Écran 2 — Invocation** (`#/invoquer`) : un formulaire validé pour ajouter
  un monstre au bestiaire.
- **Mémoire durable** : tout est conservé après un rechargement de la page.
- **Bonus** : le nombre de favoris est affiché dans la barre de navigation.

## Lancer le projet

```sh
npm install      # installer les dépendances
npm run dev      # lancer en développement (http://localhost:5173)
npm run build    # fabriquer la version de production (dossier dist/)
```

## Choix techniques

- **Vue 3** avec la Composition API (`<script setup>`), composants monofichiers, projet créé avec **Vite** et **npm**.
- **Tailwind CSS v4**, branché sur Vite : le CSS est généré au build, avec seulement les classes utilisées.
- **Vue Router** en mode hash, compatible avec un hébergement statique. Les deux vues sont chargées à la demande.
- **Pinia** : un seul store, `bestiary`, organisé en état (`creatures`), valeurs déduites (favoris, totaux, moyenne) et gestes (`toggleFavorite`, `remove`, `add`). L'information « est favori » vit sur chaque créature.
- **Mémoire durable faite à la main** avec `localStorage` (clé `bestiaire-v1`). Si la sauvegarde est vide ou périmée, l'application repart des six monstres de départ.
- **Mise en ligne automatique** sur Vercel à chaque envoi sur la branche `main`.

## Organisation du code

```
src/
├── main.js                     Point d'entrée : Pinia + routeur
├── App.vue                     Cadre commun : en-tête, zone des vues, pied de page
├── router/index.js             Les deux routes, chargées à la demande
├── stores/bestiary.js          La mémoire commune (état, valeurs déduites, gestes)
├── views/
│   ├── BestiaryView.vue        Écran 1 : assemble la liste et le résumé
│   └── InvocationView.vue      Écran 2 : titre et formulaire
├── components/
│   ├── AppHeader.vue           En-tête et navigation (+ nombre de favoris)
│   ├── CreaturesList.vue       Grille des créatures
│   ├── CreatureCard.vue        Carte d'une créature (favori, bannir)
│   ├── FavoritesAside.vue      Résumé des favoris
│   └── InvocationForm.vue      Formulaire : saisie, validation, ajout
└── assets/main.css             Tailwind, thème et décor du template
```
