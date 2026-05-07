import { THEMES } from "../data/catalogs.js";
import { KiboCharacter } from "./KiboCharacter.jsx";

export function GameWorld({ mission, progressIndex }) {
  const theme = THEMES[mission.theme];
  const size = Math.max(4, Math.max(...mission.path.map((cell) => Math.max(cell.x, cell.y))) + 1);
  const position = mission.path[Math.min(progressIndex, mission.path.length - 1)] ?? mission.path[0];
  const pathKeys = new Set(mission.path.map((cell) => `${cell.x},${cell.y}`));

  return (
    <section className="world-frame" style={{ "--theme": theme.accent, background: theme.sky }}>
      <div
        className="game-grid"
        style={{
          "--size": size,
          backgroundColor: theme.ground
        }}
      >
        {Array.from({ length: size * size }).map((_, index) => {
          const x = index % size;
          const y = Math.floor(index / size);
          const key = `${x},${y}`;
          const pathIndex = mission.path.findIndex((cell) => cell.x === x && cell.y === y);
          const isPath = pathKeys.has(key);
          const isDone = pathIndex >= 0 && pathIndex < progressIndex;
          const isGoal = pathIndex === mission.path.length - 1;
          const isKibo = position.x === x && position.y === y;

          return (
            <div className={`grid-cell ${isPath ? "path-cell" : ""} ${isDone ? "done" : ""}`} key={key}>
              {isGoal && <span className="goal-mark" />}
              {isPath && !isKibo && !isGoal && <span className="path-dot">{isDone ? "🌼" : "●"}</span>}
              {isGoal && <span className="reward-token">{mission.reward.icon}</span>}
              {isKibo && <KiboCharacter tiny />}
            </div>
          );
        })}
      </div>
    </section>
  );
}
