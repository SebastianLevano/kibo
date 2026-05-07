import { THEME_ORDER } from "../data/catalogs.js";
import { generateChallenges, getLevelTitle, getReward } from "./challengeGenerator.js";
import { mulberry32, pick } from "./rng.js";

const PATHS = [
  [
    { x: 0, y: 3 },
    { x: 1, y: 3 },
    { x: 2, y: 2 },
    { x: 3, y: 2 }
  ],
  [
    { x: 0, y: 4 },
    { x: 1, y: 3 },
    { x: 2, y: 3 },
    { x: 3, y: 2 },
    { x: 4, y: 1 }
  ],
  [
    { x: 0, y: 2 },
    { x: 1, y: 1 },
    { x: 2, y: 2 },
    { x: 3, y: 1 },
    { x: 4, y: 2 }
  ]
];

export function generateMission(levelNumber) {
  const rng = mulberry32(levelNumber * 9127);
  const theme = THEME_ORDER[(levelNumber - 1) % THEME_ORDER.length];
  const path = pick(rng, PATHS);
  const challengeCount = levelNumber < 8 ? 3 : 4;
  const challenges = generateChallenges(levelNumber, challengeCount);

  return {
    id: levelNumber,
    theme,
    title: getLevelTitle(levelNumber),
    path,
    reward: getReward(levelNumber),
    challenges,
    missionText: {
      en: `Kibo reached ${getLevelTitle(levelNumber).en}. Solve the math steps to restore it.`,
      es: `Kibo llegó a ${getLevelTitle(levelNumber).es}. Resuelve los pasos matemáticos para restaurarlo.`
    },
    completionText: {
      en: "Kibo restored another piece of nature!",
      es: "¡Kibo restauró otra parte de la naturaleza!"
    }
  };
}
