import { Icon } from "@/components/Icon";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="footer-brand" href="#top"><span className="brand-mark">jo<span>.</span></span><span>{profile.name}</span></a>
      <p>{profile.title}<span className="footer-dot">·</span> Made with curiosity.</p>
      <div className="footer-end">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a className="back-to-top" href="#top">Back to top <Icon name="arrow-up" /></a>
      </div>
    </footer>
  );
}
