import Link from "next/link";
import { experience } from "@/data/content";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Experience() {
  return (
    <section id="experience" className="border-t border-border py-20">
      <Container>
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked"
          description="Most recent first."
        />
        <div className="space-y-14">
          {experience.map((entry, i) => (
            <Reveal key={entry.id} delay={i * 60}>
              <article className="glass grid gap-2 rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 ease-out hover:border-accent/40 hover:shadow-[0_2px_20px_rgba(0,0,0,0.06)] md:grid-cols-[200px_1fr] md:gap-8 md:p-8">
                <div className="text-sm text-muted-foreground">
                  <p>{entry.period}</p>
                  <p className="mt-1">{entry.location}</p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {entry.title}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {entry.org}
                    {entry.team ? ` — ${entry.team}` : ""}
                  </p>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {entry.summary}
                  </p>
                  {entry.bullets ? (
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted-foreground">
                      {entry.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {entry.link ? (
                    <Link
                      href={entry.link.href}
                      className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-accent"
                    >
                      {entry.link.label}
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
