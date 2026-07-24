import { Hero } from "@/components/Hero";
import { Experience } from "@/components/Experience";
import { ProjectsPreview } from "@/components/ProjectsPreview";
import { Awards } from "@/components/Awards";
import { Skills } from "@/components/Skills";
import { Education } from "@/components/Education";

export default function Home() {
  return (
    <>
      <Hero />
      <Experience />
      <ProjectsPreview />
      <Awards />
      <Skills />
      <Education />
    </>
  );
}
