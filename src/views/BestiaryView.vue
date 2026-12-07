<script setup>
import CreaturesList from "../components/CreaturesList.vue";
import FavoritesAside from "../components/FavoritesAside.vue";
</script>

<template>
  <!-- Écran 1 : la vue assemble ses deux zones -->
  <section id="bestiaire" class="grid gap-10 lg:grid-cols-3">
    <CreaturesList />
    <FavoritesAside />
  </section>
</template>
