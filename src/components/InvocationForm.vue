<!--
  InvocationForm.vue — Le formulaire d'invocation (écran 2)
  Responsabilités :
    1. relier chaque champ à la saisie (v-model) ;
    2. vérifier la saisie avec les règles du README et afficher les erreurs ;
    3. si tout est valide : ajouter le monstre au store, puis revenir à l'écran 1.
  Déroulé d'une invocation : clic sur « Invoquer » → onSubmit() → validate()
  → (si valide) store.add() → router.push() vers l'écran 1.
-->
<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useBestiaryStore } from "../stores/bestiary";

// La mémoire commune (pour le geste add) et le routeur (pour changer d'écran)
const store = useBestiaryStore();
const router = useRouter();

// Les types autorisés par le README
// Sert à la fois à générer les <option> du menu et à valider le choix.
const types = ["Lac", "Marais", "Spectre", "Bête", "Savant"];

// La saisie reste LOCALE au formulaire : elle n'entre dans le store
// qu'une fois validée.
// Les nombres valent null au départ : les champs s'affichent vides.
const form = ref({
  name: "",
  type: "Lac",
  hp: null,
  attack: null,
  defense: null,
  legend: "",
});

// Les messages d'erreur, un par champ (vide = pas d'erreur)
// Exemple après un envoi invalide : { name: "Le nom est obligatoire.", hp: "Entre 1 et 200." }
const errors = ref({});

// Vrai si la valeur est un nombre entier compris entre min et max
// Number.isInteger refuse aussi les champs vides ("" ou null) et les décimales.
function isIntegerBetween(value, min, max) {
  return Number.isInteger(value) && value >= min && value <= max;
}

// Applique les règles du README et remplit les messages d'erreur.
// Renvoie true si le formulaire est valide.
function validate() {
  const f = form.value;
  // Les erreurs trouvées pendant cette vérification (on repart de zéro à chaque envoi)
  const found = {};

  // Nom : obligatoire, de 2 à 30 caractères (les espaces autour sont déjà retirés par .trim)
  if (f.name === "") {
    found.name = "Le nom est obligatoire.";
  } else if (f.name.length < 2 || f.name.length > 30) {
    found.name = "Le nom doit faire entre 2 et 30 caractères.";
  }

  // Type : doit faire partie de la liste autorisée
  if (!types.includes(f.type)) {
    found.type = "Choisis un type dans la liste.";
  }

  // PV : nombre entier entre 1 et 200
  if (!isIntegerBetween(f.hp, 1, 200)) {
    found.hp = "Entre 1 et 200.";
  }

  // Attaque et défense : nombres entiers entre 0 et 50
  if (!isIntegerBetween(f.attack, 0, 50)) {
    found.attack = "Entre 0 et 50.";
  }

  if (!isIntegerBetween(f.defense, 0, 50)) {
    found.defense = "Entre 0 et 50.";
  }

  // Légende : facultative, mais 80 caractères maximum
  if (f.legend.length > 80) {
    found.legend = "La légende ne peut pas dépasser 80 caractères.";
  }

  // On remplace les anciennes erreurs : un champ corrigé perd son message
  errors.value = found;
  // Valide = aucune erreur trouvée
  return Object.keys(found).length === 0;
}

// Appelée à l'envoi du formulaire (bouton « Invoquer » ou touche Entrée)
function onSubmit() {
  // Formulaire invalide : on s'arrête là, rien n'est créé
  if (!validate()) return;

  // Le monstre validé entre dans la mémoire commune…
  // { ...form.value } envoie une COPIE de la saisie : le store garde son propre objet.
  // C'est le store qui ajoute l'id unique et isFavorite: false.
  store.add({ ...form.value });

  // …puis on revient automatiquement à l'écran 1
  router.push({ name: "bestiaire" });
}
</script>

<template>
  <!-- .prevent empêche l'envoi classique (qui rechargerait la page) -->
  <!-- novalidate désactive les bulles d'erreur du navigateur : nos propres messages s'affichent à la place -->
  <form
    @submit.prevent="onSubmit"
    novalidate
    class="paper relative space-y-6 border-[6px] border-double border-encre p-7 text-encre shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]"
  >
    <!-- Tampon décoratif, repris du template -->
    <span
      class="absolute -top-5 right-4 rotate-6 border-4 border-sang bg-papier px-3 py-1 font-display text-xl tracking-widest text-sang"
    >
      DOSSIER CONFIDENTIEL
    </span>

    <!-- Champ « Nom » : v-model relie le champ à form.name ; .trim retire les espaces autour -->
    <div>
      <label for="nom" class="block font-display text-xl tracking-widest"
        >Nom</label
      >
      <input
        id="nom"
        v-model.trim="form.name"
        type="text"
        placeholder="Ex. : L'Ombre du ponton"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 placeholder:text-encre/40 focus:border-sang focus:outline-none"
      />
      <!-- Message d'erreur affiché sous le champ, seulement s'il y en a un -->
      <p v-if="errors.name" class="mt-1 text-base text-sang">
        ⚠ {{ errors.name }}
      </p>
    </div>

    <!-- Champ « Type » : une option par type autorisé (générées avec v-for) -->
    <div>
      <label for="type" class="block font-display text-xl tracking-widest"
        >Type</label
      >
      <select
        id="type"
        v-model="form.type"
        class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
      >
        <option v-for="type in types" :key="type" :value="type">
          {{ type }}
        </option>
      </select>
      <p v-if="errors.type" class="mt-1 text-base text-sang">
        ⚠ {{ errors.type }}
      </p>
    </div>

    <!-- Les trois statistiques, côte à côte.
         .number convertit la saisie en nombre (sinon "50" resterait du texte) -->
    <div class="grid grid-cols-3 gap-4">
      <div>
        <label for="pv" class="block font-display text-xl tracking-widest"
          >♥ PV</label
        >
        <input
          id="pv"
          v-model.number="form.hp"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.hp" class="mt-1 text-base text-sang">
          ⚠ {{ errors.hp }}
        </p>
      </div>
      <div>
        <label for="atk" class="block font-display text-xl tracking-widest"
          >♠ Attaque</label
        >
        <input
          id="atk"
          v-model.number="form.attack"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.attack" class="mt-1 text-base text-sang">
          ⚠ {{ errors.attack }}
        </p>
      </div>
      <div>
        <label for="def" class="block font-display text-xl tracking-widest"
          >♦ Défense</label
        >
        <input
          id="def"
          v-model.number="form.defense"
          type="number"
          class="w-full border-0 border-b-2 border-encre bg-transparent px-1 py-2 focus:border-sang focus:outline-none"
        />
        <p v-if="errors.defense" class="mt-1 text-base text-sang">
          ⚠ {{ errors.defense }}
        </p>
      </div>
    </div>

    <!-- Champ « Légende » (facultatif) -->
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
      <p v-if="errors.legend" class="mt-1 text-base text-sang">
        ⚠ {{ errors.legend }}
      </p>
    </div>

    <!-- Envoi du formulaire et retour à l'écran 1 -->
    <div class="flex flex-wrap items-center gap-5">
      <!-- type="submit" : déclenche l'événement submit du formulaire, donc onSubmit() -->
      <button
        type="submit"
        class="border-2 border-sang bg-sang px-5 py-2 font-display text-2xl tracking-widest text-papier hover:brightness-110"
      >
        ☠ Invoquer
      </button>
      <!-- RouterLink : retour sans recharger la page (et sans rien ajouter) -->
      <RouterLink to="/" class="text-encre/70 hover:text-sang"
        >← Retour au bestiaire</RouterLink
      >
    </div>
  </form>
</template>
