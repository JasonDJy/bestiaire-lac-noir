<!--
  AppHeader.vue — L'en-tête, affiché sur les deux écrans (placé dans App.vue)
  Responsabilités :
    - afficher le titre de l'application (lien vers l'écran 1) ;
    - permettre de passer d'un écran à l'autre sans recharger la page ;
    - (bonus) afficher le nombre de favoris, lu dans le store.
-->
<script setup>
import { useRoute } from "vue-router";
import { useBestiaryStore } from "../stores/bestiary";

// La mémoire commune : on y lit le nombre de favoris (valeur déduite)
const store = useBestiaryStore();

// La route active, pour mettre en évidence le bon lien
const route = useRoute();

// Style du lien actif (fond ocre) ou inactif (bordure claire), comme dans le template
// routeName : le nom donné à la route dans router/index.js ("bestiaire" ou "invocation")
function linkClass(routeName) {
  return route.name === routeName
    ? "border-ocre bg-ocre text-encre"
    : "border-papier/70 hover:border-ocre hover:text-ocre";
}
</script>

<template>
  <header class="border-b-4 border-double border-papier/50 bg-abysse/70">
    <div
      class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5"
    >
      <!-- Le titre ramène à l'écran 1. RouterLink change d'écran sans recharger la page -->
      <RouterLink to="/" class="block">
        <span class="block font-display text-sm tracking-[0.4em] text-algue">
          UNE SÉANCE DE MINUIT
        </span>
        <span
          class="poster-title block font-title text-4xl text-ocre sm:text-5xl"
        >
          Le Bestiaire du Lac Noir
        </span>
      </RouterLink>

      <!-- Navigation entre les deux écrans, sans recharger la page -->
      <nav class="flex gap-3 font-display text-xl tracking-widest">
        <!-- :class ajoute le style « actif » ou « inactif » calculé par linkClass() -->
        <RouterLink
          to="/"
          class="border-2 px-4 py-1"
          :class="linkClass('bestiaire')"
        >
          Bestiaire
          <!-- Valeur déduite lue dans le store : aucun calcul ici -->
          <!-- (bonus) affiché seulement s'il y a au moins un favori -->
          <span v-if="store.favoritesCount > 0"
            >♥ {{ store.favoritesCount }}</span
          >
        </RouterLink>
        <RouterLink
          to="/invoquer"
          class="border-2 px-4 py-1"
          :class="linkClass('invocation')"
        >
          Invoquer
        </RouterLink>
      </nav>
    </div>
  </header>
</template>
