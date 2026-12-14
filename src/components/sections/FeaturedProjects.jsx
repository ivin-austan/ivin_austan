import projects from "../../data/projects";
import SectionHeading from "../SectionHeading";
import { FaArrowUp, FaGithub } from "react-icons/fa";

function ProjectPreview({ project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} project preview`}
        loading="lazy"
        style={{ objectPosition: project.imagePosition || "center" }}
      />
    );
  }

  const initials = project.title
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

  return (
    <div className="project-placeholder">
      <span>{project.category}</span>
      <b>{initials}</b>
    </div>
  );
}

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-media">
        <ProjectPreview project={project} />
      </div>
      <div className="project-body">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.status}</span>
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="chips">
          {project.tech.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        {(project.applink || project.codelink) && (
          <div className="project-links">
            {project.applink && <a href={project.applink} target="_blank" rel="noreferrer">View live <FaArrowUp /></a>}
            {project.codelink && <a href={project.codelink} target="_blank" rel="noreferrer"><FaGithub /> Source code</a>}
          </div>
        )}
      </div>
    </article>
  );
}

export default function FeaturedProjects() {
  return (
    <section id="projects" className="section section-muted">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Featured projects"
          title="Selected enterprise and product work."
          copy="Employer work is described at a safe level and uses anonymized or fictional preview data."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
