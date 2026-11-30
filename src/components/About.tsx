import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { biography, profile } from "@/data/portfolio";

export function About() {
  return (
    <section className="content-section about-section section-shell" id="about" aria-labelledby="about-title">
      <SectionHeading index="01" eyebrow="A bit about me" title="Curiosity is part of the craft." titleId="about-title" />
      <div className="about-layout">
        <div className="about-copy">
          {biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <aside className="education-card" aria-label="Education">
          <span className="card-overline">A little context</span>
          <div className="education-mark" aria-hidden="true">CU<span>.</span></div>
          <div>
            <span className="education-label">Education</span>
            <h3>{profile.education.institution}</h3>
            <p>{profile.education.program}</p>
          </div>
          <span className="education-rule" />
          <p className="education-note">Always learning, in and out of the classroom.</p>
          <a className="cv-link" href="/John-Ojasanya-CV.pdf" download="John-Ojasanya-CV.pdf">Download my CV <Icon name="download" /></a>
        </aside>
      </div>
    </section>
  );
}
