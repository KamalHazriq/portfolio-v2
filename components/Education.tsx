import { education } from "@/data/content";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <section id="education" className="border-t border-border py-20">
      <Container>
        <SectionHeading eyebrow="Background" title="Education" />
        <ul className="space-y-4">
          {education.map((entry, i) => (
            <Reveal key={entry.program} delay={i * 40}>
              <li className="glass flex flex-col gap-1 rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 ease-out hover:border-accent/40 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div>
                  <p className="font-medium text-foreground">{entry.program}</p>
                  <p className="text-sm text-muted-foreground">{entry.school}</p>
                  {entry.detail ? (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {entry.detail}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 text-sm text-muted-foreground">
                  {entry.period}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
