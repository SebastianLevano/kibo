import { useMemo, useState } from "react";
import { getMission } from "../data/missions.js";

const STORAGE_KEY = "kibo-math-progress-v1";

function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? { unlocked: 1, completed: [] };
  } catch {
    return { unlocked: 1, completed: [] };
  }
}

export function useGameState() {
  const [lang, setLang] = useState(() => localStorage.getItem("kibo-lang") ?? "es");
  const [screen, setScreen] = useState("splash");
  const [level, setLevel] = useState(1);
  const [progress, setProgress] = useState(loadProgress);
  const [result, setResult] = useState(null);
  const mission = useMemo(() => getMission(level), [level]);

  const updateLang = (nextLang) => {
    setLang(nextLang);
    localStorage.setItem("kibo-lang", nextLang);
  };

  const openLevel = (nextLevel) => {
    setLevel(nextLevel);
    setResult(null);
    setScreen("gameplay");
  };

  const completeLevel = () => {
    setProgress((current) => {
      const completed = [...new Set([...current.completed, level])];
      const nextProgress = {
        completed,
        unlocked: Math.max(current.unlocked, level + 1)
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProgress));
      return nextProgress;
    });
  };

  return {
    lang,
    setLang: updateLang,
    screen,
    setScreen,
    level,
    setLevel,
    mission,
    progress,
    result,
    setResult,
    openLevel,
    completeLevel
  };
}
