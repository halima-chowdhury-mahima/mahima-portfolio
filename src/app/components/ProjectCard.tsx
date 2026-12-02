
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Layers3 } from "lucide-react";
import type { Project } from "../lib/data";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="project-card">
      <Link
        className="project-image"
        href={`/projects/${project.slug}`}
        aria-label={`View ${project.title} details`}
      >
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          sizes="(max-width: 700px) 100vw, 33vw"
        />

        <span className="image-arrow">
          <ArrowUpRight size={19} />
        </span>
      </Link>

      <div className="project-content">
        <div className="project-meta">
          <span>
            <Layers3 size={14} /> Featured Project
          </span>

          <span className="status-dot">Live</span>
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="tag-list">
          {project.technologies.slice(0, 3).map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <Link
          className="text-link"
          href={project.liveLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          View Live Project <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}
