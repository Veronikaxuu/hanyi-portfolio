import Image from "next/image";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  item: ProjectItem;
}

export default function ProjectCard({ item }: ProjectCardProps) {
  return (
    <article className="project-card group">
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
        <h3 className="project-card__title">{item.title}</h3>
        <div className="project-card__tags">
          {item.tags.map((tag) => (
            <span key={tag} className="project-card__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
