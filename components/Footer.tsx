import Link from "next/link";
import { contactCta, site } from "@/data/content";
import { Container } from "./Container";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";

const links = [
  { label: "GitHub", href: site.github },
  { label: "Email", href: `mailto:${site.email}` },
  { label: "LinkedIn", href: site.linkedin },
  { label: "Certificates", href: "/certificates" },
];

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border py-20">
      <Container>
        <Reveal>
          <div className="glass glass-thick rounded-3xl px-6 py-14 text-center md:px-16 md:py-20">
            <h2 className="balance text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
              {contactCta}
            </h2>
            <Magnetic className="mt-8">
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-foreground transition-[opacity,transform] duration-150 ease-out hover:opacity-90 active:scale-[0.97]"
              >
                Get in touch
              </a>
            </Magnetic>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {links.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="transition-colors hover:text-foreground"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <p className="mt-8 text-xs text-muted-foreground">
              © {new Date().getFullYear()} {site.name}
            </p>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
}
