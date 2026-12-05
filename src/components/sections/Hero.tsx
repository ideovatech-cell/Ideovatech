import Navbar from "@/components/layout/Navbar";
import ButtonLink from "@/components/ui/ButtonLink";
import { ArrowDownIcon } from "@/components/ui/Icons";
import Mockup from "@/components/ui/Mockup";
import { heroMockups } from "@/data/home";

import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.glow} />
      <svg className={styles.grain} aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      <div className="wrap">
        <Navbar />

        <div className={`label ${styles.eyebrow}`}>Pitch decks · Web · UI/UX · AI video · Branding</div>

        <h1 className={`disp ${styles.title}`}>
          <span className={styles.line}>
            <span>Ideas</span>
          </span>
          <span className={styles.line}>
            <span>people</span>
          </span>
          <span className={styles.line}>
            <span>
              <em className={styles.highlight}>remember.</em>
            </span>
          </span>
        </h1>

        <div className={styles.intro}>
          <div className={styles.copy}>
            <p>
              IdeovaTech is a creative and technology studio for startups and growing brands. We write and design
              investor pitch decks, build websites and product interfaces, shape brands and produce AI-powered video.
            </p>
            <div className="actions">
              <ButtonLink href="#contact" arrow>
                Book a free 15-minute call
              </ButtonLink>
              <a className="ghost" href="#work">
                See our work
              </a>
            </div>
            <div className={styles.trust}>
              <span>
                <b>★</b> Founder rated 4.9 on Upwork (160+ reviews)
              </span>
              <span>Replies within 24 hours</span>
              <span>Clients worldwide</span>
            </div>
          </div>

          <div className={styles.badge} aria-hidden="true">
            <svg className={styles.ring} viewBox="0 0 130 130">
              <defs>
                <path id="badge-circle" d="M65,65 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
              </defs>
              <text fontSize="10" fontWeight="700" letterSpacing="1.5" fill="currentColor">
                <textPath href="#badge-circle" textLength="306" lengthAdjust="spacing">
                  SCROLL · EXPLORE · SCROLL · EXPLORE ·{" "}
                </textPath>
              </text>
            </svg>
            <div className={styles.core}>
              <ArrowDownIcon className={`icon ${styles.coreIcon}`} />
            </div>
          </div>
        </div>
      </div>

      <div className={styles.strip} aria-hidden="true">
        <div className={styles.track}>
          {[...heroMockups, ...heroMockups].map((variant, i) => (
            <Mockup key={i} variant={variant} className={styles.slide} />
          ))}
        </div>
      </div>
    </section>
  );
}
