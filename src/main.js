// =============================================================================
// main.js — Point d'entrée de l'application
// -----------------------------------------------------------------------------
// C'est le premier fichier exécuté (index.html le charge). Il :
//   1. charge les styles globaux (Tailwind + décor du template) ;
//   2. crée l'application Vue à partir du composant racine App.vue ;
//   3. branche les deux outils partagés : Pinia (la mémoire) et le routeur ;
//   4. affiche l'application dans la balise <div id="app"> de index.html.
// =============================================================================

// Styles globaux : Tailwind, le thème (couleurs, polices) et le décor du template
import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";

// Création de l'application à partir du composant racine
const app = createApp(App);

// Pinia est installé au démarrage, jamais dans une vue chargée à la demande :
// toutes les vues partagent ainsi la même mémoire.
app.use(createPinia());

// Le routeur associe chaque adresse (#/ et #/invoquer) à une vue
app.use(router);

// Affichage de l'application dans <div id="app"> (voir index.html)
app.mount("#app");
