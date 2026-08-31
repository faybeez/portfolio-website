import Link from "next/link";
import { site, navLinks } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream-50">
      <div className="mx-auto max-w-[1600px] px-6 py-16 md:px-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <p className="font-serif text-3xl italic text-ink">Let&rsquo;s build<span className="text-amber-500">.</span></p>
            <p className="mt-4 max-w-sm text-sm text-ink-600">{site.availability}</p>
            <a href={`mailto:${site.email}`} className="link-underline mt-6 inline-block font-mono text-sm text-ink">{site.email}</a>
          </div>
          <div>
            <p className="label-mono mb-4 text-ink-400">Navigate</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}><Link href={link.href} className="link-underline text-sm text-ink-600 hover:text-ink">{link.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="label-mono mb-4 text-ink-400">Elsewhere</p>
            <ul className="flex flex-col gap-3">
              <li><a href={site.social.github} target="_blank" rel="noopener noreferrer" className="link-underline text-sm text-ink-600 hover:text-ink">GitHub</a></li>
              <li><a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline text-sm text-ink-600 hover:text-ink">LinkedIn</a></li>
              {/* <li><Link href="/resume" className="link-underline text-sm text-ink-600 hover:text-ink">Resume</Link></li> */}
            </ul>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ink/10 pt-8 text-xs text-ink-400 md:flex-row md:items-center">
          {/* <p className="font-mono">© {new Date().getFullYear()} {site.name}. All rights reserved.</p> */}
          <p className="font-mono">{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
