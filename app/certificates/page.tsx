import type { Metadata } from "next";
import Link from "next/link";
import { certificates } from "@/data/content";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Certificates | Kamal Hazriq",
  description: "Certifications and coursework, grouped for signal over noise.",
};

export default function CertificatesPage() {
  return (
    <div className="py-16 md:py-24">
      <Container>
        <Link href="/" className="text-sm font-medium text-accent">
          &larr; Back home
        </Link>
        <h1 className="balance mt-8 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
          Certificates
        </h1>
        <p className="mt-4 max-w-xl text-muted-foreground">
          A grouped list — a few related short courses are combined into one
          line rather than listed individually.
        </p>

        <ul className="mt-16 space-y-4">
          {certificates.map((cert, i) => (
            <Reveal key={cert.title} delay={i * 40}>
              <li className="glass flex flex-col gap-1 rounded-2xl p-6 transition-[border-color,box-shadow] duration-300 ease-out hover:border-accent/40 hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <div>
                  <p className="font-medium text-foreground">{cert.title}</p>
                  <p className="text-sm text-muted-foreground">
                    {cert.issuer}
                  </p>
                  {cert.detail ? (
                    <p className="mt-1 text-sm text-muted-foreground">
                      {cert.detail}
                    </p>
                  ) : null}
                </div>
                <p className="shrink-0 text-sm text-muted-foreground">
                  {cert.period}
                </p>
              </li>
            </Reveal>
          ))}
        </ul>
      </Container>
    </div>
  );
}
