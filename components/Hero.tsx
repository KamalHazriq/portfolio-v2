import { about, site } from "@/data/content";
import { Container } from "./Container";

export function Hero() {
  return (
    <section id="about" className="pt-20 pb-16 md:pt-28 md:pb-24">
      <Container>
        <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-sm text-muted-foreground">
          {site.role}
          <span className="text-border">·</span>
          {site.subRole}
        </p>
        <h1 className="balance text-4xl font-semibold tracking-tight text-foreground md:text-6xl">
          Hi, I&rsquo;m Kamal
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
          {about.intro}
        </p>
        <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
          {about.body}
        </p>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground/80">
          {about.aside}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={site.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.97]"
          >
            View résumé
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-[background-color,transform] duration-150 ease-out hover:bg-muted active:scale-[0.97]"
          >
            GitHub
          </a>
        </div>
        <p className="mt-8 text-sm text-muted-foreground">{site.location}</p>
      </Container>
    </section>
  );
}
