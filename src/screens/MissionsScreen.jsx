import { LockKeyhole } from "lucide-react";
import { t } from "../data/i18n.js";
import { getMission } from "../data/missions.js";

export function MissionsScreen({ game }) {
  const visibleLevels = Array.from({ length: Math.max(12, game.progress.unlocked + 5) }, (_, index) => index + 1);

  return (
    <section className="missions-screen">
      <header className="screen-header">
        <div>
          <span className="eyebrow">{t(game.lang, "missions")}</span>
          <h1>{t(game.lang, "title")}</h1>
        </div>
        <button className="secondary-button" type="button" onClick={() => game.setScreen("splash")}>
          {game.lang.toUpperCase()}
        </button>
      </header>
      <div className="level-path">
        {visibleLevels.map((level) => {
          const locked = level > game.progress.unlocked;
          const completed = game.progress.completed.includes(level);
          const mission = getMission(level);

          return (
            <button
              className={`level-node ${locked ? "locked" : ""} ${completed ? "completed" : ""}`}
              disabled={locked}
              key={level}
              onClick={() => game.openLevel(level)}
              type="button"
            >
              {locked ? <LockKeyhole size={18} /> : <span>{level}</span>}
              <small>{mission.title[game.lang]}</small>
              <b className={completed ? "node-reward completed" : "node-reward"}>
                {mission.reward.icon}
              </b>
            </button>
          );
        })}
      </div>
    </section>
  );
}
