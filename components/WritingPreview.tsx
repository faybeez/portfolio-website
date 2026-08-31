import Link from "next/link";
import { SectionNumber } from "./SectionNumber";
import { writingEntries } from "@/content/writing";

export function WritingPreview() {
  const items = writingEntries.slice(0, 3);
  return (
    <section className="border-b border-ink/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionNumber number="05" label="Writing" />
            <h2 className="mt-8 font-sans text-display-3 font-medium tracking-tight text-ink">
              Notes &amp; <span className="font-serif italic text-amber-600">research</span>.
            </h2>
          </div>
          <Link href="/writing" className="link-underline label-mono text-ink">All writing →</Link>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-ink/10 bg-ink/10 md:grid-cols-3">
          {items.map((entry) => (
            <Link key={entry.slug} href={entry.externalUrl || `/writing/${entry.slug}`} target={entry.externalUrl ? "_blank" : undefined} rel={entry.externalUrl ? "noopener noreferrer" : undefined} className="group flex flex-col justify-between bg-cream-50 p-7 transition-colors duration-250 hover:bg-amber-50">
              <div>
                <p className="label-mono text-amber-600">{entry.category}</p>
                <h3 className="mt-3 text-lg font-medium leading-snug text-ink">{entry.title}</h3>
                <p className="mt-2 text-sm text-ink-600">{entry.description}</p>
              </div>
              <div className="mt-6 flex items-center justify-between font-mono text-xs text-ink-400">
                <span>{entry.date}</span><span>{entry.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
