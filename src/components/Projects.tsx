import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/data/portfolio";

export function Projects() {
  return (
    <section className="content-section projects-section section-shell" id="projects" aria-labelledby="projects-title">
      <SectionHeading index="03" eyebrow="Selected work" title="A few things I have built." description="A selection of real projects, each made to solve a different need." titleId="projects-title" />
      <div className="projects-grid">
        {projects.map((project) => (
          <article className={`project-card${project.featured ? " project-card--featured" : ""}`} key={project.slug}>
            <a
              className="project-visual"
              href={project.liveUrl ?? project.githubUrl ?? "#projects"}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${project.title}${project.liveUrl ? " website" : " GitHub repository"}`}
              tabIndex={project.liveUrl || project.githubUrl ? 0 : -1}
            >
              <img src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
              <span className="project-visual-label">{project.liveUrl ? "LIVE PROJECT" : "PROJECT PREVIEW"}</span>
              <span className="project-visual-action"><Icon name="arrow-up-right" /></span>
            </a>
            <div className="project-info">
              <div className="project-topline"><span>PROJECT {project.number}</span><span className="project-rule" /></div>
              <div className="project-heading-row">
                <h3>{project.title}</h3>
                <div className="project-links">
                  {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title} live website`} title="Live website"><Icon name="arrow-up-right" /></a> : null}
                  {project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} title="GitHub repository"><Icon name="github" /></a> : null}
                </div>
              </div>
              <p className="project-description">{project.description}</p>
              <ul className="tech-list" aria-label={`${project.title} technologies`}>
                {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
