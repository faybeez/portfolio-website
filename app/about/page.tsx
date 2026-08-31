import type { Metadata } from "next";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { SectionNumber } from "@/components/SectionNumber";

export const metadata: Metadata = { title: "About", description: site.aboutSummary };

export default function AboutPage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="border-b border-ink/10 py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="00" label="About" />
          <h1 className="mt-8 max-w-4xl font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">
            I work at the intersection of <span className="font-serif italic text-amber-600">code</span>, <span className="font-serif italic text-amber-600">security</span>, and <span className="font-serif italic text-amber-600">data</span>.
          </h1>
        </div>
      </section>

      <section className="border-b border-ink/10 py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <p className="label-mono text-amber-600">Summary</p>
              <h2 className="mt-4 font-sans text-3xl font-medium tracking-tight text-ink md:text-4xl">Professional background</h2>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <p className="text-lg leading-relaxed text-ink-600">{site.aboutSummary}</p>
              <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div><p className="label-mono text-ink-400">Specialization</p><p className="mt-2 text-ink-800">Full-Stack Development, Cybersecurity & Network Forensics, Applied Data Science</p></div>
                <div><p className="label-mono text-ink-400">Career interests</p><p className="mt-2 text-ink-800">Secure Software Development, Applied AI for Cybersecurity, User-Centric Interface Design</p></div>
              </div>
                            <div className="mt-10 border-t border-ink/10 pt-8">
                <p className="label-mono text-amber-600">My learning philosophy</p>
                <p className="mt-4 leading-relaxed text-ink-600">The tech landscape is constantly shifting, and I find great excitement in keeping pace with its evolution. Whether it's mastering a new programming language, experimenting with the latest machine learning models, or reading about emerging security vulnerabilities, I view <b>continuous, self-driven learning</b> as a core pillar of my engineering identity. I do not just adapt to new technologies, I actively seek them out.</p>
              </div>
              <div className="mt-10 border-t border-ink/10 pt-8">
                <p className="label-mono text-amber-600">How it connects</p>
                <p className="mt-4 leading-relaxed text-ink-600">My approach is a dynamic cycle of creation, defense, and analysis. For every application I build, I proactively consider its vulnerabilities. Once deployed, I analyze the data it produces to understand user behavior, monitor for security threats, and improve its performance. This integrated loop of building, securing, and measuring is fueled by a constant drive to <b>learn, adapt, and iterate</b>. It ensures the software I create is not only functional but also resilient, modern, and insightful.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section id="skills" className="py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="01" label="Skills & Technologies" />
          <h2 className="mt-8 max-w-2xl font-sans text-display-3 font-medium tracking-tight text-ink">
            A technical <span className="font-serif italic text-amber-600">matrix</span>.
          </h2>
          <div className="mt-14 flex flex-col gap-16">
            {skillGroups.map((group, i) => (
              <div key={group.title} className="grid grid-cols-1 gap-8 border-t border-ink/10 pt-8 md:grid-cols-12">
                <div className="md:col-span-3">
                  <p className="label-mono text-amber-600">{`0${i + 1}`}</p>
                  <h3 className="mt-3 text-xl font-medium text-ink">{group.title}</h3>
                  <p className="mt-2 text-sm text-ink-600">{group.description}</p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:col-span-9 md:grid-cols-4">
                  {group.categories.map((cat) => (
                    <div key={cat.label}>
                      <p className="label-mono mb-3 text-ink-400">{cat.label}</p>
                      <div className="flex flex-col gap-2">
                        {cat.items.map((item) => (<span key={item} className="text-sm text-ink-800">{item}</span>))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  );
}
