import { useTranslation } from "react-i18next";
import FeaturedProject from "./FeaturedProject";
import ProjectCarousel from "./ProjectCarousel";
import "./Projects.css";

function Projects() {
  const { t } = useTranslation();
  return (
    <section id="projects">
      <div className="container">
           <p id="num">02</p>
        <h2 id="featured-project">{t("projects.title")}</h2>
        <FeaturedProject />
        <ProjectCarousel />
      </div>
    </section>
  );
}

export default Projects;
