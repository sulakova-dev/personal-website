import { useTranslation } from "react-i18next";
import { projects } from "../../data.js";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./ProjectCarousel.css";

function ProjectCard({ project }) {
  const { t } = useTranslation();

  return (
    <div className="project-card">
      <div className="project-card-header">
        <h4>{t(project.titleKey)}</h4>

        <div className="project-card-links project-card-links-desktop">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Live Demo"
          >
            <FaExternalLinkAlt />
          </a>
        </div>
      </div>

      <p>{t(project.descriptionKey)}</p>

      <ul className="project-card-stack">
        {project.stack.map((stack) => (
          <li key={stack}>{stack}</li>
        ))}
      </ul>

      <div className="project-card-actions-mobile">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-button"
        >
          <FaGithub />
          <span>GitHub</span>
        </a>

        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card-button"
        >
          <FaExternalLinkAlt />
          <span>Live Demo</span>
        </a>
      </div>
    </div>
  );
}

function ProjectCarousel() {
  const { t } = useTranslation();

  return (
    <div className="project-carousel-wrapper">
      <h3 className="project-carousel-title">
        {t("projects.other.title")}
      </h3>

      <div className="project-carousel">
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}

export default ProjectCarousel;