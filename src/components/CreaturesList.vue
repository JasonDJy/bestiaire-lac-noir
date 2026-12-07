<script setup>
import { useBestiaryStore } from "../stores/bestiary";
import CreatureCard from "./CreatureCard.vue";

// On garde le store entier, sans le déstructurer, pour rester relié
// aux données qui changent (voir le commit 9).
const store = useBestiaryStore();
</script>

<template>
  <div class="lg:col-span-2">
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ store.creatures.length }} créatures à l'affiche
      </p>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <!-- :key = l'id unique : Vue sait ainsi quelle carte correspond à quel monstre -->
      <CreatureCard
        v-for="creature in store.creatures"
        :key="creature.id"
        :creature="creature"
      />
    </div>
  </div>
</template>
