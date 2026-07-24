import Link from "next/link";
import { projects } from "@/data/content";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

export function ProjectsPreview() {
  const featured = projects.slice(0, 4);

  return (
    <section id="projects" className="border-t border-border py-20">
      <Container wide>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Projects"
            title="Things I've shipped"
            description="From a global commerce platform to a campus parcel tracker."
          />
          <Link
            href="/projects"
            className="mb-10 inline-flex items-center gap-1 text-sm font-medium text-accent"
          >
            See all projects
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          {featured.map((project, i) => (
            <Reveal key={project.id} delay={i * 60}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
