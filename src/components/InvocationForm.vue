<script setup>
import { ref } from 'vue'

// Les types autorisés par le README
const types = ['Lac', 'Marais', 'Spectre', 'Bête', 'Savant']

// La saisie reste LOCALE au formulaire : elle n'entre dans le store
// qu'une fois validée (commit 12c).
const form = ref({
  name: '',
  type: 'Lac',
  hp: null,
  attack: null,
  defense: null,
  legend: '',
})

function onSubmit() {
  // Temporaire : on affiche la saisie dans la console pour vérifier les liaisons
  console.log({ ...form.value })
}
</script>

<template>
  <!-- .prevent empêche l'envoi classique (qui rechargerait la page) -->
  <form
    @submit.prevent="onSubmit"
    novalidate
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
  >
    <span
      class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
    >
      DOSSIER CONFIDENTIEL
    </span>

    <div>
      <label for="nom" class="block font-display text-xl tracking-widest">Nom</label>
      <input
        id="nom"
        v-model.trim="form.name"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
    </div>

    <div>
      <label for="type" class="block font-display text-xl tracking-widest">Type</label>
      <select
        id="type"
        v-model="form.type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option v-for="type in types" :key="type" :value="type">{{ type }}</option>
      </select>
    </div>

    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="pv" class="block font-display text-xl tracking-widest">♥ PV</label>
        <input
          id="pv"
          v-model.number="form.hp"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
      </div>
      <div>
        <label for="atk" class="block font-display text-xl tracking-widest">♠ Attaque</label>
        <input
          id="atk"
          v-model.number="form.attack"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
      </div>
      <div>
        <label for="def" class="block font-display text-xl tracking-widest">♦ Défense</label>
        <input
          id="def"
          v-model.number="form.defense"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
      </div>
    </div>

    <div>
      <label for="legende" class="block font-display text-xl tracking-widest">
        Légende (facultatif)
      </label>
      <textarea
        id="legende"
        v-model.trim="form.legend"
        rows="3"
        placeholder="Une phrase qui fait frissonner…"
        class="w-full border-2 border-encre/40 bg-transparent px-2 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      ></textarea>
    </div>

    <div class="flex flex-wrap items-center gap-5">
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <RouterLink to="/" class="text-encre/70 hover:text-sang">← Retour au bestiaire</RouterLink>
    </div>
  </form>
</template>