import Link from "next/link";
import { SectionNumber } from "./SectionNumber";
import { site } from "@/content/site";

export function AboutSection() {
  return (
    <section id="about" className="border-b border-ink/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionNumber number="02" label="About" />
        <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <h2 className="font-sans text-display-3 font-medium leading-[1.05] tracking-tight text-ink">
              Where code, <span className="font-serif italic text-amber-600">security</span>, and data <span className="font-serif italic text-amber-600">converge</span>.
            </h2>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <p className="text-lg leading-relaxed text-ink-600">{site.aboutSummary}</p>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div className="border-t border-ink/15 pt-4"><p className="label-mono text-amber-600">Build</p><p className="mt-1 text-sm text-ink-800">Software Development</p></div>
              <div className="border-t border-ink/15 pt-4"><p className="label-mono text-amber-600">Break</p><p className="mt-1 text-sm text-ink-800">Computer Security</p></div>
              <div className="border-t border-ink/15 pt-4"><p className="label-mono text-amber-600">Read</p><p className="mt-1 text-sm text-ink-800">Data Analytics</p></div>
            </div>
            <Link href="/about" className="link-underline label-mono mt-10 inline-block text-ink">More about my background →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
