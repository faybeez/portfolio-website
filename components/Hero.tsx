import Image from "next/image";
import styles from "./Hero.module.css";
import TechText from './TechText';

const hasPortrait = true;

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="name">
      <div className={styles.inner}>
        <div className={styles.intro}>
          <p>Greetings! My name is</p>
          <div className="m-0" style={{ width: '100%', height: '200px', position: 'relative' }}>
            <TechText
              text="Faybeata"
              fontWeight={700}
              fontSize={150}
              reveal="letter"
              dashLength={4}
              dashGap={2}
              specks={15}
              intro="none"
              introDuration={2}
              clickKick
              guides={false}
              fontFamily="Unbounded"
              letterSpacing={0}
              accentColor="currentColor"
              reach={200}
              softness={0.7}
              lineStyle="dashed"
              strokeWidth={1.5}
              speed={1}
              bounce={0.4}
              selection
              labels
              color="#53100c"
              align="center"
              draggable
              sweep
            />
          </div>
          <p className={styles.description}>
            I&apos;m a software designer with a penchant for the <span>little details</span>.
          </p>
          <p className={styles.location}>Singapore</p>
        </div>

        <div className={styles.portrait}>
          {hasPortrait ? (
            <Image
              src="/images/profile.png"
              alt="Faybeata speaking into a microphone with one hand raised"
              width={1400}
              height={1400}
              sizes="(max-width: 800px) 90vw, (max-width: 1440px) 90vw, 700px"
              loading="eager"
            />
          ) : (
            <div className={styles.placeholder} aria-hidden="true" />
          )}
        </div>
      </div>
    </section>
  );
}
