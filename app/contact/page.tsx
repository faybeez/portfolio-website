import type { Metadata } from "next";
import { SectionNumber } from "@/components/SectionNumber";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Contact", description: `Get in touch with ${site.name}.` };

export default function ContactPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="border-b border-ink/10 py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="00" label="Contact" />
          <h1 className="mt-8 max-w-3xl font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">
            Get in <span className="font-serif italic text-amber-600">touch</span>.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-600">{site.availability}</p>
        </div>
      </section>
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-3">
            <a href={`mailto:${site.email}`} className="group flex flex-col justify-between bg-cream-50 p-8 transition-colors duration-250 hover:bg-amber-50">
              <p className="label-mono text-ink-400">Email</p><p className="link-underline mt-6 break-all text-lg text-ink">{site.email}</p>
            </a>
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="group flex flex-col justify-between bg-cream-50 p-8 transition-colors duration-250 hover:bg-amber-50">
              <p className="label-mono text-ink-400">LinkedIn</p><p className="link-underline mt-6 text-lg text-ink">Connect on LinkedIn</p>
            </a>
            <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="group flex flex-col justify-between bg-cream-50 p-8 transition-colors duration-250 hover:bg-amber-50">
              <p className="label-mono text-ink-400">GitHub</p><p className="link-underline mt-6 text-lg text-ink">View repositories</p>
            </a>
          </div>
          {/* <p className="mt-10 max-w-xl text-sm text-ink-400">[PLACEHOLDER: A contact form is optional per the spec and not included by default. If you want one, it can be added here using a Server Action or a third-party form handler such as Formspree.]</p> */}
        </div>
      </section>
    </div>
  );
}
