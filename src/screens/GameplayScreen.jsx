import { ArrowLeft } from "lucide-react";
import { useMemo, useState } from "react";
import { ChallengeCard } from "../components/ChallengeCard.jsx";
import { GameWorld } from "../components/GameWorld.jsx";
import { ResultOverlay } from "../components/ResultOverlay.jsx";
import { SpeechBubble } from "../components/SpeechBubble.jsx";
import { t } from "../data/i18n.js";

export function GameplayScreen({ game }) {
  const [challengeIndex, setChallengeIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const challenge = game.mission.challenges[challengeIndex];
  const progressIndex = useMemo(() => {
    return Math.min(challengeIndex, game.mission.path.length - 1);
  }, [challengeIndex, game.mission.path.length]);

  const answerChallenge = (answer) => {
    const correct = answer === challenge.answer;
    setSelected(answer);
    setIsCorrect(correct);

    if (!correct) return;

    window.setTimeout(() => {
      const nextIndex = challengeIndex + 1;
      if (nextIndex >= game.mission.challenges.length) {
        game.completeLevel();
        game.setResult({ success: true, reward: game.mission.reward });
        return;
      }
      setChallengeIndex(nextIndex);
      setSelected(null);
      setIsCorrect(false);
    }, 650);
  };

  return (
    <section className="gameplay-screen">
      <header className="play-header">
        <button className="icon-button" type="button" onClick={() => game.setScreen("missions")} title={t(game.lang, "back")}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <span className="eyebrow">{t(game.lang, "missions")} {game.level}</span>
          <h1>{game.mission.title[game.lang]}</h1>
        </div>
        <span className="energy-pill">
          {t(game.lang, "progress")} {challengeIndex + 1}/{game.mission.challenges.length}
        </span>
      </header>

      <div className="game-layout math-layout">
        <div className="world-column">
          <SpeechBubble>{game.mission.missionText[game.lang]}</SpeechBubble>
          <GameWorld mission={game.mission} progressIndex={progressIndex} />
        </div>

        <aside className="control-panel">
          <ChallengeCard
            challenge={challenge}
            isCorrect={isCorrect}
            lang={game.lang}
            onAnswer={answerChallenge}
            selected={selected}
          />
          <section className="reward-preview">
            <span>{t(game.lang, "reward")}</span>
            <strong>{game.mission.reward.icon}</strong>
            <p>{game.mission.reward[game.lang]}</p>
          </section>
        </aside>
      </div>

      <ResultOverlay
        lang={game.lang}
        result={game.result}
        text={game.mission.completionText[game.lang]}
        onRetry={() => {
          game.setResult(null);
          setChallengeIndex(0);
          setSelected(null);
          setIsCorrect(false);
        }}
        onNext={() => game.openLevel(game.level + 1)}
      />
    </section>
  );
}
