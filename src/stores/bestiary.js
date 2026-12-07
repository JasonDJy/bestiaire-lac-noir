import { ref, computed, watch } from "vue";
import { defineStore } from "pinia";

// Clé de sauvegarde dans le navigateur. Le « v1 » est la version du format :
// si la forme des données change un jour, on passera à « v2 » et les anciennes
// données seront simplement ignorées.
const STORAGE_KEY = "bestiaire-v1";

// Les six monstres du README. C'est une fonction, pour obtenir une liste neuve
// à chaque appel (utile pour repartir des valeurs de départ).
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
function loadCreatures() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === null) return startingCreatures(); // mémoire vide

    const data = JSON.parse(saved);
    if (Array.isArray(data) && data.every(isValidCreature)) return data;
  } catch {
    // JSON illisible : on ignore la sauvegarde
  }
  return startingCreatures(); // données périmées ou abîmées
}

export const useBestiaryStore = defineStore("bestiary", () => {
  // ÉTAT : la seule donnée retenue, relue depuis le navigateur au démarrage du store.
  const creatures = ref(loadCreatures());

  // SAUVEGARDE : à chaque changement (ajout, bannissement, favori…),
  // on réécrit la liste dans le navigateur. « deep » surveille aussi
  // les changements à l'intérieur de chaque créature (isFavorite).
  watch(
    creatures,
    (value) => localStorage.setItem(STORAGE_KEY, JSON.stringify(value)),
    { deep: true },
  );

  // VALEURS DÉDUITES : toujours recalculées, jamais stockées (ni sauvegardées)
  const favorites = computed(() => creatures.value.filter((c) => c.isFavorite));
  const favoritesCount = computed(() => favorites.value.length);
  const totalHp = computed(() =>
    favorites.value.reduce((sum, c) => sum + c.hp, 0),
  );
  const totalAttack = computed(() =>
    favorites.value.reduce((sum, c) => sum + c.attack, 0),
  );
  // Sans favori, on renvoie 0 au lieu de diviser par 0 (ce qui donnerait NaN)
  const averageAttack = computed(() =>
    favoritesCount.value === 0 ? 0 : totalAttack.value / favoritesCount.value,
  );

  // GESTES
  // Ajoute ou retire un monstre des favoris
  function toggleFavorite(id) {
    const creature = creatures.value.find((c) => c.id === id);
    if (creature) creature.isFavorite = !creature.isFavorite;
  }

  // Supprime un monstre du bestiaire. S'il était favori,
  // il disparaît aussi des favoris, puisque l'information vit sur lui.
  function remove(id) {
    creatures.value = creatures.value.filter((c) => c.id !== id);
  }

  // Ajoute un nouveau monstre (déjà validé par le formulaire).
  // Identifiant unique : le plus grand id existant + 1 (ou 1 si la liste est vide).
  function add(creature) {
    const maxId = Math.max(0, ...creatures.value.map((c) => c.id));
    creatures.value.push({ ...creature, id: maxId + 1, isFavorite: false });
  }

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
