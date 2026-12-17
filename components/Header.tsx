import EnvelopeIcon from "@/icons/envelope.svg";
import GitHubIcon from "@/icons/github.svg";
import LinkedInIcon from "@/icons/linkedin.svg";
import contacts from "@/public/info/contact/links.json";
import styles from "./Header.module.css";

const contactIcons = new Map([
  ["github", GitHubIcon],
  ["linkedin", LinkedInIcon],
  ["envelope", EnvelopeIcon],
]);

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#home" aria-label="Faybeata home">
          Faybeata
        </a>
        <nav className={styles.nav} aria-label="Main">
          <a href="#about">About Me</a>
          <span>Projects</span>
          <span>Experiences</span>
        </nav>
        <div className={styles.contacts}>
          {contacts.map(({ icon, label, href }) => {
            const Icon = contactIcons.get(icon);
            if (!Icon) return null;

            const destination = href.trim() || undefined;
            return (
              <a
                key={icon}
                href={destination}
                aria-label={label}
                role={destination ? undefined : "img"}
                title={label}
              >
                <Icon aria-hidden="true" focusable="false" />
              </a>
            );
          })}
        </div>
      </div>
    </header>
  );
}
