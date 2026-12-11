<!--
  InvocationView.vue — Écran 2 (route #/invoquer)
  Rôle : afficher le titre de l'écran et le formulaire. Toute la logique
  (saisie, validation, ajout au store) est dans InvocationForm.vue.
  Cette vue est chargée à la demande : son fichier n'est téléchargé
  qu'à la première visite de #/invoquer.
-->
<script setup>
import InvocationForm from "../components/InvocationForm.vue";
</script>

<template>
  <!-- Écran 2 : le titre et le formulaire -->
  <section id="invocation" class="mx-auto max-w-xl">
    <h1 class="poster-title mb-8 font-title text-4xl text-ocre">
      Invoquer une créature
    </h1>
    <InvocationForm />
  </section>
</template>
