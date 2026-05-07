import { ChevronRight, RotateCcw } from "lucide-react";
import { t } from "../data/i18n.js";
import { Particles } from "./Particles.jsx";

export function ResultOverlay({ lang, result, text, onRetry, onNext }) {
  if (!result) return null;

  return (
    <div className="result-overlay">
      <Particles active={result.success} />
      <div className={result.success ? "result-card success" : "result-card fail"}>
        <h2>{result.success ? t(lang, "success") : t(lang, "fail")}</h2>
        {result.reward && <div className="big-reward">{result.reward.icon}</div>}
        {text && <p className="result-text">{text}</p>}
        <div className="result-actions">
          <button className="secondary-button" type="button" onClick={onRetry}>
            <RotateCcw size={18} />
            {t(lang, "retry")}
          </button>
          {result.success && (
            <button className="primary-button" type="button" onClick={onNext}>
              {t(lang, "next")}
              <ChevronRight size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
