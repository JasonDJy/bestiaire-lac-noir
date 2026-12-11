<!--
  CreatureCard.vue — La carte d'un monstre (répétée une fois par créature)
  Responsabilités :
    - afficher les informations d'UNE créature, reçue de CreaturesList ;
    - offrir les boutons « favori » et « bannir ».
  Les boutons appellent directement les gestes du store avec l'id du monstre :
  la carte n'émet aucun événement vers son parent et ne modifie jamais
  la prop qu'elle reçoit.
-->
<script setup>
import { useBestiaryStore } from "../stores/bestiary";

// La carte reçoit UNE seule donnée : le monstre à afficher.
// required: true → Vue avertit (en développement) si la prop est oubliée.
const props = defineProps({
  creature: { type: Object, required: true },
});

// Accès aux gestes de la mémoire commune
const store = useBestiaryStore();

// Numéro sur deux chiffres, comme dans le template : 1 → « 01 »
// Calculé une seule fois : l'id d'un monstre ne change jamais.
const number = String(props.creature.id).padStart(2, "0");
</script>

<template>
  <!-- La carte « papier jauni ». Les cartes sont légèrement inclinées,
       une fois à gauche (id impair), une fois à droite (id pair), comme dans le template -->
  <article
    class="paper border-[6px] border-double border-encre p-4 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:rotate-0"
    :class="creature.id % 2 ? '-rotate-1' : 'rotate-1'"
  >
    <!-- En-tête : numéro, nom et tampon du type -->
    <header class="flex items-start justify-between gap-2">
      <div>
        <p class="font-display text-sm tracking-widest text-encre/60">
          N° {{ number }}
        </p>
        <h3 class="font-display text-3xl leading-none text-sang">
          {{ creature.name }}
        </h3>
      </div>
      <span
        class="rotate-6 border-2 border-sang px-2 py-0.5 font-display text-base uppercase tracking-widest text-sang"
      >
        {{ creature.type }}
      </span>
    </header>

    <!-- La légende est facultative : la ligne n'apparaît que si elle existe -->
    <p
      v-if="creature.legend"
      class="my-3 border-y border-encre/30 py-2 text-base italic"
    >
      « {{ creature.legend }} »
    </p>

    <!-- Les trois statistiques du monstre -->
    <dl class="grid grid-cols-3 gap-2 text-center">
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♥ PV</dt>
        <dd class="font-display text-3xl leading-none">{{ creature.hp }}</dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♠ Attaque</dt>
        <dd class="font-display text-3xl leading-none">
          {{ creature.attack }}
        </dd>
      </div>
      <div class="border-2 border-encre p-1">
        <dt class="font-display text-sm tracking-widest">♦ Défense</dt>
        <dd class="font-display text-3xl leading-none">
          {{ creature.defense }}
        </dd>
      </div>
    </dl>

    <!-- Les boutons d'action -->
    <div class="mt-4 flex gap-2">
      <!-- Bouton favori : deux aspects selon l'état (v-if / v-else).
           Dans les deux cas, le clic bascule l'état via le geste du store. -->
      <button
        v-if="creature.isFavorite"
        type="button"
        @click="store.toggleFavorite(creature.id)"
        class="flex-1 border-2 border-sang bg-sang px-2 py-2 font-display text-lg tracking-widest text-papier"
      >
        ♥ En favori
      </button>
      <button
        v-else
        type="button"
        @click="store.toggleFavorite(creature.id)"
        class="flex-1 border-2 border-sang px-2 py-2 font-display text-lg tracking-widest text-sang hover:bg-sang hover:text-papier"
      >
        ♡ Ajouter aux favoris
      </button>

      <!-- Bannir : supprime le monstre du bestiaire (et donc aussi des favoris) -->
      <button
        type="button"
        @click="store.remove(creature.id)"
        class="border-2 border-encre/50 px-2 py-2 font-display text-lg tracking-widest text-encre/60 hover:border-sang hover:text-sang"
      >
        ✕ Bannir
      </button>
    </div>
  </article>
</template>
