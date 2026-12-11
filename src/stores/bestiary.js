// =============================================================================
// stores/bestiary.js — La mémoire commune de l'application (store Pinia)
// -----------------------------------------------------------------------------
// Tous les composants qui ont besoin des monstres lisent et modifient les
// données ICI, et nulle part ailleurs. Le store est organisé en trois parties :
//   1. ÉTAT             : la seule donnée retenue → la liste `creatures` ;
//   2. VALEURS DÉDUITES : ce qui se calcule à partir de l'état (favoris, totaux…) ;
//   3. GESTES           : les fonctions qui modifient l'état (favori, bannir, ajouter).
// S'y ajoute la sauvegarde dans le navigateur (localStorage), pour que rien
// ne soit perdu au rechargement de la page.
//
// Forme d'une créature :
//   { id, name, type, hp, attack, defense, legend, isFavorite }
// =============================================================================

import { ref, computed, watch } from "vue";
import { defineStore } from "pinia";

// Clé de sauvegarde dans le navigateur. Le « v1 » est la version du format :
// si la forme des données change un jour, on passera à « v2 » et les anciennes
// données seront simplement ignorées.
const STORAGE_KEY = "bestiaire-v1";

// Les six monstres du README. C'est une fonction, pour obtenir une liste neuve
// à chaque appel (utile pour repartir des valeurs de départ).
// Au premier lancement, aucun monstre n'est en favori (isFavorite: false).
function startingCreatures() {
  return [
    {
      id: 1,
      name: "La Chose des roseaux",
      type: "Marais",
      hp: 40,
      attack: 12,
      defense: 6,
      legend: "Ça bruisse dans les roseaux. Et ce n'est pas le vent.",
      isFavorite: false,
    },
    {
      id: 2,
      name: "Le Veilleur du phare",
      type: "Spectre",
      hp: 55,
      attack: 18,
      defense: 4,
      legend: "Son faisceau balaie le lac. Il cherche quelqu'un.",
      isFavorite: false,
    },
    {
      id: 3,
      name: "L'Écailleux du lac noir",
      type: "Lac",
      hp: 80,
      attack: 25,
      defense: 15,
      legend: "Venue des profondeurs, elle n'a jamais pardonné aux baigneurs.",
      isFavorite: false,
    },
    {
      id: 4,
      name: "La Momie du grenier",
      type: "Spectre",
      hp: 35,
      attack: 15,
      defense: 20,
      legend: "Enroulée de bandelettes, elle attend dans la poussière.",
      isFavorite: false,
    },
    {
      id: 5,
      name: "Le Loup-garou du brouillard",
      type: "Bête",
      hp: 120,
      attack: 22,
      defense: 18,
      legend: "On l'entend hurler quand la brume monte du marais.",
      isFavorite: false,
    },
    {
      id: 6,
      name: "Le Savant maudit",
      type: "Savant",
      hp: 70,
      attack: 30,
      defense: 10,
      legend: "Il voulait réveiller les morts. Il a réveillé pire.",
      isFavorite: false,
    },
  ];
}

// Vérifie qu'un objet a bien la forme d'une créature
// Sert à refuser une sauvegarde abîmée ou venant d'une ancienne version.
function isValidCreature(c) {
  return (
    c !== null &&
    typeof c === "object" &&
    Number.isInteger(c.id) &&
    typeof c.name === "string" &&
    typeof c.type === "string" &&
    typeof c.legend === "string" &&
    Number.isInteger(c.hp) &&
    Number.isInteger(c.attack) &&
    Number.isInteger(c.defense) &&
    typeof c.isFavorite === "boolean"
  );
}

// Lit la sauvegarde. Si elle est absente, illisible ou d'un ancien format,
// on repart des monstres de départ au lieu de planter.
// Trois cas possibles :
//   - rien dans le navigateur (premier lancement)  → monstres de départ ;
//   - une liste valide                             → on la reprend telle quelle ;
//   - du texte illisible ou une liste mal formée   → monstres de départ.
function loadCreatures() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return startingCreatures(); // mémoire vide

    // localStorage ne stocke que du texte : on le retransforme en objets
    const data = JSON.parse(saved);
    // Une liste vide est acceptée : elle signifie que tous les monstres ont été bannis
    if (Array.isArray(data) && data.every(isValidCreature)) return data;
  } catch {
    // JSON illisible : on ignore la sauvegarde
  }
  return startingCreatures(); // données périmées ou abîmées
}

// Le store, défini « à la manière Composition API » : une fonction qui crée
// l'état (ref), les valeurs déduites (computed) et les gestes (fonctions),
// puis renvoie ce que les composants ont le droit d'utiliser.
// Pinia est installé au démarrage (main.js) ; ce store-ci est créé à sa
// première utilisation, puis partagé par tous les composants.
export const useBestiaryStore = defineStore("bestiary", () => {
  // ---------------------------------------------------------------------------
  // 1. ÉTAT
  // ---------------------------------------------------------------------------
  // ÉTAT : la seule donnée retenue, relue depuis le navigateur au démarrage du store.
  // « Est favori » vit sur chaque créature (isFavorite) : bannir un monstre
  // le retire donc automatiquement des favoris, sans rien à synchroniser.
  const creatures = ref(loadCreatures());

  // SAUVEGARDE : à chaque changement (ajout, bannissement, favori…),
  // on réécrit la liste dans le navigateur. « deep » surveille aussi
  // les changements à l'intérieur de chaque créature (isFavorite).
  // JSON.stringify transforme la liste en texte, seul format accepté par localStorage.
  watch(
    creatures,
    (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
    { deep: true },
  );

  // ---------------------------------------------------------------------------
  // 2. VALEURS DÉDUITES
  // ---------------------------------------------------------------------------
  // VALEURS DÉDUITES : toujours recalculées, jamais stockées (ni sauvegardées)
  // Vue les recalcule automatiquement dès qu'une créature change :
  // elles sont donc toujours justes.

  // Les créatures marquées comme favorites
  const favorites = computed(() => creatures.value.filter((c) => c.isFavorite));
  // Le nombre de favoris (utilisé par le résumé ET par l'en-tête)
  const favoritesCount = computed(() => favorites.value.length);
  // La somme des PV des favoris (reduce part de 0 et additionne chaque valeur)
  const totalHp = computed(() =>
    favorites.value.reduce((sum, c) => sum + c.hp, 0),
  );
  // La somme des attaques des favoris
  const totalAttack = computed(() =>
    favorites.value.reduce((sum, c) => sum + c.attack, 0),
  );
  // Sans favori, on renvoie 0 au lieu de diviser par 0 (ce qui donnerait NaN)
  // L'arrondi à une décimale se fait à l'affichage (FavoritesAside : toFixed(1)).
  const averageAttack = computed(() =>
    favoritesCount.value === 0 ? 0 : totalAttack.value / favoritesCount.value,
  );

  // ---------------------------------------------------------------------------
  // 3. GESTES
  // ---------------------------------------------------------------------------
  // GESTES
  // Ajoute ou retire un monstre des favoris
  // Appelé par la carte (bouton favori) et par le résumé (bouton ✕).
  function toggleFavorite(id) {
    const creature = creatures.value.find((c) => c.id === id);
    if (creature) creature.isFavorite = !creature.isFavorite;
  }

  // Supprime un monstre du bestiaire. S'il était favori,
  // il disparaît aussi des favoris, puisque l'information vit sur lui.
  // filter crée une NOUVELLE liste sans ce monstre et remplace l'ancienne :
  // c'est pourquoi les composants lisent `store.creatures` sans déstructurer le store.
  function remove(id) {
    creatures.value = creatures.value.filter((c) => c.id !== id);
  }

  // Ajoute un nouveau monstre (déjà validé par le formulaire).
  // Identifiant unique : le plus grand id existant + 1 (ou 1 si la liste est vide).
  // Le 0 dans Math.max sert de valeur de départ quand la liste est vide.
  // Le nouveau monstre n'est jamais favori à sa création.
  function add(creature) {
    const maxId = Math.max(0, ...creatures.value.map((c) => c.id));
    creatures.value.push({ ...creature, id: maxId + 1, isFavorite: false });
  }

  // Ce que les composants peuvent utiliser : l'état, les valeurs déduites et les gestes
  return {
    creatures,
    favorites,
    favoritesCount,
    totalHp,
    totalAttack,
    averageAttack,
    toggleFavorite,
    remove,
    add,
  };
});
