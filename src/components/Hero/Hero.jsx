import { useTranslation } from "react-i18next";
import { heroStack } from "../../data";
import "./Hero.css";

function Hero() {
  const { t, i18n } = useTranslation();
  const text = "EXPLORE";

  return (
    <section id="hero">
      <div className="container">
        <div className="hero-slogan hero-slogan-desktop">
          <span>
            MAKE THING
            <span className="s-wrapper">
              S
              <span className="hero-comment-stack">
                <span className="hero-comment">
                  <p className="hidden">.</p>
                  <p>{t("hero.comment.comment1")}</p>
                  <p>{t("hero.comment.comment2")}</p>
                </span>

                <ul className="hero-stack">
                  {heroStack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </span>
            </span>
          </span>
          WORK
        </div>

        <div className="hero-slogan-mobile">
          <span>MAKE</span>
          <span className="hero-mobile-things">THINGS</span>
          <span>WORK</span>
        </div>

        <div>
          <img src="/inperf.svg" alt="" className="hero-mark" />
        </div>

        <div className="hero-content">
          <h1>
            {t("hero.greeting")}
            <span className="hero-name">{t("hero.name")}</span>
          </h1>

          <p className="hero-description">{t("hero.description")}</p>

          <div className="hero-actions">
            <a href="#projects" id="show-projects">
              {t("hero.actions.projects")}
            </a>

            <a
              href={i18n.language === "ru" ? "cv_rus.pdf" : "cv_eng.pdf"}
              className="btn-underline"
              download
            >
              {t("hero.actions.resume")}
            </a>
          </div>
        </div>

        <div className="scroll">
          {text.split("").map((letter, index) => (
            <a href="#about" key={index}>
              {letter}
            </a>
          ))}
        </div>

        <div className="arrow">
          <div className="arrow-line" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
