<!--
  App.vue — Composant racine
  Il sert de cadre commun aux deux écrans : l'en-tête et le pied de page
  restent affichés en permanence ; seul le contenu de <RouterView /> change
  selon l'adresse. App.vue ne lit pas le store : il ne fait que la mise en page.
-->
<script setup>
// Avec <script setup>, un composant importé est directement utilisable
// dans le template, sans autre déclaration.
import AppHeader from "./components/AppHeader.vue";
</script>

<template>
  <!-- L'en-tête reste en dehors des vues : il est visible sur les deux écrans -->
  <AppHeader />

  <!-- Zone où le routeur affiche la vue de la route active -->
  <main class="mx-auto max-w-6xl px-4 py-10">
    <!-- BestiaryView sur #/, InvocationView sur #/invoquer (voir router/index.js) -->
    <RouterView />
  </main>

  <!-- Pied de page fixe, repris du template -->
  <footer
    class="mt-20 border-t-4 border-double border-papier/50 bg-abysse/70 py-8 text-center"
  >
    <p class="font-title text-3xl text-ocre">— Fin ? —</p>
    <p class="mt-2 font-display text-lg tracking-widest text-papier/60">
      EAFC Charlemagne · Défi Framework côté client
    </p>
  </footer>
</template>
