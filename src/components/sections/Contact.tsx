import { ArrowIcon } from "@/components/ui/Icons";
import { contactPromises } from "@/data/contact";
import { site, socialLinks } from "@/data/site";

import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.glow} />
      <div className="wrap">
        <div className={`label red ${styles.eyebrow}`}>Get in touch</div>
        <a className={styles.headline} href="#contact">
          Let&apos;s talk
          <ArrowIcon className={styles.headlineIcon} />
        </a>

        <div className={styles.grid}>
          <div>
            <h3 className={`disp ${styles.title}`}>Build the deck, brand and website behind your next move.</h3>
            <p className={styles.text}>Tell us about your project. We turn it into clear stories and sharp digital work.</p>
            <ul className={styles.ticks}>
              {contactPromises.map((promise) => (
                <li key={promise}>{promise}</li>
              ))}
            </ul>
            <div className={styles.details}>
              <div>
                <div className="label">Email</div>
                {site.email}
              </div>
              <div>
                <div className="label">Phone</div>
                {site.phone}
              </div>
            </div>
            <div className={styles.social}>
              <div className="label">Elsewhere</div>
              {socialLinks.map((link) => (
                <a key={link.label} className="ghost" href={link.href}>
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
