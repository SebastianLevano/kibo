import { Check, X } from "lucide-react";
import { t } from "../data/i18n.js";

export function ChallengeCard({ challenge, lang, selected, isCorrect, onAnswer }) {
  const answered = selected !== null;
  const valueOf = (option) => (typeof option === "object" ? option.value : option);
  const labelOf = (option) => (typeof option === "object" ? option.label[lang] : option);

  return (
    <section className="challenge-card">
      <span className="challenge-kind">{t(lang, `challengeTypes.${challenge.type}`)}</span>
      <h2>{challenge.prompt[lang]}</h2>

      {challenge.visual && (
        <div className="challenge-visual" aria-hidden="true">
          {challenge.visual.map((item, index) => (
            <span className={item === "?" || item === "+" ? "symbol" : ""} key={`${item}-${index}`}>
              {item}
            </span>
          ))}
        </div>
      )}

      {challenge.visualGroups && (
        <div className="visual-groups" aria-hidden="true">
          {challenge.visualGroups.map((group, groupIndex) => (
            <div className="visual-group" key={groupIndex}>
              <strong>{group.label[lang]}</strong>
              {group.items.map((item, index) => (
                <span key={`${item}-${index}`}>{item}</span>
              ))}
            </div>
          ))}
        </div>
      )}

      <div className="answer-grid">
        {challenge.options.map((option) => {
          const value = valueOf(option);
          const active = selected === value;
          const optionCorrect = active && isCorrect;
          const optionWrong = active && answered && !isCorrect;

          return (
            <button
              className={`answer-button ${optionCorrect ? "correct" : ""} ${optionWrong ? "wrong" : ""}`}
              disabled={answered && isCorrect}
              key={value}
              onClick={() => onAnswer(value)}
              type="button"
            >
              <span>{labelOf(option)}</span>
              {optionCorrect && <Check size={22} />}
              {optionWrong && <X size={22} />}
            </button>
          );
        })}
      </div>

      {answered && (
        <p className={isCorrect ? "feedback good" : "feedback try"}>
          {isCorrect ? t(lang, "correct") : t(lang, "tryAnother")}
        </p>
      )}
    </section>
  );
}
