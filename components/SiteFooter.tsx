import { site } from "@/data/site";
import { asset } from "@/lib/paths";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-simple">
        <span className="footer-copy">
          © {new Date().getFullYear()} {site.name}
        </span>
        <div className="footer-links">
          <a href={site.links.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={site.links.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={asset(site.resume)} download>
            Resume PDF
          </a>
        </div>
      </div>
    </footer>
  );
}
