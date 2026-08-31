import { SectionNumber } from "./SectionNumber";
import { skillGroups } from "@/content/skills";

export function ExpertiseSection() {
  return (
    <section id="skills" className="border-b border-ink/10 py-20 md:py-28">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <SectionNumber number="03" label="Areas of Expertise" />
        <h2 className="mt-8 max-w-2xl font-sans text-display-3 font-medium tracking-tight text-ink">
          Four disciplines, <span className="font-serif italic text-amber-600">one practice</span>.
        </h2>
        <div className="mt-14 grid grid-cols-1 divide-y divide-ink/10 border-t border-ink/10 md:grid-cols-4 md:divide-x md:divide-y-0">
          {skillGroups.map((group, i) => (
            <div key={group.title} className="py-8 md:px-6 md:py-0 md:pt-8 first:md:pl-0">
              <p className="label-mono text-amber-600">{`0${i + 1}`}</p>
              <h3 className="mt-3 text-lg font-medium text-ink">{group.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{group.description}</p>
              <div className="mt-6 flex flex-col gap-5">
                {group.categories.map((cat) => (
                  <div key={cat.label}>
                    <p className="label-mono mb-2 text-ink-400">{cat.label}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {cat.items.map((item) => (
                        <span key={item} className="rounded-sm border border-ink/15 px-2 py-1 text-xs text-ink-800 transition-colors duration-250 hover:border-amber-400 hover:bg-amber-50">{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
