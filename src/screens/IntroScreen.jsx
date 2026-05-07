import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { KiboCharacter } from "../components/KiboCharacter.jsx";
import { SpeechBubble } from "../components/SpeechBubble.jsx";
import { STRINGS, t } from "../data/i18n.js";

export function IntroScreen({ game }) {
  const [slide, setSlide] = useState(0);
  const lines = STRINGS[game.lang].intro;
  const last = slide === lines.length - 1;

  return (
    <section className="intro-screen">
      <KiboCharacter mood={slide === 1 ? "worried" : "happy"} />
      <SpeechBubble>{lines[slide]}</SpeechBubble>
      <div className="intro-dots">
        {lines.map((line, index) => (
          <span className={index === slide ? "active" : ""} key={line} />
        ))}
      </div>
      <button
        className="primary-button"
        type="button"
        onClick={() => {
          if (last) game.setScreen("missions");
          else setSlide((current) => current + 1);
        }}
      >
        {last ? t(game.lang, "play") : t(game.lang, "continue")}
        <ChevronRight size={18} />
      </button>
    </section>
  );
}
