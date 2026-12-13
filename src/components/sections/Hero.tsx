import Navbar from "@/components/layout/Navbar";
import ButtonLink from "@/components/ui/ButtonLink";
import { ArrowDownIcon } from "@/components/ui/Icons";
import HeroObject from "@/components/ui/HeroObject";
import Mockup from "@/components/ui/Mockup";
import { heroMockups } from "@/data/home";

export default function Hero() {
  const logos = [
    "/logos/l1.png",
    "/logos/l2.png",
    "/logos/l3.png",
    "/logos/l4.png",
    "/logos/l5.png",
    "/logos/l6.png",
    "/logos/l7.png",
    "/logos/l8.png",
    "/logos/l9.png",
    "/logos/l10.png",
    "/logos/l11.png",
    "/logos/l12.png",
  ];
  return (
    <section id="top" className="relative pt-[110px] md:pt-[126px]">
      <Navbar />
      <svg className="pointer-events-none absolute inset-0 z-[4] size-full opacity-[0.07] mix-blend-multiply" aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
       <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-5%] right-[-18%] z-0 hidden! size-[min(980px,130vw)] max-md:top-[2%] max-md:right-[-35%] max-md:block md:block!"
      >
        {/* wide soft halo */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.34)_0%,rgba(212,175,55,0.14)_38%,transparent_68%)] blur-2xl" />
        {/* brighter core that slowly breathes */}
        <div className="absolute inset-[24%] rounded-full bg-[radial-gradient(circle,rgba(255,214,102,0.5)_0%,rgba(212,175,55,0.2)_45%,transparent_72%)] blur-3xl [animation:pulse_7s_ease-in-out_infinite] motion-reduce:animate-none" />
      </div>
        <HeroObject />

      <div className="wrap">
        
        <div className="label mt-[48px] text-[var(--colour-secondary)] animate-fade [animation-delay:100ms]">Pitch decks · Web · UI/UX · AI video · Branding</div>

        <h1 className="disp mt-5 text-[clamp(70px,15.5vw,126px)]">
          <span className="block overflow-hidden pt-[0.05em]">
            <span className="inline-block animate-rise [animation-delay:150ms]">Ideas</span>
          </span>
          <span className="block overflow-hidden pt-[0.05em]">
            <span className="inline-block animate-rise [animation-delay:300ms]">people</span>
          </span>
          <span className="block overflow-hidden pt-[0.05em]">
            <span className="inline-block animate-rise [animation-delay:450ms]">
              <em className="ml-[-0.12em] inline-block bg-[linear-gradient(var(--blue),var(--blue))] bg-[length:100%_100%] bg-[position:0_100%] bg-no-repeat px-[0.12em] text-[var(--cream)] not-italic animate-wipe py-1 [animation-delay:950ms]">remember.</em>
            </span>
          </span>
        </h1>

        <div className=" gap-9 pb-[72px]">
        <div className="max-w-[560px] animate-fade [animation-delay:1s]">
          <p className="mt-16 m-0 mb-8 text-[19px] text-[var(--cream)]">
              IdeovaTech is a creative and technology studio for startups and growing brands. We write and design
              investor pitch decks, build websites and product interfaces, shape brands and produce AI-powered video.
            </p>
            <div className="actions md:justify-start justify-center">
              <ButtonLink href="#contact" arrow>
                Book a free 15-minute call
              </ButtonLink>
              <a className="ghost" href="#work">
                See our work
              </a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-medium text-[var(--cream)] md:justify-start justify-center">
              <span>
                <b className="text-[var(--gold)]">★</b> Founder rated 4.9 on Upwork (160+ reviews)
              </span>
              <span>Replies within 24 hours</span>
              <span>Clients worldwide</span>
            </div>
          </div>
        </div>
      </div>

      <section className="relative z-[2] pt-6 pb-20">
  <p className="mb-8 text-center text-xs font-semibold uppercase tracking-[0.25em] text-[var(--cream)]">
    Brands we&apos;ve worked with
  </p>

  <div className="relative overflow-hidden border-y border-white/10 py-7 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
    <div className="flex w-max animate-hero-scroll [animation-duration:120s] hover:[animation-play-state:paused] motion-reduce:[animation-play-state:paused]">
      {[...logos, ...logos, ...logos].map((logo, i) => (
        <div
          key={i}
          aria-hidden={i >= logos.length}
          className="mx-10 flex h-48 w-[170px] flex-none items-center justify-center"
        >
          <img
            src={logo}
            alt={`Brand ${(i % logos.length) + 1}`}
            className="max-h-full max-w-full object-contain opacity-60 transition duration-300 hover:opacity-100"
          />
        </div>
      ))}
    </div>
  </div>
</section>
    </section>
  );
}
