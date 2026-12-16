import Image from "next/image";
import { site } from "@/content/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`page-grid ${styles.inner}`}>
        <div className={styles.copy}>
          <p className={styles.greeting}>Greetings! My name is</p>
          <h1 id="hero-heading">{site.name}</h1>
          <p className={styles.intro}>I’m a software designer with a penchant for the <span>little details.</span></p>
          <p className={styles.location}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a8 8 0 0 0-8 8c0 6 8 12 8 12s8-6 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" /></svg>
            {site.location}
          </p>
        </div>
        <div className={styles.portrait}>
          <Image src={site.photo.src} alt={site.photo.alt} fill priority sizes="(max-width: 600px) calc(100vw - 48px), (max-width: 700px) calc(100vw - 64px), (max-width: 900px) calc(50vw - 40px), calc(50vw - 64px)" />
        </div>
      </div>
    </section>
  );
}
