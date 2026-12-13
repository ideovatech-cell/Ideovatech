import Brand from "@/components/ui/Brand";
import { footerColumns, legalLinks, site, socialLinks } from "@/data/site";

export default function Footer() {
  return (
    <footer className="dark mt-20">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-10 py-[72px] pb-14 min-[981px]:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <Brand />
            <p className="mt-5 max-w-[320px] text-[15px] text-[var(--cream)]">
              Pitch decks, websites, UI/UX, AI video and branding for ambitious brands.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-4 text-xs tracking-[0.18em] text-[var(--cream)] uppercase">{column.title}</h4>
              <ul className="m-0 flex list-none flex-col gap-[10px] p-0 text-[15px]">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a className="hover:text-[var(--gold)]" href={link.href}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-4 text-xs tracking-[0.18em] text-[var(--cream)] uppercase">Contact</h4>
            <ul className="m-0 flex list-none flex-col gap-[10px] p-0 text-[15px]">
              <li>{site.email}</li>
              <li>{site.phone}</li>
              {socialLinks.slice(0, 2).map((link) => (
                <li key={link.label}>
                  <a className="hover:text-[var(--gold)]" href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-4 border-t border-[var(--line)] py-7 pb-10 text-[13px] text-[var(--cream)]">
          <span>© 2026 {site.name}. All rights reserved.</span>
          <span className="flex gap-6">
            {legalLinks.map((link) => (
              <a key={link.label} className="hover:text-[var(--gold)]" href={link.href}>
                {link.label}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
