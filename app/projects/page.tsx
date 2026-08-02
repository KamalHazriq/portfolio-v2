import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/content";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Projects | Kamal Hazriq",
  description:
    "Production work and academic projects — from Xsolla Mall landing pages to a campus parcel-management system.",
};

export default function ProjectsPage() {
  return (
    <div className="py-16 md:py-24">
      <Container wide>
        <Link href="/" className="text-sm font-medium text-accent">
          &larr; Back home
        </Link>
        <h1 className="balance mt-8 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
          Projects
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Production work and academic projects, in one place.
        </p>

        <div className="mt-16 space-y-8">
          {projects.map((project, i) => {
            const isInternal = project.link?.href.startsWith("/");

            return (
              <Reveal key={project.id} delay={i * 40}>
                <article className="glass rounded-2xl p-8 transition-[border-color,box-shadow] duration-300 ease-out hover:border-accent/40 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground">
                        {project.tag}
                      </p>
                      <h2 className="mt-1 text-xl font-semibold text-foreground md:text-2xl">
                        {project.title}
                      </h2>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {project.featured ? (
                        <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                          Featured
                        </span>
                      ) : null}
                      <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-medium text-accent">
                        {project.year}
                      </span>
                    </div>
                  </div>
                  <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                    {project.detail}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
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
                    isInternal ? (
                      <Link
                        href={project.link.href}
                        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent"
                      >
                        {project.link.label}
                        <span aria-hidden="true">&rarr;</span>
                      </Link>
                    ) : (
                      <a
                        href={project.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent"
                      >
                        {project.link.label}
                        <span aria-hidden="true">&rarr;</span>
                      </a>
                    )
                  ) : null}
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </div>
  );
}
