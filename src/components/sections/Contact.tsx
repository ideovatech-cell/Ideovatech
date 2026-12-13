import { ArrowIcon } from "@/components/ui/Icons";
import { contactPromises } from "@/data/contact";
import { site, socialLinks } from "@/data/site";

import ContactModal from "./ContactModal";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-[var(--cream)] pt-[120px] pb-10">
      <ContactModal />
        <div className="pointer-events-none absolute bottom-[-40%] left-[-10%] size-[900px] rounded-full bg-[radial-gradient(circle,rgba(36,193,237,0.22)_0%,transparent_65%)]" />      <div className="wrap">
        <div className="label text-[var(--gold)] mb-7">Get in touch</div>
        <a className="group inline-flex items-center gap-[0.12em] font-[var(--font-display)] text-[clamp(70px,12vw,250px)] leading-[0.9] font-black uppercase transition-colors duration-[350ms] [-webkit-text-stroke:2px_transparent] hover:text-transparent hover:[-webkit-text-stroke-color:var(--ink)]" href="#contact">
          Let&apos;s talk
          <ArrowIcon className="h-[0.7em] w-[0.7em] fill-none stroke-current [stroke-width:2] [stroke-linecap:round] [stroke-linejoin:round] transition-transform duration-500 [transition-timing-function:var(--ease-out)] group-hover:rotate-[-45deg] group-hover:text-[var(--gold)]" />
        </a>

        <div className="mt-[88px] grid grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] items-start gap-x-20 gap-y-14 max-[980px]:grid-cols-1">
          <div>
            <h3 className="disp text-[clamp(36px,4vw,60px)]">Build the deck, brand and website behind your next move.</h3>
            <p className="m-0 mt-6 max-w-[520px] text-lg text-[var(--mute)]">Tell us about your project. We turn it into clear stories and sharp digital work.</p>
            <ul className="mt-8 flex list-none flex-col gap-3 p-0 text-[var(--mute)]">
              {contactPromises.map((promise) => (
                <li key={promise} className="before:mr-3 before:font-bold before:text-[var(--gold)] before:content-['✓']">{promise}</li>
              ))}
            </ul>
            <div className="mt-12 flex flex-wrap gap-x-14 gap-y-6 text-lg md:justify-start justify-center">
              <div>
                <div className="label mb-[6px]">Email</div>
                {site.email}
              </div>
              <div>
                <div className="label mb-[6px]">Phone</div>
                {site.phone}
              </div>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-[10px] gap-y-2 md:justify-start justify-center">
              <div className="label basis-full">Elsewhere</div>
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
