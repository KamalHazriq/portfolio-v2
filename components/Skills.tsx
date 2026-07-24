import Link from "next/link";
import { skills } from "@/data/content";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="border-t border-border py-20">
      <Container>
        <SectionHeading
          eyebrow="Toolkit"
          title="Skills"
          description="What I reach for most, plus the fuller toolkit."
        />
        <div className="flex flex-wrap gap-2">
          {skills.primary.map((skill) => (
            <span
              key={skill}
              className="rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {skills.secondary.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-border px-3.5 py-1.5 text-sm text-muted-foreground"
            >
              {skill}
            </span>
          ))}
        </div>
        <Link
          href="/certificates"
          className="mt-8 inline-flex items-center gap-1 text-sm font-medium text-accent"
        >
          See certifications
          <span aria-hidden="true">&rarr;</span>
        </Link>
      </Container>
    </section>
  );
}
