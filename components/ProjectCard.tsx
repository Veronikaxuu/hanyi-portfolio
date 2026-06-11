import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  item: ProjectItem;
}

function ProjectCardContent({ item }: ProjectCardProps) {
  return (
    <>
      <div className="project-card__media">
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div className="project-card__media-overlay" aria-hidden />
      </div>

      <div className="project-card__body">
        <h3
          className={[
            "project-card__title",
            item.titleUrl ? "project-card__title--split" : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          {item.titleUrl ? (
            <>
              <span className="project-card__title-main">
                {item.titleMain ?? item.title}
              </span>
              <span className="project-card__title-url">{item.titleUrl}</span>
            </>
          ) : (
            item.title
          )}
        </h3>
        <div className="project-card__tags">
          {item.tags.map((tag) => (
            <span key={tag} className="project-card__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </>
  );
}

export default function ProjectCard({ item }: ProjectCardProps) {
  if (item.link) {
    return (
      <a
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Open Vibe Coding SEO Content Agent Web App"
        className="project-card project-card--linked group"
      >
        <ProjectCardContent item={item} />
      </a>
    );
  }

  return (
    <article className="project-card group">
      <ProjectCardContent item={item} />
    </article>
  );
}
