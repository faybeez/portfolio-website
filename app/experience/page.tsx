import type { Metadata } from "next";
import Image from "next/image";
import { SectionNumber } from "@/components/SectionNumber";
import { experience, education, certifications } from "@/content/experience";
import { extracurriculars } from "@/content/extracurriculars";

export const metadata: Metadata = { title: "Experience", description: "Professional experience, education, extracurriculars, and certifications." };

export default function ExperiencePage() {
  return (
    <div className="pt-32 md:pt-40">
      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="00" label="Experience" />
          <h1 className="mt-8 max-w-3xl font-sans text-display-2 font-medium leading-[0.98] tracking-tight text-ink">
            Career <span className="font-serif italic text-amber-600">timeline</span>.
          </h1>
        </div>
      </section>

      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <div className="flex flex-col">
            {experience.map((item, i) => (
              <div key={i} className="grid grid-cols-1 gap-6 border-t border-ink/10 py-10 first:border-t-0 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <p className="font-mono text-sm text-ink-400">{item.duration}</p>
                  <p className="mt-2 label-mono text-ink-400">{item.location}</p>
                </div>

                <div className="md:col-span-9">
                  <div className="flex items-start gap-4">
                    {item.logo && (
                      <div className="relative mt-1 h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-ink/10 bg-cream-50">
                        <Image
                          src={item.logo}
                          alt={`${item.company} logo`}
                          fill
                          sizes="48px"
                          className="object-contain p-1.5"
                        />
                      </div>
                    )}
                    <div>
                      <h2 className="text-2xl font-medium text-ink">{item.title}</h2>
                      <p className="mt-1 text-amber-600">{item.company}</p>
                    </div>
                  </div>

                  {item.photo && (
                    <div className="img-reveal relative mt-6 aspect-[16/9] w-full max-w-2xl overflow-hidden rounded-sm border border-ink/10 bg-amber-50">
                      <Image
                        src={item.photo}
                        alt={`${item.company} — ${item.title}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 640px"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                    <div>
                      <p className="label-mono mb-3 text-ink-400">Responsibilities</p>
                      <ul className="flex flex-col gap-2">{item.responsibilities.map((r, ri) => (<li key={ri} className="text-sm leading-relaxed text-ink-600">{r}</li>))}</ul>
                    </div>
                    <div>
                      <p className="label-mono mb-3 text-ink-400">Key Achievements</p>
                      <ul className="flex flex-col gap-2">{item.achievements.map((a, ai) => (<li key={ai} className="text-sm leading-relaxed text-ink-800">{a}</li>))}</ul>
                    </div>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">{item.technologies.map((t) => (<span key={t} className="label-mono rounded-sm border border-ink/15 px-2.5 py-1 text-ink-600">{t}</span>))}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="01" label="Education" />
          <div className="mt-10 flex flex-col">
            {education.map((edu, i) => (
              <div key={i} className="grid grid-cols-1 gap-4 border-t border-ink/10 py-8 first:border-t-0 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  <p className="font-mono text-sm text-ink-400">{edu.period}</p>
                </div>
                <div className="md:col-span-9">
                  <div className="flex items-start gap-4">
                    {edu.logo && (
                      <div className="relative mt-1 h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-ink/10 bg-cream-50">
                        <Image
                          src={edu.logo}
                          alt={`${edu.institution} logo`}
                          fill
                          sizes="48px"
                          className="object-contain p-1.5"
                        />
                      </div>
                    )}
                    <div>
                      <h3 className="text-xl font-medium text-ink">{edu.degree}</h3>
                      <p className="mt-1 text-amber-600">{edu.institution}</p>
                    </div>
                  </div>

                  {edu.photo && (
                    <div className="img-reveal relative mt-6 aspect-[16/9] w-full max-w-2xl overflow-hidden rounded-sm border border-ink/10 bg-amber-50">
                      <Image
                        src={edu.photo}
                        alt={`${edu.institution}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 640px"
                        className="object-cover"
                      />
                    </div>
                  )}

                  <p className="mt-4 text-sm text-ink-600">{edu.focus}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== EXTRACURRICULARS ===================== */}
      <section className="border-b border-ink/10 py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="02" label="Extracurriculars" />
          <h2 className="mt-8 max-w-2xl font-sans text-display-3 font-medium tracking-tight text-ink">
            Beyond the <span className="font-serif italic text-amber-600">classroom</span>.
          </h2>

          <div className="mt-14 flex flex-col">
            {extracurriculars.map((entry, i) => (
              <div key={entry.slug} className="grid grid-cols-1 gap-6 border-t border-ink/10 py-10 first:border-t-0 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-3">
                  {entry.logo && (
                    <div className="relative h-12 w-12 overflow-hidden rounded-sm border border-ink/10 bg-cream-50">
                      <Image
                        src={entry.logo}
                        alt={`${entry.organization} logo`}
                        fill
                        sizes="48px"
                        className="object-contain p-1.5"
                      />
                    </div>
                  )}
                </div>

                <div className="md:col-span-9">
                  <h3 className="text-xl font-medium text-ink">{entry.organization}</h3>

                  {entry.photo && (
                    <div className="img-reveal relative mt-6 aspect-[16/9] w-full max-w-2xl overflow-hidden rounded-sm border border-ink/10 bg-amber-50">
                      <Image
                        src={entry.photo}
                        alt={entry.organization}
                        fill
                        sizes="(max-width: 768px) 100vw, 640px"
                        className="object-cover"
                      />
                    </div>
                  )}

                  {/* Multiple roles within the same club/organization */}
                  <div className="mt-8 flex flex-col gap-8">
                    {entry.roles.map((role, ri) => (
                      <div key={ri} className="border-l-2 border-amber-400/40 pl-5">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="text-base font-medium text-ink">{role.title}</p>
                          <p className="font-mono text-xs text-ink-400">{role.duration}</p>
                        </div>
                        <ul className="mt-3 flex flex-col gap-2">
                          {role.responsibilities.map((r, resI) => (
                            <li key={resI} className="text-sm leading-relaxed text-ink-600">{r}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1600px] px-6 md:px-10">
          <SectionNumber number="03" label="Certifications" />
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2">
            {certifications.map((cert, i) => (
              <div key={i} className="bg-cream-50 p-6">
                <p className="text-lg font-medium text-ink">{cert.name}</p>
                <p className="mt-1 text-sm text-ink-600">{cert.issuer}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-ink-400">{cert.date}</span>
                  {cert.credentialUrl && (<a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="link-underline label-mono text-ink">Credential →</a>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  );
}
