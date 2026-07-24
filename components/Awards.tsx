import { awards } from "@/data/content";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Awards() {
  return (
    <section id="awards" className="border-t border-border py-20">
      <Container>
        <SectionHeading eyebrow="Recognition" title="Awards" />
        <ul className="space-y-8">
          {awards.map((award, i) => (
            <Reveal key={award.title} delay={i * 40}>
              <li className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div>
                  <p className="font-medium text-foreground">{award.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {award.issuer}
                  </p>
                  {award.detail ? (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {award.detail}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 text-sm text-muted-foreground">
                  {award.year}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
