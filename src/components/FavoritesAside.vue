<!--
  FavoritesAside.vue — Le résumé des favoris (écran 1, colonne de droite)
  Responsabilités :
    - lister les favoris (ou afficher un message s'il n'y en a aucun) ;
    - permettre de retirer un favori depuis le résumé ;
    - afficher le nombre de favoris, les totaux et l'attaque moyenne.
  Tous les chiffres sont des valeurs déduites calculées dans le store :
  ce composant ne fait que les afficher.
-->
<script setup>
import { useBestiaryStore } from "../stores/bestiary";

// La mémoire commune : favoris, valeurs calculées et geste toggleFavorite
const store = useBestiaryStore();
</script>

<template>
  <!-- lg:sticky : sur grand écran, le résumé reste visible quand on fait défiler la liste -->
  <aside
    class="relative h-fit border-y-4 border-abysse bg-abysse/80 px-9 py-5 lg:sticky lg:top-6"
  >
    <!-- Les deux bords de pellicule (purement décoratifs, ignorés par les lecteurs d'écran) -->
    <div class="film absolute inset-y-0 left-0 w-6" aria-hidden="true"></div>
    <div class="film absolute inset-y-0 right-0 w-6" aria-hidden="true"></div>

    <p class="font-display text-sm tracking-[0.4em] text-algue">
      SÉANCE DE MINUIT
    </p>
    <h2 class="font-title text-3xl text-ocre">Mes favoris</h2>
    <hr class="my-4 border-papier/20" />

    <!-- La liste des favoris, ou un message s'il n'y en a aucun -->
    <!-- v-if / v-else : la liste s'il y a au moins un favori, sinon le message -->
    <ul v-if="store.favoritesCount > 0" class="space-y-3">
      <!-- Une ligne par favori : nom, PV et attaque, et un bouton pour le retirer -->
      <li
        v-for="creature in store.favorites"
        :key="creature.id"
        class="flex items-center justify-between gap-2"
      >
        <div>
          <p class="font-display text-xl leading-5 text-ocre">
            {{ creature.name }}
          </p>
          <p class="text-base text-papier/70">
            ♥ {{ creature.hp }} · ♠ {{ creature.attack }}
          </p>
        </div>
        <!-- Retirer des favoris : même geste que sur la carte (toggleFavorite) -->
        <!-- aria-label : texte lu par les lecteurs d'écran à la place du « ✕ » -->
        <button
          type="button"
          :aria-label="`Retirer ${creature.name} des favoris`"
          @click="store.toggleFavorite(creature.id)"
          class="border border-papier/40 px-2 text-papier/70 hover:border-sang hover:text-sang"
        >
          ✕
        </button>
      </li>
    </ul>

    <p v-else class="text-papier/70">
      Aucun favori pour l'instant. Qui oses-tu inviter à la séance ?
    </p>

    <!-- Les chiffres du résumé : valeurs déduites calculées dans le store -->
    <dl class="mt-6 space-y-2 border-t-2 border-papier/20 pt-4">
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>FAVORIS</dt>
        <dd class="text-ocre">{{ store.favoritesCount }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>PV TOTAUX</dt>
        <dd class="text-ocre">{{ store.totalHp }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE TOTALE</dt>
        <dd class="text-ocre">{{ store.totalAttack }}</dd>
      </div>
      <div class="flex justify-between font-display text-xl tracking-widest">
        <dt>ATTAQUE MOYENNE</dt>
        <!-- Toujours une décimale, comme demandé : 15 → « 15.0 » -->
        <!-- Le store garde le vrai nombre ; la mise en forme se fait ici, à l'affichage -->
        <dd class="text-ocre">{{ store.averageAttack.toFixed(1) }}</dd>
      </div>
    </dl>
  </aside>
</template>
