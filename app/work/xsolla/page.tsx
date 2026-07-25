import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Xsolla — Case Study | Kamal Hazriq",
  description:
    "How I shipped 28 production landing pages, closed 453 tickets, and led a compliance audit as a Junior Integration Specialist at Xsolla.",
};

const stats = [
  { value: "453 / 453", label: "Tickets closed — 100% closure rate" },
  { value: "28", label: "Production landing pages shipped" },
  { value: "20+", label: "Storefront pages compliance-audited" },
  { value: "11 / 56", label: "Team process-improvement tickets owned" },
];

export default function XsollaCaseStudy() {
  return (
    <article className="py-16 md:py-24">
      <Container>
        <Link
          href="/#experience"
          className="text-sm font-medium text-accent"
        >
          &larr; Back to experience
        </Link>

        <p className="mt-8 text-sm font-medium text-accent">
          Case study — Xsolla
        </p>
        <h1 className="balance mt-2 text-3xl font-semibold tracking-tight text-foreground md:text-5xl">
          Integrating game publishers onto a global commerce platform
        </h1>
        <p className="mt-4 text-muted-foreground">
          Junior Integration Specialist, Partner Network Team · May 2025 – April 2026 · Kuala Lumpur
        </p>

        <div className="glass mt-12 grid grid-cols-2 gap-6 rounded-3xl p-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-semibold text-foreground md:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="prose-content mt-16 space-y-16">
          <Reveal>
            <section>
              <h2 className="text-xl font-semibold text-foreground md:text-2xl">
                Overview
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Xsolla runs Xsolla Mall (x.la), a storefront that connects
                game publishers and influencers with players. For close to a
                year, I worked on the Partner Network team — the group
                responsible for getting new publishers onto the platform and
                keeping the storefront itself compliant and fraud-free. My
                work split roughly three ways: shipping new landing pages,
                monitoring the platform for risk, and fixing the process
                gaps I ran into along the way.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-semibold text-foreground md:text-2xl">
                Shipping the storefront
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                I built and deployed 28 game and influencer landing pages on
                Xsolla Mall, using Next.js and shipping through GitLab
                CI/CD onto GKE. Each page was mine end to end — repository
                setup, framework configuration, frontend build, proxy link
                creation, and coordinating banner and tile assets with
                partners. The titles ranged from AAA releases like KRAFTON&rsquo;s{" "}
                <em>Abyss of Dungeons</em> and Leenzee&rsquo;s{" "}
                <em>WUCHANG: Fallen Feathers</em> — which needed multi-step
                configuration across frontend builds, proxy links, banners,
                payment toggling, and real-time purchase verification — down
                to indie storefronts.
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Day to day, this work showed up as Jira tickets. I was
                assigned 453 over the course of the role, across 7 projects
                spanning page builds, deactivations, priority fixes, and
                fraud escalations — and closed all of them, a 100% closure
                rate with zero tickets left open on my last day.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-semibold text-foreground md:text-2xl">
                Keeping the platform compliant and safe
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                I led a platform-wide cookie compliance audit across 20+
                Xsolla Mall pages, writing automated console-based testing
                scripts to check what was actually firing in the browser.
                The audit caught real violations — Salesforce marketing
                cookies and Microsoft Clarity trackers still firing after a
                user had rejected consent — serious enough that I escalated
                the findings directly to Legal and Engineering.
              </p>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Twice a week, I also reviewed transactions across the
                partner network for fraud — cancelled transactions,
                bot-driven chargeback spamming — covering roughly $33K+ in
                revenue and 4,000+ payments per two-week cycle, escalating
                anything suspicious to the Anti-Fraud team.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-semibold text-foreground md:text-2xl">
                Fixing the process, not just the tickets
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                Outside of assigned work, I owned 11 of the team&rsquo;s 56
                process-improvement tickets — about 20% of everything the
                team shipped in that category. A few examples:
              </p>
              <ul className="mt-4 max-w-2xl space-y-2 text-muted-foreground">
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                  <span>
                    An Excel-based code generator for influencer landing
                    pages, removing a manual step that was a repeated source
                    of duplication errors.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                  <span>
                    Three critical-priority UI prototypes — Game Carousel,
                    Developer Carousel, and Show All Page — built as
                    assessments for new Xsolla Mall features.
                  </span>
                </li>
                <li className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60" />
                  <span>
                    Documentation for hardcoded landing page setup and
                    post-launch update workflows, so the next person
                    wouldn&rsquo;t have to relearn it from scratch.
                  </span>
                </li>
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-semibold text-foreground md:text-2xl">
                Handover
              </h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
                On my last working day, I cleared out everything still
                open — a 41-ticket Mall page-fix backlog and a 19-ticket
                cookie compliance queue included. Every one of the 453
                tickets assigned to me over the year ended up closed.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section>
              <h2 className="text-xl font-semibold text-foreground md:text-2xl">
                Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "Next.js",
                  "GitLab CI/CD",
                  "GKE",
                  "Jira",
                  "Confluence",
                  "Slack",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="glass-chip rounded-full px-3 py-1 text-sm text-muted-foreground transition-transform duration-200 ease-out hover:scale-105"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </Reveal>
        </div>
      </Container>
    </article>
  );
}
