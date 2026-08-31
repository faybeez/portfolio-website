import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProjectBySlug } from "@/content/projects";
import { SectionNumber } from "@/components/SectionNumber";

interface Props { params: { slug: string }; }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: project.name, description: project.overview,
    openGraph: { title: project.name, description: project.overview, images: [{ url: project.coverImage }] },
  };
}

export default function ProjectDetailPage({ params }: Props) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const sections = [
    { label: "Overview", body: project.overview },
    { label: "Problem", body: project.problem },
    { label: "Technical Approach", body: project.technicalApproach },
    { label: "Architecture / Workflow", body: project.architecture },
    { label: "Implementation", body: project.implementation },
    { label: "Challenges", body: project.challenges },
    { label: "Results", body: project.results },
    { label: "Lessons Learned", body: project.lessonsLearned },
  ];

  return (
    <div className="pt-32 md:pt-40">
      <section className="border-b border-ink/10 pb-12 pt-4 md:pb-16">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Link href="/projects" className="link-underline label-mono text-ink-600">← All Projects</Link>
          <div className="mt-8 flex flex-wrap items-start justify-between gap-8">
            <div className="max-w-3xl">
              <p className="label-mono text-amber-600">{project.index} / {project.year}</p>
              <h1 className="mt-4 font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">{project.name}</h1>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.categories.map((c) => (<span key={c} className="label-mono rounded-sm border border-ink/15 px-2.5 py-1 text-ink-600">{c}</span>))}
              </div>
            </div>
            <div className="flex flex-col gap-3 font-mono text-sm">
              <div><p className="label-mono text-ink-400">Role</p><p className="text-ink-800">{project.role}</p></div>
              <div className="flex gap-5 pt-2">
                {project.githubUrl && (<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">GitHub</a>)}
                {project.demoUrl && (<a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="link-underline text-ink">Live Demo</a>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 py-10 md:py-14">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-sm border border-ink/10 bg-amber-50">
            <Image src={project.coverImage} alt={`${project.name} cover`} fill sizes="100vw" className="object-cover" priority />
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3"><p className="label-mono text-amber-600">Objectives</p></div>
            <div className="md:col-span-9">
              <ul className="flex flex-col gap-3">
                {project.objectives.map((o, i) => (<li key={i} className="flex gap-4 border-t border-ink/10 pt-3 text-ink-800"><span className="font-mono text-sm text-ink-400">{String(i + 1).padStart(2, "0")}</span>{o}</li>))}
              </ul>
            </div>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-3"><p className="label-mono text-amber-600">Contributions</p></div>
            <div className="md:col-span-9">
              <ul className="flex flex-col gap-3">
                {project.contributions.map((c, i) => (<li key={i} className="flex gap-4 border-t border-ink/10 pt-3 text-ink-800"><span className="font-mono text-sm text-ink-400">{String(i + 1).padStart(2, "0")}</span>{c}</li>))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="flex flex-col gap-14">
            {sections.map((s, i) => (
              <div key={s.label} className="grid grid-cols-1 gap-8 border-t border-ink/10 pt-8 md:grid-cols-12">
                <div className="md:col-span-3"><p className="label-mono text-ink-400">{String(i + 1).padStart(2, "0")}</p><h2 className="mt-2 text-xl font-medium text-ink">{s.label}</h2></div>
                <div className="md:col-span-8 md:col-start-5"><p className="leading-relaxed text-ink-600">{s.body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {project.gallery.length > 0 && (
        <section className="border-b border-ink/10 py-16 md:py-20">
          <div className="mx-auto max-w-[1600px] px-6 md:px-10">
            <SectionNumber number="09" label="Visuals" />
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.gallery.map((img, i) => (
                <div key={i} className="img-reveal relative aspect-[4/3] overflow-hidden rounded-sm border border-ink/10 bg-amber-50">
                  <Image src={img} alt={`${project.name} screenshot ${i + 1}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <p className="label-mono mb-4 text-ink-400">Technologies</p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((t) => (<span key={t} className="rounded-sm border border-ink/15 px-3 py-1.5 text-sm text-ink-800">{t}</span>))}
          </div>
        </div>
      </section>
    </div>
  );
}
