"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navLinks, site } from "@/content/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 border-b transition-colors duration-250 ${scrolled ? "bg-cream-50/90 backdrop-blur-sm border-ink/10" : "bg-transparent border-transparent"}`}>
      <nav className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="font-serif text-lg italic tracking-tight text-ink">
          {site.shortName || "portfolio"}<span className="text-amber-500">.</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="link-underline label-mono text-ink-600 hover:text-ink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-5 md:flex">
          <a href={site.social.github} target="_blank" rel="noopener noreferrer" className="link-underline label-mono text-ink-600 hover:text-ink">GitHub</a>
          <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className="link-underline label-mono text-ink-600 hover:text-ink">LinkedIn</a>
          {/* <Link href="/resume" className="label-mono rounded-sm border border-ink/20 px-4 py-2 text-ink transition-colors duration-250 hover:border-amber-500 hover:bg-amber-50">Resume</Link> */}
        </div>

        <button className="flex flex-col gap-1.5 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
          <span className={`h-px w-6 bg-ink transition-transform duration-250 ${open ? "translate-y-[3px] rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-ink transition-transform duration-250 ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
        </button>
      </nav>

      {open && (
        <div className="border-t border-ink/10 bg-cream-50 px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className="label-mono text-base text-ink-600 hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
            <li><a href={site.social.github} className="label-mono text-ink-600" target="_blank" rel="noopener noreferrer">GitHub</a></li>
            <li><a href={site.social.linkedin} className="label-mono text-ink-600" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><Link href="/resume" onClick={() => setOpen(false)} className="label-mono text-ink-600">Resume</Link></li>
          </ul>
        </div>
      )}
    </header>
  );
}
