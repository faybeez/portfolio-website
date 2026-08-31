import type { Metadata } from "next";
import Link from "next/link";
import { SectionNumber } from "@/components/SectionNumber";
import { writingEntries } from "@/content/writing";

export const metadata: Metadata = { title: "Writing", description: "Technical writing, research notes, and CTF writeups." };

export default function WritingPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="00" label="Index" />
          <h1 className="mt-8 max-w-3xl font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">
            Writing &amp; <span className="font-serif italic text-amber-600">research</span>.
          </h1>
          {/* <p className="mt-6 max-w-xl text-lg text-ink-600">[PLACEHOLDER: short intro describing what you write about — engineering notes, CTF writeups, security research, or data science experiments.]</p> */}
        </div>
      </section>
      <section className="py-4 md:py-8">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="flex flex-col">
            {writingEntries.map((entry) => (
              <Link key={entry.slug} href={entry.externalUrl || `/writing/${entry.slug}`} target={entry.externalUrl ? "_blank" : undefined} rel={entry.externalUrl ? "noopener noreferrer" : undefined} className="group grid grid-cols-1 gap-4 border-t border-ink/10 py-8 transition-colors duration-250 last:border-b hover:bg-amber-50/40 md:grid-cols-12 md:items-center md:gap-8 md:px-4">
                <div className="font-mono text-sm text-ink-400 md:col-span-2">{entry.date}</div>
                <div className="md:col-span-6">
                  <p className="label-mono text-amber-600">{entry.category}</p>
                  <h2 className="link-underline mt-2 text-xl font-medium text-ink">{entry.title}</h2>
                  <p className="mt-2 text-sm text-ink-600">{entry.description}</p>
                </div>
                <div className="font-mono text-xs text-ink-400 md:col-span-2">{entry.topic}</div>
                <div className="font-mono text-xs text-ink-400 md:col-span-2 md:text-right">{entry.readTime}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
