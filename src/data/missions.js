import { generateMission } from "../engine/levelGenerator.js";
import { getLevelTitle, getReward } from "../engine/challengeGenerator.js";

const tutorials = [
  {
    id: 1,
    theme: "forest",
    path: [
      { x: 0, y: 2 },
      { x: 1, y: 2 },
      { x: 2, y: 2 },
      { x: 3, y: 1 }
    ],
    title: getLevelTitle(1),
    reward: getReward(1),
    missionText: {
      en: "The forest is waking up. Count the sparks so Kibo can plant a tiny sprout.",
      es: "El bosque está despertando. Cuenta las chispas para que Kibo plante un brote."
    },
    completionText: {
      en: "The first sprout grew!",
      es: "¡Creció el primer brote!"
    },
    challenges: [
      {
        id: "tutorial-1-a",
        type: "count",
        answer: 3,
        options: [2, 3, 4],
        prompt: {
          en: "How many flowers do you see?",
          es: "¿Cuántas flores ves?"
        },
        visual: ["🌼", "🌼", "🌼"]
      },
      {
        id: "tutorial-1-b",
        type: "count",
        answer: 2,
        options: [1, 2, 3],
        prompt: {
          en: "How many leaves do you see?",
          es: "¿Cuántas hojas ves?"
        },
        visual: ["🍃", "🍃"]
      },
      {
        id: "tutorial-1-c",
        type: "addition",
        answer: 4,
        options: [3, 4, 5],
        prompt: {
          en: "Kibo has 2 flowers and finds 2 more. How many now?",
          es: "Kibo tiene 2 flores y encuentra 2 más. ¿Cuántas tiene ahora?"
        },
        visual: ["🌼", "🌼", "+", "🌼", "🌼"]
      }
    ]
  },
  {
    id: 2,
    theme: "river",
    path: [
      { x: 0, y: 3 },
      { x: 1, y: 3 },
      { x: 2, y: 2 },
      { x: 3, y: 2 }
    ],
    title: getLevelTitle(2),
    reward: getReward(2),
    missionText: {
      en: "The river needs sunny flowers. Solve each little puzzle to cross safely.",
      es: "El río necesita flores de sol. Resuelve cada reto para cruzar con calma."
    },
    completionText: {
      en: "The river path shines again!",
      es: "¡El camino del río vuelve a brillar!"
    },
    challenges: [
      {
        id: "tutorial-2-a",
        type: "addition",
        answer: 5,
        options: [4, 5, 6],
        prompt: {
          en: "3 drops and 2 drops make...",
          es: "3 gotas y 2 gotas hacen..."
        },
        visual: ["💧", "💧", "💧", "+", "💧", "💧"]
      },
      {
        id: "tutorial-2-b",
        type: "logic",
        answer: "right",
        options: [
          { value: "left", label: { en: "Group 1", es: "Grupo 1" } },
          { value: "right", label: { en: "Group 2", es: "Grupo 2" } }
        ],
        prompt: {
          en: "Tap the group that has more mushrooms.",
          es: "Toca el grupo que tiene más hongos."
        },
        visualGroups: [
          { label: { en: "Group 1", es: "Grupo 1" }, items: ["🍄", "🍄"] },
          { label: { en: "Group 2", es: "Grupo 2" }, items: ["🍄", "🍄", "🍄", "🍄"] }
        ]
      },
      {
        id: "tutorial-2-c",
        type: "pattern",
        answer: "🍃",
        options: ["🍄", "🍃", "🌼"],
        prompt: {
          en: "What comes next?",
          es: "¿Qué sigue?"
        },
        visual: ["🌼", "🍃", "🌼", "🍃", "🌼", "?"]
      }
    ]
  },
  {
    id: 3,
    theme: "mountain",
    path: [
      { x: 0, y: 4 },
      { x: 1, y: 3 },
      { x: 2, y: 3 },
      { x: 3, y: 2 },
      { x: 4, y: 2 }
    ],
    title: getLevelTitle(3),
    reward: getReward(3),
    missionText: {
      en: "The mountain garden is missing its colors. Help Kibo finish the math trail.",
      es: "Al jardín de la montaña le faltan colores. Ayuda a Kibo con la ruta matemática."
    },
    completionText: {
      en: "A new garden appeared on the mountain!",
      es: "¡Apareció un jardín nuevo en la montaña!"
    },
    challenges: [
      {
        id: "tutorial-3-a",
        type: "addition",
        answer: 6,
        options: [5, 6, 7],
        prompt: {
          en: "4 berries and 2 berries make...",
          es: "4 frutitas y 2 frutitas hacen..."
        },
        visual: ["🍓", "🍓", "🍓", "🍓", "+", "🍓", "🍓"]
      },
      {
        id: "tutorial-3-b",
        type: "count",
        answer: 5,
        options: [4, 5, 6],
        prompt: {
          en: "How many acorns are there?",
          es: "¿Cuántas bellotas hay?"
        },
        visual: ["🌰", "🌰", "🌰", "🌰", "🌰"]
      },
      {
        id: "tutorial-3-c",
        type: "pattern",
        answer: "🌰",
        options: ["🍄", "🌰", "🍃"],
        prompt: {
          en: "Finish Kibo's pattern.",
          es: "Completa el patrón de Kibo."
        },
        visual: ["🍄", "🌰", "🍄", "🌰", "🍄", "?"]
      }
    ]
  }
];

export function getMission(levelNumber) {
  return tutorials[levelNumber - 1] ?? generateMission(levelNumber);
}
