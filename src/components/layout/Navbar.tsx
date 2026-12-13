import Brand from "@/components/ui/Brand";
import ButtonLink from "@/components/ui/ButtonLink";
import { navLinks } from "@/data/site";

export default function Navbar() {
  return (
    <nav className="bg-transparent flex flex-wrap items-center justify-between gap-x-8 gap-y-4 py-7 px-16">
      <Brand />
      <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-sm font-medium">
        {navLinks.map((link) => (
          <a key={link.href} className="relative py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[var(--ink)] after:transition-transform after:duration-[350ms] hover:after:scale-x-100 font-medium" href={link.href}>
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
