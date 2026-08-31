import Image from "next/image";
import Link from "next/link";
import { Project } from "@/content/projects";

interface ProjectRowProps { project: Project; reverse?: boolean; }

export function ProjectRow({ project, reverse = false }: ProjectRowProps) {
  return (
    <article className="group border-b border-ink/10 py-14 first:pt-0 md:py-20">
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8">
        <div className={`md:col-span-7 ${reverse ? "md:order-2" : "md:order-1"}`}>
          <Link href={project.caseStudyUrl} className="img-reveal relative block aspect-[16/10] overflow-hidden rounded-sm border border-ink/10 bg-amber-50">
            <Image src={project.coverImage} alt={`${project.name} preview`} fill sizes="(max-width: 768px) 100vw, 60vw" className="object-cover" />
            <span className="absolute right-4 top-4 rounded-sm border border-ink/10 bg-cream-50/90 px-3 py-1 label-mono text-ink-600 backdrop-blur-sm">{project.year}</span>
          </Link>
        </div>
        <div className={`md:col-span-5 ${reverse ? "md:order-1" : "md:order-2"}`}>
          <p className="label-mono text-amber-600">{project.index}</p>
          <h3 className="mt-3 font-sans text-3xl font-medium tracking-tight text-ink md:text-4xl">
            <Link href={project.caseStudyUrl} className="link-underline">{project.name}</Link>
          </h3>
          <p className="mt-4 text-base leading-relaxed text-ink-600">{project.overview}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.categories.map((c) => (
              <span key={c} className="label-mono rounded-sm border border-ink/15 px-2.5 py-1 text-ink-600">{c}</span>
            ))}
          </div>
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-ink-400">
            {project.technologies.slice(0, 5).map((t) => (<span key={t}>{t}</span>))}
          </div>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link href={project.caseStudyUrl} className="link-underline label-mono text-ink">Case Study →</Link>
            {project.githubUrl && (<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="link-underline label-mono text-ink-600">GitHub</a>)}
            {project.demoUrl && (<a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="link-underline label-mono text-ink-600">Live Demo</a>)}
          </div>
        </div>
      </div>
    </article>
  );
}
