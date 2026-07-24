import { education } from "@/data/content";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section id="education" className="border-t border-border py-20">
      <Container>
        <SectionHeading eyebrow="Background" title="Education" />
        <ul className="space-y-6">
          {education.map((entry) => (
            <li key={entry.program} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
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
          ))}
        </ul>
      </Container>
    </section>
  );
}
