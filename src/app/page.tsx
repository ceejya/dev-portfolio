import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { Projects } from "@/components/Projects";
import { Technology } from "@/components/Technology";

export default function HomePage() {
  return (
    <>
      <Navigation />
      <main id="main">
        <Hero />
        <div className="page-divider" />
        <About />
        <Experience />
        <Projects />
        <Technology />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
