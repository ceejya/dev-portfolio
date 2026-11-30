import { Icon } from "@/components/Icon";
import { SectionHeading } from "@/components/SectionHeading";
import { ContactForm } from "@/components/ContactForm";
import { profile } from "@/data/portfolio";

export function Contact() {
  return (
    <section className="content-section contact-section section-shell" id="contact" aria-labelledby="contact-title">
      <SectionHeading index="05" eyebrow="Say hello" title="Let’s make something useful." description="Have a project, an opportunity or an interesting idea to talk through? I’d be glad to hear from you." titleId="contact-title" />
      <div className="contact-layout">
        <div className="contact-intro">
          <span className="contact-orbit" aria-hidden="true"><Icon name="spark" /></span>
          <p className="contact-kicker">A good conversation can start anywhere.</p>
          <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}<Icon name="arrow-up-right" /></a>
          <p className="contact-direct-note">Prefer email? You can write to me directly.</p>
        </div>
        <ContactForm />
      </div>
      <div className="social-links" aria-label="Social profiles">
        <a href={profile.github} target="_blank" rel="noreferrer"><Icon name="github" /> GitHub <Icon name="arrow-up-right" /></a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn <Icon name="arrow-up-right" /></a>
      </div>
    </section>
  );
}
