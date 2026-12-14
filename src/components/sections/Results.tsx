import Image from "next/image";
import Globe from "./Globe";

// Taken from the client testimonials PDF. Longer reviews are shortened.
const reviews = [
  { name: "Ali Alsaeed", company: "Ministry of Finance, Saudi Arabia", img: "/reviews/ali.jfif", quote: "The best of the best ppl I have worked with as the most important thing is time and meeting the deadlines with high quality of work." },
  { name: "Richard Marques", company: "Revcontent", img: "/reviews/richard.jfif", quote: "Dabeer was great to work with. Communicative, professional, and able to critically think and exceed our needs without me having to hand hold and give him exact specifics. Would definitely use him again in the future." },
  { name: "Azmi Anees", company: "American Halal Foundation", img: "/reviews/azmi.jpeg", quote: "It's always a pleasure working with Dabeer. His professionalism and attention to detail are unmatched—he is extraordinarily diligent, hardworking, and responsive, consistently delivering great work on every project." },
  { name: "Laura Lucas", company: "Latitude Ventures", img: "/reviews/Lauralucaspag.png", quote: "Dabeer is my go-to for all my marketing needs. I've worked with him across several projects, and he consistently delivers exceptional work exactly as requested. He’s fast, collaborative, and someone I continue to trust with ongoing projects." },
  { name: "Sergiu Mandis", company: "Terreus Capital", img: "/reviews/mandis.jpeg", quote: "Dabeer is an excellent listener, he understood quickly our needs. Very few adjustments, smooth work, everything in time and very good quality." },
  { name: "Yazan Arafat", company: "Manjam", img: "/reviews/arafat.jpeg", quote: "We are thrilled to share our exceptional experience working with Dabeer. His professionalism, creativity, and meticulous attention to detail have significantly contributed to the success of our project. The pitch deck he developed was not only of the highest quality but also perfectly aligned with our vision and needs." },
  { name: "Sherry Howell", company: "Miishoppe", img: "/reviews/sherry.jpeg", quote: "I cant thank him enough for all his hard work. It was very intense due to my deadline for my accelerator. But, he met the mark. The communication is excellent! I will be using for more projects." },
];

const info = [
  { label: "Who we work with", text: "Startups, founders, product teams and growing companies." },
  { label: "Where we work", text: "USA, Saudi Arabia and global markets." },
  { label: "How we work", text: "Remote-first, with clear milestones, regular updates and calls scheduled across time zones." },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Results() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-[var(--charcoal)] pt-20 pb-20 text-[var(--cream)] md:pt-[120px] md:pb-28">
      {/* gold gradient, top right */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_55%_at_100%_0%,rgba(36,193,237,0.32),transparent_62%)]"
      />

      <div className="wrap relative z-10">
        <div className="grid items-start gap-6 md:grid-cols-[1.1fr_1fr] md:gap-16">
          <div>
            <div className="label mb-4 text-[var(--gold)]">● Global reach</div>
            <h2 className="disp m-0 text-[clamp(34px,5vw,64px)] leading-[1.02]">
              Trusted by startups and brands across the globe.
            </h2>
          </div>
          <p className="m-0 text-base leading-[1.7] text-[var(--cream)]/70 md:pt-8">
            IdeovaTech works with startups, founders, product teams and growing companies across the USA, the Middle East
            and other international markets. Our remote-first workflow keeps pitch deck, website, product and video
            projects clear and on schedule across time zones.
          </p>
        </div>

        <div className="mt-10 grid gap-3 md:mt-12 md:grid-cols-3">
          {info.map((item) => (
            <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md">
              <div className="label mb-2 text-[var(--cream)]/55">{item.label}</div>
              <p className="m-0 text-sm leading-relaxed font-medium">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* globe + heading */}
      <div className="relative -mt-8 flex min-h-[380px] items-end justify-center px-4 md:min-h-[520px]">
        <Globe className="absolute top-1/2 left-1/2 size-[min(720px,115vw)] -translate-x-1/2 -translate-y-[52%] opacity-90" />
        <h3 className="disp relative z-10 m-0 pb-6 text-center text-[clamp(26px,3.4vw,40px)] [text-shadow:0_2px_24px_rgba(0,0,0,0.6)]">
          What clients say about IdeovaTech
        </h3>
      </div>

      {/* auto-scrolling reviews */}
      <div className="relative z-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max items-stretch animate-[testimonial-scroll_90s_linear_infinite] hover:[animation-play-state:paused] motion-reduce:animate-none">
          {[...reviews, ...reviews].map((review, i) => (
            <figure
              key={i}
              aria-hidden={i >= reviews.length}
              className="m-0 flex w-[300px] flex-none pr-5 sm:w-[380px]"
            >
              <div className="flex w-full flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-md">
                <div>
                  <span aria-hidden className="mb-2 block text-4xl leading-none text-[var(--gold)]">“</span>
                  <blockquote className="m-0 text-sm leading-[1.7] text-[var(--cream)]/85">{review.quote}</blockquote>
                </div>
                <figcaption className="flex items-center gap-3">
                  <span
                    aria-hidden={!review.img}
                    className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-full bg-[var(--gold)]/15 text-xs font-bold text-[var(--gold)] ring-2 ring-[var(--gold)]/50"
                  >
                    {review.img ? (
                      <Image src={review.img} alt={review.name} fill sizes="48px" className="object-cover object-top" />
                    ) : (
                      initials(review.name)
                    )}
                  </span>
                  <span className="min-w-0">
                    <b className="block text-sm">{review.name}</b>
                    <span className="block truncate text-xs text-[var(--cream)]/55">{review.company}</span>
                  </span>
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}