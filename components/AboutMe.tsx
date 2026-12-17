import styles from "./AboutMe.module.css";
import CaretDown from "@/icons/caret-down-fill.svg";

export default function AboutMe() {
  return (
    <section id="about" className={styles.about} aria-labelledby="about-title">
      <h2 id="about-title">About Me</h2>
      <CaretDown color="var(--burgundy)" width={36} height={36}/>
    </section>
  );
}
