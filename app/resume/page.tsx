import type { Metadata } from "next";
import { SectionNumber } from "@/components/SectionNumber";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Resume", description: `View or download ${site.name}'s resume.` };

export default function ResumePage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="00" label="Resume" />
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <h1 className="max-w-2xl font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">
              Resume &amp; <span className="font-serif italic text-amber-600">credentials</span>.
            </h1>
            <div className="flex flex-wrap gap-4">
              <a href={site.resume.viewUrl} target="_blank" rel="noopener noreferrer" className="label-mono rounded-sm border border-ink/20 px-5 py-3 text-ink transition-colors duration-250 hover:border-amber-500 hover:bg-amber-50">View Resume</a>
              <a href={site.resume.downloadUrl} download className="group relative overflow-hidden rounded-sm bg-ink px-5 py-3 text-sm font-medium text-cream-50">
                <span className="relative z-10">Download PDF</span>
                <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-amber-500 transition-transform duration-400 ease-out group-hover:scale-x-100" />
              </a>
            </div>
          </div>
          <p className="mt-6 max-w-xl text-sm text-ink-400">[PLACEHOLDER: Replace /public/resume.pdf with your real resume file. This page links directly to that file for both the &ldquo;View&rdquo; and &ldquo;Download&rdquo; actions.]</p>
        </div>
      </section>
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="relative aspect-[8.5/11] max-w-3xl overflow-hidden rounded-sm border border-ink/10 bg-cream-100">
            <iframe src={site.resume.viewUrl} title="Resume preview" className="h-full w-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
