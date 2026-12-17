"use client";

import { Book, GraduationCap } from "lucide-react";
import CaretDown from "@/icons/caret-down-fill.svg";
import styles from "./AboutMe.module.css";

function revealOnEntry(element: HTMLElement | null) {
  if (!element) return;

  if (!("IntersectionObserver" in window)) {
    element.classList.add(styles.visible);
    return;
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    element.classList.add(styles.visible);
    observer.disconnect();
  });

  observer.observe(element);
  return () => observer.disconnect();
}

export default function AboutMe() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <div ref={revealOnEntry} className={styles.heading}>
        <h2 id="about-title">About Me</h2>
        <CaretDown aria-hidden="true" width={36} height={36} />
      </div>
      <svg aria-hidden="true" className={styles.leftLoop} viewBox="0 0 196 214">
        <defs>
          <linearGradient id="about-gold">
            <stop stopColor="color-mix(in srgb, var(--orange) 40%, var(--burgundy))" />
            <stop offset="1" stopColor="color-mix(in srgb, var(--gold) 60%, var(--burgundy))" />
          </linearGradient>
        </defs>
        <path
          d="M-10 8 C58 10 99 49 88 119 S29 211 -16 205 M-12 58 C104 12 137 121 187 133"
          stroke="url(#about-gold)"
        />
      </svg>
      <svg aria-hidden="true" className={styles.rightLoop} viewBox="0 0 394 334">
        <defs>
          <linearGradient id="about-rose">
            <stop stopColor="var(--pink)" />
            <stop offset="1" stopColor="color-mix(in srgb, var(--pink) 32%, var(--burgundy))" />
          </linearGradient>
        </defs>
        <path
          d="M9 236 C68 323 199 370 272 264 C322 193 337 119 408 113 M410 306 C327 295 291 257 274 185 C251 82 328 17 404 8"
          stroke="url(#about-rose)"
        />
      </svg>
      <p ref={revealOnEntry} className={styles.statement}>
        I’m a <span className={styles.gold}>Software Engineer</span> with many
        interests... <span className={styles.gold}>design</span>,{" "}
        <span className={styles.security}>security</span>,{" "}
        <span className={styles.pink}>AI</span>, and the interactions between them.
      </p>
      <p ref={revealOnEntry} className={styles.philosophy}>
        My Learning Philosophy:{" "}
        <span>
          <span className={styles.gold}>Breadth</span> before{" "}
          <span className={styles.pink}>Depth</span>
        </span>
      </p>
      <ul ref={revealOnEntry} className={styles.education}>
        <li>
          <Book aria-hidden="true" />
          Bachelor of Computer Science
        </li>
        <li>
          <GraduationCap aria-hidden="true" />
          Nanyang Technological University
        </li>
      </ul>
    </section>
  );
}
