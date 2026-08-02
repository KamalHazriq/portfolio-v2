import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Experience } from "@/components/Experience";
import { ProjectsPreview } from "@/components/ProjectsPreview";
import { Awards } from "@/components/Awards";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Experience />
      <ProjectsPreview />
      <Awards />
      <Skills />
      <Education />
    </>
  );
}
