import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section className="content-section experience-section section-shell" id="experience" aria-labelledby="experience-title">
      <SectionHeading index="02" eyebrow="Where I have worked" title="Experience." description="A growing professional journey, shaped by curiosity and practice." titleId="experience-title" />
      <div className="experience-list">
        {experience.map((item) => (
          <article className="experience-entry" key={`${item.company}-${item.period}`}>
            <div className="experience-period">{item.period}</div>
            <div className="experience-marker" aria-hidden="true"><span /></div>
            <div className="experience-detail">
              <p className="experience-type">{item.type}</p>
              <h3>{item.role}</h3>
              <p className="experience-company">{item.company}</p>
            </div>
            <span className="experience-index">01</span>
          </article>
        ))}
      </div>
    </section>
  );
}
