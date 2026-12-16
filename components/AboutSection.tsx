import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div className={styles.fold}>
        <div className={`page-grid ${styles.inner}`}>
          <h2 id="about-heading">About Me</h2>
        </div>
      </div>
    </section>
  );
}
