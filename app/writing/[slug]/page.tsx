import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { writingEntries, getWritingBySlug } from "@/content/writing";
import { SectionNumber } from "@/components/SectionNumber";

interface Props { params: { slug: string }; }

export function generateStaticParams() {
  return writingEntries.filter((w) => !w.externalUrl).map((w) => ({ slug: w.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const entry = getWritingBySlug(params.slug);
  if (!entry) return {};
  return { title: entry.title, description: entry.description };
}

export default function WritingDetailPage({ params }: Props) {
  const entry = getWritingBySlug(params.slug);
  if (!entry) notFound();
  if (entry.externalUrl) redirect(entry.externalUrl);

  return (
    <div className="pt-32 md:pt-40">
      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <Link href="/writing" className="link-underline label-mono text-ink-600">← All Writing</Link>
          <div className="mt-8 max-w-3xl">
            <SectionNumber number={entry.category.slice(0, 2).toUpperCase()} label={entry.category} />
            <h1 className="mt-6 font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">{entry.title}</h1>
            <div className="mt-6 flex flex-wrap gap-6 font-mono text-sm text-ink-400">
              <span>{entry.date}</span><span>{entry.readTime}</span><span>{entry.topic}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="prose-content max-w-3xl">
            <p className="text-lg leading-relaxed text-ink-600">{entry.description}</p>
            <div className="mt-10 border-t border-ink/10 pt-10">
              <p className="leading-relaxed text-ink-600">[PLACEHOLDER: Full article content goes here. Replace this with the actual writeup, research notes, or article body. This page can also be converted to MDX to support rich formatting, code blocks, and images if you plan to publish long-form technical writing directly on the site.]</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
