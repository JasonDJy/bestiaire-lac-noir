<script setup>
import AppHeader from "./components/AppHeader.vue";
</script>

<template>
  <!-- L'en-tête reste en dehors des vues : il est visible sur les deux écrans -->
  <AppHeader />

  <!-- Zone où le routeur affiche la vue de la route active -->
  <main class="mx-auto max-w-6xl px-4 py-10">
    <RouterView />
  </main>

  <footer
    class="mt-20 border-t-4 border-double border-papier/50 bg-abysse/70 py-8 text-center"
  >
    <p class="font-title text-3xl text-ocre">— Fin ? —</p>
    <p class="mt-2 font-display text-lg tracking-widest text-papier/60">
      EAFC Charlemagne · Défi Framework côté client
    </p>
  </footer>
</template>
