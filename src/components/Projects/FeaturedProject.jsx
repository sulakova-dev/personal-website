import { useTranslation } from "react-i18next";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import { featuredProject } from "../../data";
import "./FeaturedProject.css";

function FeaturedProject() {
  const { t } = useTranslation();

  return (
    <>
      <span className="featured-project-label">
        {t("projects.featured.label")}
      </span>

      <article className="featured-project">
        <div className="app-preview">
          <div className="app-preview-header">
            <span />
            <span />
            <span />
          </div>

          <img
            src={featuredProject.image}
            alt={featuredProject.imageAlt}
          />
        </div>

        <div className="featured-project-card">
          <img src="/star.png" alt="star" id="star" />

          <h3>{t("projects.featured.title")}</h3>

          <h4 className="featured-project-subtitle">
            {t("projects.featured.subtitle")}
          </h4>

          <p className="featured-project-description">
            {t("projects.featured.description")}
          </p>

          <ul className="featured-project-stack">
            {featuredProject.stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="featured-project-links">
            <a
              href={featuredProject.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <FaGithub />
              GitHub
            </a>

            <a
              href={featuredProject.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              <FaExternalLinkAlt />
              Live Demo
            </a>
          </div>
        </div>
      </article>
    </>
  );
}

export default FeaturedProject;