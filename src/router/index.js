// =============================================================================
// router/index.js — Le routeur : associe chaque adresse à une vue (un écran)
// -----------------------------------------------------------------------------
// Deux routes, une par écran :
//   #/          → BestiaryView   (la liste des monstres + le résumé des favoris)
//   #/invoquer  → InvocationView (le formulaire d'invocation)
// Les deux vues sont chargées à la demande : chacune est un fichier JavaScript
// séparé, téléchargé seulement à la première visite de sa route.
// =============================================================================

import { createRouter, createWebHashHistory } from "vue-router";

const router = createRouter({
  // Mode hash (#) : compatible avec un hébergement statique comme Vercel
  // Tout ce qui suit le « # » est géré par Vue, dans le navigateur : le serveur
  // ne reçoit jamais que la demande de index.html. Recharger la page sur
  // #/invoquer fonctionne donc toujours (pas d'erreur 404 côté serveur).
  history: createWebHashHistory(),
  routes: [
    {
      path: "/",
      // Le nom de la route sert à naviguer sans écrire l'adresse en dur,
      // par exemple router.push({ name: "bestiaire" }) dans le formulaire.
      name: "bestiaire",
      // Import dynamique : la vue est chargée seulement quand on visite la route
      component: () => import("../views/BestiaryView.vue"),
    },
    {
      path: "/invoquer",
      name: "invocation",
      // Même principe : ce fichier n'est téléchargé qu'à la première visite
      // de l'écran 2 (visible dans l'onglet « Réseau » du navigateur).
      component: () => import("../views/InvocationView.vue"),
    },
  ],
});

export default router;
