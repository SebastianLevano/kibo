import { mulberry32, pick } from "./rng.js";

const NATURE_OBJECTS = ["🌼", "🍄", "🍃", "🪷", "🌰", "🍓", "💧", "⭐"];

const REWARDS = [
  { icon: "🌱", en: "Tiny sprout", es: "Brote pequeño" },
  { icon: "🌼", en: "Sun flower", es: "Flor de sol" },
  { icon: "🍄", en: "Forest mushroom", es: "Hongo del bosque" },
  { icon: "🦋", en: "Blue butterfly", es: "Mariposa azul" },
  { icon: "💧", en: "River drop", es: "Gota de río" },
  { icon: "⭐", en: "Kind star", es: "Estrella amable" },
  { icon: "🌳", en: "Young tree", es: "Árbol joven" },
  { icon: "🌈", en: "Rainbow bridge", es: "Puente arcoíris" },
  { icon: "🪷", en: "River lily", es: "Lirio del río" },
  { icon: "🍓", en: "Berry patch", es: "Zona de frutitas" },
  { icon: "🌙", en: "Moon seed", es: "Semilla lunar" },
  { icon: "☀️", en: "Sun gem", es: "Gema de sol" }
];

const LEVEL_TITLES = [
  { en: "Sprout Path", es: "Camino del brote" },
  { en: "Sunny River", es: "Río soleado" },
  { en: "Mountain Garden", es: "Jardín de montaña" },
  { en: "Mushroom Bridge", es: "Puente de hongos" },
  { en: "Leaf School", es: "Escuela de hojas" },
  { en: "Crystal Pond", es: "Laguna de cristal" },
  { en: "Butterfly Trail", es: "Ruta de mariposas" },
  { en: "Berry Hill", es: "Colina de frutitas" },
  { en: "Moon Meadow", es: "Pradera lunar" },
  { en: "Rainbow Gate", es: "Puerta arcoíris" },
  { en: "Star Grove", es: "Arboleda estelar" },
  { en: "Sun Gem Ruins", es: "Ruinas de la gema solar" }
];

function shuffle(rng, list) {
  return [...list].sort(() => rng() - 0.5);
}

function numberOptions(rng, answer, min, max) {
  const candidates = [answer - 2, answer - 1, answer + 1, answer + 2, answer + 3]
    .filter((value) => value >= min && value <= max && value !== answer);
  return shuffle(rng, [answer, ...shuffle(rng, candidates).slice(0, 2)]);
}

function challengeRange(levelNumber) {
  if (levelNumber < 4) return { countMax: 5, addMax: 3, sumMax: 6 };
  if (levelNumber < 7) return { countMax: 7, addMax: 4, sumMax: 8 };
  if (levelNumber < 10) return { countMax: 9, addMax: 5, sumMax: 10 };
  if (levelNumber < 15) return { countMax: 10, addMax: 6, sumMax: 12 };
  return { countMax: 12, addMax: 8, sumMax: 16 };
}

function countChallenge(rng, levelNumber, index) {
  const { countMax } = challengeRange(levelNumber);
  const answer = Math.min(countMax, 2 + ((levelNumber + index + Math.floor(rng() * countMax)) % (countMax - 1)));
  const object = pick(rng, NATURE_OBJECTS);

  return {
    id: `count-${levelNumber}-${index}`,
    type: "count",
    answer,
    options: numberOptions(rng, answer, 1, countMax),
    prompt: {
      en: `Count the ${object} for Kibo.`,
      es: `Cuenta los ${object} para Kibo.`
    },
    visual: Array.from({ length: answer }, () => object)
  };
}

function additionChallenge(rng, levelNumber, index) {
  const { addMax, sumMax } = challengeRange(levelNumber);
  const left = 1 + ((levelNumber + index + Math.floor(rng() * addMax)) % addMax);
  const right = 1 + ((levelNumber * 2 + index + Math.floor(rng() * addMax)) % addMax);
  const answer = left + right;
  const leftIcon = pick(rng, NATURE_OBJECTS);
  const rightIcon = pick(rng, NATURE_OBJECTS.filter((item) => item !== leftIcon));

  return {
    id: `add-${levelNumber}-${index}`,
    type: "addition",
    answer,
    options: numberOptions(rng, answer, 2, sumMax),
    prompt: {
      en: `${left} plus ${right}. How many are there?`,
      es: `${left} más ${right}. ¿Cuántos hay?`
    },
    visual: [
      ...Array.from({ length: left }, () => leftIcon),
      "+",
      ...Array.from({ length: right }, () => rightIcon)
    ]
  };
}

function logicChallenge(rng, levelNumber, index) {
  const { countMax } = challengeRange(levelNumber);
  const smaller = 2 + ((levelNumber + index + Math.floor(rng() * countMax)) % (countMax - 2));
  const bigger = Math.min(countMax, smaller + 1 + (index % 3));
  const leftIsBigger = rng() > 0.5;
  const leftCount = leftIsBigger ? bigger : smaller;
  const rightCount = leftIsBigger ? smaller : bigger;
  const object = pick(rng, NATURE_OBJECTS);

  return {
    id: `logic-${levelNumber}-${index}`,
    type: "logic",
    answer: leftIsBigger ? "left" : "right",
    options: [
      { value: "left", label: { en: "Group 1", es: "Grupo 1" } },
      { value: "right", label: { en: "Group 2", es: "Grupo 2" } }
    ],
    prompt: {
      en: "Tap the group that has more.",
      es: "Toca el grupo que tiene más."
    },
    visualGroups: [
      { label: { en: "Group 1", es: "Grupo 1" }, items: Array.from({ length: leftCount }, () => object) },
      { label: { en: "Group 2", es: "Grupo 2" }, items: Array.from({ length: rightCount }, () => object) }
    ]
  };
}

function patternChallenge(rng, levelNumber, index) {
  const icons = shuffle(rng, NATURE_OBJECTS).slice(0, levelNumber < 14 ? 2 : 3);
  const pattern =
    icons.length === 2
      ? [icons[0], icons[1], icons[0], icons[1], icons[0], icons[1]]
      : [icons[0], icons[1], icons[2], icons[0], icons[1], icons[2]];
  const answer = pattern[pattern.length - 1];
  const visual = [...pattern.slice(0, -1), "?"];
  const options = shuffle(rng, [
    answer,
    ...shuffle(rng, NATURE_OBJECTS).filter((item) => item !== answer).slice(0, 2)
  ]);

  return {
    id: `pattern-${levelNumber}-${index}`,
    type: "pattern",
    answer,
    options,
    prompt: {
      en: "Look at the pattern. What comes next?",
      es: "Mira el patrón. ¿Qué sigue?"
    },
    visual
  };
}

function challengePlan(levelNumber, count) {
  if (levelNumber < 4) return ["count", "count", "addition"].slice(0, count);
  if (levelNumber < 7) return ["count", "addition", "pattern"].slice(0, count);
  if (levelNumber < 10) return ["addition", "logic", "pattern"].slice(0, count);
  if (levelNumber < 15) return ["addition", "logic", "pattern", "addition"].slice(0, count);
  return ["addition", "logic", "pattern", "logic"].slice(0, count);
}

const MAKERS = {
  count: countChallenge,
  addition: additionChallenge,
  logic: logicChallenge,
  pattern: patternChallenge
};

export function generateChallenges(levelNumber, count = 3) {
  const rng = mulberry32(levelNumber * 4813);
  return challengePlan(levelNumber, count).map((type, index) => {
    return MAKERS[type](rng, levelNumber, index);
  });
}

export function getReward(levelNumber) {
  return REWARDS[(levelNumber - 1) % REWARDS.length];
}

export function getLevelTitle(levelNumber) {
  const title = LEVEL_TITLES[(levelNumber - 1) % LEVEL_TITLES.length];
  const cycle = Math.floor((levelNumber - 1) / LEVEL_TITLES.length);

  if (cycle === 0) return title;

  return {
    en: `${title.en} ${cycle + 1}`,
    es: `${title.es} ${cycle + 1}`
  };
}
