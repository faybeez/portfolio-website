import Link from "next/link";
import { SectionNumber } from "./SectionNumber";
import { ProjectRow } from "./ProjectRow";
import { getFeaturedProjects } from "@/content/projects";

export function FeaturedProjectsSection() {
  const featured = getFeaturedProjects();
  return (
    <section id="work" className="border-b border-ink/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionNumber number="01" label="Selected Work" />
            <h2 className="mt-8 font-sans text-display-3 font-medium tracking-tight text-ink">
              Featured <span className="font-serif italic text-amber-600">projects</span>.
            </h2>
          </div>
          <Link href="/projects" className="link-underline label-mono text-ink">View all projects →</Link>
        </div>
        <div className="mt-14">
          {featured.map((project, i) => (<ProjectRow key={project.slug} project={project} reverse={i % 2 === 1} />))}
        </div>
      </div>
    </section>
  );
}
