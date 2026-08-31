import { site } from "@/content/site";
import { SectionNumber } from "./SectionNumber";

export function ContactSection() {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionNumber number="06" label="Contact" />
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end md:gap-8">
          <div className="md:col-span-8">
            <h2 className="font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">
              Let&rsquo;s talk about <span className="font-serif italic text-amber-600">what&rsquo;s next</span>.
            </h2>
            <p className="mt-6 max-w-lg text-lg text-ink-600">{site.availability}</p>
          </div>
          <div className="flex flex-col gap-4 md:col-span-4 md:items-end">
            <a href={`mailto:${site.email}`} className="link-underline label-mono text-lg text-ink">{site.email}</a>
            <div className="flex gap-6">
              <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="link-underline label-mono text-ink-600">GitHub</a>
              <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline label-mono text-ink-600">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
