import Image from "next/image";

import SectionHeader from "@/components/ui/SectionHeader";

// TODO: replace with your real clients.
// Photos go in /public/clients/ (square, 400×400 is plenty). Leave `img` out to show initials instead.
const clients: { name: string; company: string; img?: string }[] = [
  { name: "Client Name", company: "Grantx", img: "/owners/o1.png" },
  { name: "Client Name", company: "Ajiint.ai", img: "/owners/o1.png" },
  { name: "Client Name", company: "Mii Shoppe", img: "/owners/o1.png" },
  { name: "Client Name", company: "Rephase Asset Recovery", img: "/owners/o1.png" },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

export default function Clients() {
  return (
    <section className="sec pb-md">
      <div className="wrap">
        <SectionHeader
          className="mb-0 md:justify-start justify-center"
          title="Story, design and technology in one studio."
          titleWidth={980}
          lede="Selected clients we have designed for."
        />

        <div className="mx-auto mt-14 grid max-w-[1100px] grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4 sm:gap-5">
          {clients.map((client) => (
            <div
              key={client.company}
              className="group flex flex-col items-center rounded-[var(--radius-md)] border border-[var(--cream)]/20 bg-[var(--cream)] px-5 py-8 text-center transition-all duration-500 [transition-timing-function:var(--ease-out)] hover:-translate-y-1.5  hover:bg-[var(--paper)]"
            >
              <div className="relative size-full overflow-hidden rounded-xl  ring-2 ring-[var(--cream)]/20 transition-[box-shadow] duration-500 ">
                {client.img ? (
                  <Image
                    src={client.img}
                    alt={`${client.name}, ${client.company}`}
                    height={160}
                    width={160}

                    className="object-cover w-full h-full grayscale transition-[filter,transform] duration-[700ms] [transition-timing-function:var(--ease-out)] group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                ) : (
                  <span className="grid h-full w-full place-items-center text-2xl font-bold text-[var(--paper)]!">
                    {initials(client.name)}
                  </span>
                )}
              </div>

              <h3 className="m-0 mt-5 text-lg font-semibold group-hover:text-[var(--gold)] text-[var(--paper)]">{client.name}</h3>
              <p className="label m-0 mt-1.5 text-[var(--gold)]">{client.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}