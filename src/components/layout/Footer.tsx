"use client";

import Link from "next/link";
import Brand from "@/components/ui/Brand";
import { footerColumns, legalLinks, site, socialLinks } from "@/data/site";

export default function Footer() {
  return (
    <footer className="dark mt-20">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-10 py-[72px] pb-14 min-[981px]:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] max-[640px]:gap-x-6 max-[640px]:gap-y-10 max-[640px]:py-10 max-[640px]:pb-8">
          <div className="max-[640px]:col-span-full max-[640px]:flex max-[640px]:flex-col max-[640px]:items-center max-[640px]:text-center">
            <Brand />
            <p className="mt-5 max-w-[320px] text-[15px] text-[var(--cream)] max-[640px]:mx-auto">
              Pitch decks, websites, UI/UX, AI video and branding for ambitious brands.
            </p>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h4 className="mb-4 text-xs tracking-[0.18em] text-[var(--cream)] uppercase">{column.title}</h4>
              <ul className="m-0 flex list-none flex-col gap-[10px] p-0 text-[15px]">
                {column.links.map((link) => {
                  const isExternal = link.href.startsWith('http');
                  
                  return (
                    <li key={link.label}>
                      {isExternal ? (
                        <a 
                          className="hover:text-[var(--gold)]" 
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link className="hover:text-[var(--gold)]" href={link.href}>{link.label}</Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="max-[640px]:col-span-full max-[640px]:text-center">
            <h4 className="mb-4 text-xs tracking-[0.18em] text-[var(--cream)] uppercase">Contact</h4>
            <ul className="m-0 flex list-none flex-col gap-[10px] p-0 text-[15px] max-[640px]:items-center">
              <li>{site.email}</li>
              <li>{site.phone}</li>
              {socialLinks.slice(0, 2).map((link) => {
                const isExternal = link.href.startsWith('http');
                const href = isExternal ? link.href : link.href;
                
                return (
                  <li key={link.label}>
                    {isExternal ? (
                      <a 
                        className="hover:text-[var(--gold)]" 
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link className="hover:text-[var(--gold)]" href={href}>{link.label}</Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-x-8 gap-y-4 border-t border-[var(--line)] py-7 pb-10 text-[13px] text-[var(--cream)] max-[640px]:flex-col max-[640px]:items-center max-[640px]:gap-y-4 max-[640px]:py-6 max-[640px]:pb-8 max-[640px]:text-center">
          <span>© 2027 {site.name}. All rights reserved.</span>
          <span className="flex gap-6 max-[640px]:flex-wrap max-[640px]:justify-center max-[640px]:gap-x-5 max-[640px]:gap-y-2">
            {legalLinks.map((link) => {
              const isExternal = link.href.startsWith('http');
              
              return (
                <div key={link.label}>
                  {isExternal ? (
                    <a 
                      className="hover:text-[var(--gold)]" 
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link className="hover:text-[var(--gold)]" href={link.href}>
                      {link.label}
                    </Link>
                  )}
                </div>
              );
            })}
          </span>
        </div>
      </div>
    </footer>
  );
}
