import { site } from "@/content/site";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`page-grid ${styles.inner}`}>
        <a href="/" className={styles.brand} aria-label={`${site.name} home`}>{site.name}</a>
        <nav aria-label="Main navigation"><a href="#about">About Me</a></nav>
        <div className={styles.socials}>
          <a href={site.social.github} aria-label="GitHub profile" title="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7m12 5v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.5-1.3 5.5-6A4.7 4.7 0 0 0 18.4 6a4.3 4.3 0 0 0-.1-3.6s-1-.3-3.8 1.4a13 13 0 0 0-7 0C4.7 2.1 3.7 2.4 3.7 2.4A4.3 4.3 0 0 0 3.6 6a4.7 4.7 0 0 0-1.3 3.6c0 4.7 2.8 5.7 5.5 6A3 3 0 0 0 7 18v3.3" /></svg>
          </a>
          <a href={site.social.linkedin} aria-label="LinkedIn profile" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10v10M5 5v.1M10 20V10h4v2c1-3 6-3 6 2v6M14 12v8" /></svg></a>
          <a href={`mailto:${site.email}`} aria-label="Email Faybeata" title="Email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 6 9 7 9-7" /></svg></a>
        </div>
      </div>
    </header>
  );
}
