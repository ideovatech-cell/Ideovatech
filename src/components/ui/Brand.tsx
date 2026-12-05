import { site } from "@/data/site";

export default function Brand() {
  return (
    <a className="flex items-center gap-3 font-[var(--font-display)] text-[28px] font-extrabold tracking-[0.03em] uppercase" href="#top">
      <i className="block size-5 rotate-45 rounded-[2px] bg-[var(--red)] animate-spin [animation-duration:18s]" aria-hidden="true" />
      {site.name}
    </a>
  );
}
