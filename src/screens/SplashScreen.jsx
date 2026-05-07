import { Leaf } from "lucide-react";
import { KiboCharacter } from "../components/KiboCharacter.jsx";
import { t } from "../data/i18n.js";

export function SplashScreen({ game }) {
  return (
    <section className="splash-screen">
      <div className="brand-row">
        <Leaf size={28} />
        <span>{t(game.lang, "subtitle")}</span>
      </div>
      <KiboCharacter />
      <h1>{t(game.lang, "title")}</h1>
      <div className="language-toggle" aria-label={t(game.lang, "language")}>
        <button className={game.lang === "es" ? "active" : ""} type="button" onClick={() => game.setLang("es")}>
          ES
        </button>
        <button className={game.lang === "en" ? "active" : ""} type="button" onClick={() => game.setLang("en")}>
          EN
        </button>
      </div>
      <button className="primary-button large" type="button" onClick={() => game.setScreen("intro")}>
        {t(game.lang, "start")}
      </button>
    </section>
  );
}
