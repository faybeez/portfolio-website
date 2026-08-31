import type { Metadata } from "next";
import { SectionNumber } from "@/components/SectionNumber";
import { ProjectRow } from "@/components/ProjectRow";
import { projects } from "@/content/projects";

export const metadata: Metadata = { title: "Projects", description: "A selection of software development, security research, and data analytics projects." };

export default function ProjectsPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="00" label="Index" />
          <h1 className="mt-8 max-w-3xl font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">
            Selected <span className="font-serif italic text-amber-600">work</span>.
          </h1>
          {/* <p className="mt-6 max-w-xl text-lg text-ink-600">[PLACEHOLDER: short intro describing your project philosophy or focus areas.]</p> */}
        </div>
      </section>
      <section className="py-4 md:py-8">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          {projects.map((project, i) => (<ProjectRow key={project.slug} project={project} reverse={i % 2 === 1} />))}
        </div>
      </section>
    </div>
  );
}
