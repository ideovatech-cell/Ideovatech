import Navbar from "@/components/layout/Navbar";
import ButtonLink from "@/components/ui/ButtonLink";
import { ArrowDownIcon } from "@/components/ui/Icons";
import Mockup from "@/components/ui/Mockup";
import { heroMockups } from "@/data/home";

export default function Hero() {
  return (
    <section id="top" className="relative">
      <div className="pointer-events-none absolute top-[-10%] right-[-14%] z-[1] size-[860px] rounded-full bg-[radial-gradient(circle,rgba(179,38,30,0.38)_0%,rgba(179,38,30,0.12)_42%,transparent_70%)] animate-drift max-[860px]:size-[520px]" />
      <svg className="pointer-events-none absolute inset-0 z-[4] size-full opacity-[0.07] mix-blend-multiply" aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      <div className="wrap">
        <Navbar />

        <div className="label mt-[88px] animate-fade [animation-delay:100ms]">Pitch decks · Web · UI/UX · AI video · Branding</div>

        <h1 className="disp mt-5 text-[clamp(76px,15.5vw,236px)]">
          <span className="block overflow-hidden pt-[0.05em]">
            <span className="inline-block animate-rise [animation-delay:150ms]">Ideas</span>
          </span>
          <span className="block overflow-hidden pt-[0.05em]">
            <span className="inline-block animate-rise [animation-delay:300ms]">people</span>
          </span>
          <span className="block overflow-hidden pt-[0.05em]">
            <span className="inline-block animate-rise [animation-delay:450ms]">
              <em className="ml-[-0.12em] inline-block bg-[linear-gradient(var(--red),var(--red))] bg-[length:100%_100%] bg-[position:0_100%] bg-no-repeat px-[0.12em] text-[var(--cream)] not-italic animate-wipe [animation-delay:950ms]">remember.</em>
            </span>
          </span>
        </h1>

        <div className="mt-16 flex flex-wrap items-end justify-between gap-9 pb-[72px]">
        <div className="max-w-[560px] animate-fade [animation-delay:1s]">
          <p className="m-0 mb-8 text-[19px] text-[var(--mute)]">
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
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-[var(--mute)]">
              <span>
                <b className="text-[var(--red)]">★</b> Founder rated 4.9 on Upwork (160+ reviews)
              </span>
              <span>Replies within 24 hours</span>
              <span>Clients worldwide</span>
            </div>
          </div>

          <div className="relative size-[130px] flex-none animate-fade [animation-delay:1.2s]" aria-hidden="true">
            <svg className="size-[130px] text-[var(--ink)] animate-spin [animation-duration:16s]" viewBox="0 0 130 130">
              <defs>
                <path id="badge-circle" d="M65,65 m-50,0 a50,50 0 1,1 100,0 a50,50 0 1,1 -100,0" />
              </defs>
              <text fontSize="10" fontWeight="700" letterSpacing="1.5" fill="currentColor">
                <textPath href="#badge-circle" textLength="306" lengthAdjust="spacing">
                  SCROLL · EXPLORE · SCROLL · EXPLORE ·{" "}
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-[38px] flex items-center justify-center rounded-full bg-[var(--ink)] text-[var(--bg)]">
              <ArrowDownIcon className="icon h-[22px] w-[22px] [stroke-width:2.4]" />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-[2] overflow-hidden py-2 pb-[90px]" aria-hidden="true">
        <div className="flex w-max gap-6 pr-6 animate-hero-scroll">
          {[...heroMockups, ...heroMockups].map((variant, i) => (
            <Mockup key={i} variant={variant} className="w-[360px] flex-none" />
          ))}
        </div>
      </div>
    </section>
  );
}
