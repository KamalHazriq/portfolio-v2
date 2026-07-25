import { awards } from "@/data/content";
import { Container } from "./Container";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Awards() {
  return (
    <section id="awards" className="border-t border-border py-20">
      <Container wide>
        <SectionHeading eyebrow="Recognition" title="Awards" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {awards.map((award, i) => (
            <Reveal key={award.title} delay={i * 40} className="h-full">
              <li className="glass group h-full rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 ease-out hover:border-accent/40 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)]">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-medium text-foreground">{award.title}</p>
                  <span className="shrink-0 rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent transition-transform duration-300 ease-out group-hover:scale-110">
                    {award.year}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {award.issuer}
                </p>
                {award.detail ? (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {award.detail}
                  </p>
                ) : null}
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
