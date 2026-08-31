import Image from "next/image";
import Link from "next/link";
import { SectionNumber } from "./SectionNumber";
import { experience } from "@/content/experience";

export function ExperiencePreview() {
  const items = experience.slice(0, 3);
  return (
    <section className="border-b border-ink/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionNumber number="04" label="Experience" />
            <h2 className="mt-8 font-sans text-display-3 font-medium tracking-tight text-ink">
              Professional <span className="font-serif italic text-amber-600">timeline</span>.
            </h2>
          </div>
          <Link href="/experience" className="link-underline label-mono text-ink">Full experience →</Link>
        </div>
        <div className="mt-14 flex flex-col">
          {items.map((item, i) => (
            <div key={`${item.company}-${i}`} className="grid grid-cols-1 gap-4 border-t border-ink/10 py-8 md:grid-cols-12 md:items-center md:gap-8">
              <div className="font-mono text-sm text-ink-400 md:col-span-2">{item.duration}</div>
              <div className="flex items-center gap-3 md:col-span-4">
                {item.logo && (
                  <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-sm border border-ink/10 bg-cream-50">
                    <Image src={item.logo} alt={`${item.company} logo`} fill sizes="36px" className="object-contain p-1" />
                  </div>
                )}
                <div>
                  <p className="text-lg font-medium text-ink">{item.title}</p>
                  <p className="text-sm text-ink-600">{item.company}</p>
                </div>
              </div>
              <div className="md:col-span-4"><p className="text-sm text-ink-600">{item.achievements[0]}</p></div>
              <div className="flex flex-wrap gap-1.5 md:col-span-2 md:justify-end">
                {item.technologies.slice(0, 3).map((t) => (<span key={t} className="label-mono rounded-sm border border-ink/15 px-2 py-1 text-ink-600">{t}</span>))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
