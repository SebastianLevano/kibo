export const STRINGS = {
  en: {
    play: "Play",
    start: "Start",
    continue: "Continue",
    missions: "Levels",
    back: "Map",
    next: "Next",
    retry: "Play again",
    success: "Reward unlocked",
    fail: "Try again",
    correct: "Great job!",
    tryAnother: "Almost. Try another answer.",
    progress: "Steps",
    reward: "Reward",
    garden: "Garden",
    locked: "Locked",
    title: "Kibo",
    subtitle: "A math adventure in nature",
    language: "Language",
    intro: [
      "Kibo is a tiny guardian of nature.",
      "The forest paths lost their colors, numbers, and patterns.",
      "Every correct answer helps Kibo take one happy step.",
      "Count, add, find patterns, and collect rewards for the garden."
    ],
    challengeTypes: {
      count: "Counting",
      addition: "Adding",
      logic: "Logic",
      pattern: "Pattern"
    },
    environments: {
      forest: "Forest",
      mountain: "Mountain",
      river: "River",
      sky: "Sky Islands",
      ruins: "Volcano Ruins"
    }
  },
  es: {
    play: "Jugar",
    start: "Empezar",
    continue: "Continuar",
    missions: "Niveles",
    back: "Mapa",
    next: "Siguiente",
    retry: "Jugar otra vez",
    success: "Recompensa desbloqueada",
    fail: "Intentar otra vez",
    correct: "¡Muy bien!",
    tryAnother: "Casi. Prueba otra respuesta.",
    progress: "Pasos",
    reward: "Recompensa",
    garden: "Jardín",
    locked: "Bloqueado",
    title: "Kibo",
    subtitle: "Una aventura de matemáticas en la naturaleza",
    language: "Idioma",
    intro: [
      "Kibo es un pequeño guardián de la naturaleza.",
      "Los caminos del bosque perdieron sus colores, números y patrones.",
      "Cada respuesta correcta ayuda a Kibo a dar un paso feliz.",
      "Cuenta, suma, encuentra patrones y gana recompensas para el jardín."
    ],
    challengeTypes: {
      count: "Conteo",
      addition: "Suma",
      logic: "Lógica",
      pattern: "Patrón"
    },
    environments: {
      forest: "Bosque",
      mountain: "Montaña",
      river: "Río",
      sky: "Islas del cielo",
      ruins: "Ruinas volcánicas"
    }
  }
};

export function t(lang, key) {
  return key.split(".").reduce((value, part) => value?.[part], STRINGS[lang]);
}
