import { Trans, useTranslation } from "react-i18next";
import "./About.css";

function About() {
  const { t } = useTranslation();

  return (
    <section id="about">
      <div className="container">
        <div className="about-wrapper">
          <div className="about-text">
            <p id="num1">01</p>

            <div className="about-header">
              <h2>{t("about.title")}</h2>
            </div>

            <div className="about-paragraphs">
              <p>
                <Trans i18nKey="about.intro" />
              </p>

              <p>
                <Trans i18nKey="about.experience" />
              </p>

              <div id="philosophy">
                <p>
                  <Trans i18nKey="about.philosophy" />
                </p>
              </div>
            </div>
          </div>

          <div className="photo-wrapper">
            <img src="/me.png" alt="Sentyabrina" className="main-photo" />
            <img src="/star.png" alt="star" className="star-icon" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;