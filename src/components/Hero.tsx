import { GeometricCube } from "@/components/GeometricCube";
import { Icon } from "@/components/Icon";
import { profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section className="hero section-shell" id="top" aria-labelledby="hero-title">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow-dot" /> {profile.title}<span className="eyebrow-divider">/</span> {profile.name}</p>
          <h1 id="hero-title">Building <span className="hero-italic">thoughtful</span> digital experiences.</h1>
          <p className="hero-summary">I&apos;m a software engineer interested in building practical solutions, exploring emerging technologies and turning ideas into useful products.</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projects">View my projects <Icon name="arrow-right" /></a>
            <a className="button button--quiet" href="#contact">Get in touch <Icon name="arrow-up-right" /></a>
          </div>
          <a className="hero-scroll" href="#about"><span className="scroll-line" /> A little more about me</a>
        </div>
        <div className="hero-art" aria-label="A slowly rotating geometric cube inspired by puzzles">
          <GeometricCube />
        </div>
      </div>
      <div className="hero-bottomline" aria-hidden="true">
        <span>CURIOUS BY NATURE</span><span>THOUGHTFUL BY DESIGN</span><span>BUILT FOR THE WEB</span>
      </div>
    </section>
  );
}
