import Link from "next/link";
import type { Project } from "@/data/content";

export function ProjectCard({ project }: { project: Project }) {
  const isInternal = project.link?.href.startsWith("/");

  const content = (
    <>
      <p className="text-sm text-muted-foreground">{project.tag}</p>
      <h3 className="mt-2 text-lg font-semibold text-foreground">
        {project.title}
      </h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">
        {project.summary}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
      {project.link ? (
        <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent">
          {project.link.label}
          <span aria-hidden="true">&rarr;</span>
        </p>
      ) : null}
    </>
  );

  const cardClass =
    "block h-full rounded-2xl border border-border bg-card p-6 transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-accent/50 hover:shadow-[0_2px_12px_rgba(0,0,0,0.04)] active:scale-[0.99]";

  if (!project.link) {
    return <div className={cardClass}>{content}</div>;
  }

  if (isInternal) {
    return (
      <Link href={project.link!.href} className={cardClass}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={project.link.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cardClass}
    >
      {content}
    </a>
  );
}
