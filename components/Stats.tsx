import { stats } from "@/data/content";
import { Container } from "./Container";
import { Reveal } from "./Reveal";
import { AnimatedCounter } from "./AnimatedCounter";

export function Stats() {
  return (
    <section className="border-t border-border py-16">
      <Container wide>
        <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 md:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 60}>
              <div className="text-center">
                <p className="text-3xl font-semibold text-foreground md:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
