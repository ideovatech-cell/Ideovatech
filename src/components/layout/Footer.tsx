import Brand from "@/components/ui/Brand";
import { footerColumns, legalLinks, site, socialLinks } from "@/data/site";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`dark ${styles.footer}`}>
      <div className="wrap">
        <div className={styles.columns}>
          <div>
            <Brand />
            <p className={styles.tagline}>
              Pitch decks, websites, UI/UX, AI video and branding for ambitious brands.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4>{column.title}</h4>
              <ul>
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4>Contact</h4>
            <ul>
              <li>{site.email}</li>
              <li>{site.phone}</li>
              {socialLinks.slice(0, 2).map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <span>© 2026 {site.name}. All rights reserved.</span>
          <span className={styles.legal}>
            {legalLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
