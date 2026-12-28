import Link from "next/link";
import { ProjectCard } from "@/components/ProjectCard";
import { getProject } from "@/data/projects";
import { site } from "@/data/site";
import { asset } from "@/lib/paths";

const featuredSlugs = [
  "urban-path-tracer",
  "vulkan-engine",
  "procedural-noise-textures",
];

export default function Home() {
  const featured = featuredSlugs
    .map((slug) => getProject(slug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <div className="home">
      <section className="home-hero wrap">
        <div className="home-top">
          <p className="home-status mono">
            <span className="status-dot" aria-hidden="true" />
            {site.availability}
          </p>
        </div>

        <h1 className="home-name">
          {site.name.split(" ").map((part, index) => (
            <span className={index > 0 ? "home-name-outline" : undefined} key={part}>
              {part}
            </span>
          ))}
        </h1>

        <div className="home-bottom">
          <p className="home-tagline">{site.tagline}</p>
          <p className="home-intro">{site.intro}</p>
        </div>
      </section>

      <section className="wrap home-proof" aria-label="Featured render">
        <Link className="home-proof-link" href="/projects/urban-path-tracer/">
          <div className="home-proof-media">
            <img
              src={asset("/projects/urban-path-tracer/scene-1.webp")}
              alt="Path-traced procedural urban scene rendered with multi-bounce global illumination"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="home-proof-caption">
            <span className="mono">Featured render</span>
            <span>Urban Scene with Multi-Bounce Path Tracing</span>
            <span aria-hidden="true">↗</span>
          </div>
        </Link>
      </section>

      <section className="wrap home-featured" aria-labelledby="featured-work">
        <div className="section-heading">
          <p className="eyebrow" id="featured-work">Selected work</p>
          <h2>Graphics projects</h2>
        </div>
        <div className="project-grid">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
        <div className="home-featured-more">
          <Link className="button" href="/projects/">
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
