<!--
  CreaturesList.vue — La grille des monstres (écran 1)
  Responsabilité : parcourir la liste des créatures du store et confier
  chacune à une carte (CreatureCard). Elle ne reçoit rien de son parent :
  elle lit directement la mémoire commune.
-->
<script setup>
import { useBestiaryStore } from "../stores/bestiary";
import CreatureCard from "./CreatureCard.vue";

// On garde le store entier, sans le déstructurer, pour rester relié
// aux données qui changent (voir le commit 9).
// Exemple : `const { creatures } = store` donnerait une « photo » figée ;
// après un bannissement (qui remplace la liste), l'écran ne bougerait plus.
const store = useBestiaryStore();
</script>

<template>
  <div class="lg:col-span-2">
    <!-- En-tête de la liste : titre + nombre de créatures (mis à jour tout seul) -->
    <div class="mb-8 flex items-end justify-between">
      <h1 class="poster-title font-title text-4xl text-ocre">Bestiaire</h1>
      <p class="font-display text-xl tracking-widest text-algue">
        {{ store.creatures.length }} créatures à l'affiche
      </p>
    </div>

    <div class="grid gap-8 sm:grid-cols-2">
      <!-- :key = l'id unique : Vue sait ainsi quelle carte correspond à quel monstre -->
      <!-- v-for : une carte par créature du store -->
      <!-- :creature : la SEULE donnée transmise à la carte, le monstre lui-même -->
      <CreatureCard
        v-for="creature in store.creatures"
        :key="creature.id"
        :creature="creature"
      />
    </div>
  </div>
</template>
