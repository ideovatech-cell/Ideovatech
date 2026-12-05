import Brand from "@/components/ui/Brand";
import ButtonLink from "@/components/ui/ButtonLink";
import { navLinks } from "@/data/site";

import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.nav}>
      <Brand />
      <div className={styles.links}>
        {navLinks.map((link) => (
          <a key={link.href} className={styles.link} href={link.href}>
            {link.label}
          </a>
        ))}
        <ButtonLink href="#contact" size="sm">
          Book a call
        </ButtonLink>
      </div>
    </nav>
  );
}
