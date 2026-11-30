import { SectionHeading } from "@/components/SectionHeading";
import { skills } from "@/data/portfolio";

export function Technology() {
  return (
    <section className="content-section technology-section section-shell" id="technology" aria-labelledby="technology-title">
      <SectionHeading index="04" eyebrow="Tools I work with" title="A practical toolkit." description="Technologies I have worked with and am comfortable discussing." titleId="technology-title" />
      <div className="skills-grid">
        {skills.map((group, index) => (
          <div className="skill-group" key={group.category}>
            <div className="skill-group-head"><span>0{index + 1}</span><h3>{group.category}</h3></div>
            <ul>
              {group.items.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
