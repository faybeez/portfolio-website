import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";

export function Hero() {
  return (
    <section className="relative border-b border-ink/10 pt-32 md:pt-40">
      <div className="pointer-events-none absolute inset-0 hidden md:grid md:grid-cols-4">
        <div className="border-r border-ink/10" />
        <div className="border-r border-ink/10" />
        <div className="border-r border-ink/10" />
        <div />
      </div>

      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="mb-8 flex flex-wrap items-center gap-4">
          <span className="label-mono flex items-center gap-2 rounded-sm border border-ink/15 px-3 py-1.5 text-ink-600">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
            </span>
            {site.availability}
          </span>
          <span className="label-mono text-ink-400">{site.location}</span>
        </div>

        {/*
          Two-column split, centered and justified between:
          - Left side: name, tagline, intro copy (text block)
          - Right side: portrait photo
          Replaces the old absolute-positioned photo-over-typography layout
          with a clean flex row that stacks on mobile and splits on desktop.
        */}
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center lg:gap-16">
          {/* Text side */}
          <div className="flex-1">
            <h1 className="font-sans text-display-1 font-medium tracking-tight text-ink">
              {site.name}
            </h1>
            <p className="mt-3 font-serif text-display-3 italic text-amber-600 md:mt-4">
              {site.positioningStatement}
            </p>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-ink-600 md:text-xl">
              {site.heroIntro}
            </p>
          </div>

          {/* Photo side */}
          <div className="relative w-full max-w-xs shrink-0 lg:w-[320px] xl:w-[380px]">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-ink/15 bg-amber-100">
              <div className="absolute inset-0 z-10 bg-gold-soft mix-blend-multiply opacity-40" />
              <Image
                src={site.photo.src}
                alt={site.photo.alt}
                fill
                sizes="(max-width: 1024px) 320px, 380px"
                className="object-cover grayscale-[15%]"
                priority
              />
              <div className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between border-t border-amber-500/30 bg-cream-50/90 px-3 py-2 backdrop-blur-sm">
                <span className="label-mono text-ink-600">Fig. 01</span>
                <span className="label-mono text-amber-600">Portrait</span>
              </div>
            </div>
            <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-sm border border-amber-400/50" />
          </div>
        </div>

        {/* Discipline markers: own full-width row below the split */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-ink/10 bg-ink/10 sm:grid-cols-3 md:mt-14 lg:mt-16">
          {[
            { n: "01", label: "Software Development" },
            { n: "02", label: "Computer Security" },
            { n: "03", label: "Data Analytics" },
          ].map((d) => (
            <div key={d.n} className="bg-cream-50 px-5 py-4">
              <p className="label-mono text-amber-600">{d.n}</p>
              <p className="mt-1 text-sm text-ink-800">{d.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 pb-16 md:pb-24">
          <Link
            href="/projects"
            className="group relative overflow-hidden rounded-sm bg-ink px-7 py-3.5 text-sm font-medium text-cream-50 transition-colors duration-250"
          >
            <span className="relative z-10">View Projects</span>
            <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-amber-500 transition-transform duration-400 ease-out group-hover:scale-x-100" />
          </Link>
          {/* <Link
            href="/resume"
            className="link-underline label-mono border-b border-transparent px-1 py-3.5 text-ink-800"
          >
            View Resume
          </Link> */}
          <Link
            href="/contact"
            className="link-underline label-mono border-b border-transparent px-1 py-3.5 text-ink-800"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </section>
  );
}
