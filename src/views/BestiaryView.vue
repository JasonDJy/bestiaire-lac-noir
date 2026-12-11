<!--
  BestiaryView.vue — Écran 1 (route #/)
  Rôle : assembler l'écran, rien de plus. La vue ne lit pas le store et ne
  transmet aucune donnée : chacun de ses deux composants va lui-même chercher
  ce dont il a besoin dans la mémoire commune (le store Pinia).
  Cette vue est chargée à la demande (voir router/index.js).
-->
<script setup>
import CreaturesList from "../components/CreaturesList.vue";
import FavoritesAside from "../components/FavoritesAside.vue";
</script>

<template>
  <!-- Écran 1 : la vue assemble ses deux zones -->
  <!-- Grille : la liste occupe 2 colonnes sur 3, le résumé la 3e (sur grand écran) -->
  <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
    <!-- Zone 1 : les cartes des monstres -->
    <CreaturesList />
    <!-- Zone 2 : le résumé des favoris (liste, totaux, moyenne) -->
    <FavoritesAside />
  </section>
</template>
