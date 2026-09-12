import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image?: string;
}) {
  return (
    <section className="relative pt-40 pb-16 md:pt-48 md:pb-24 overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 h-[500px] w-[500px] opacity-[0.08]">
        <Feather />
      </div>
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-24 h-[500px] w-[500px] opacity-[0.06] rotate-180">
        <Feather />
      </div>
      <div className="container-x relative text-center max-w-4xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 justify-center">
            <span className="h-px w-8 bg-bronze" />
            <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">{eyebrow}</span>
            <span className="h-px w-8 bg-bronze" />
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="heading-xl mt-8 text-balance">{title}</h1>
        </Reveal>
        {description && (
          <Reveal delay={0.2}>
            <p className="subtitle mt-8 max-w-2xl mx-auto">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

function Feather() {
  return (
    <svg viewBox="0 0 400 400" className="h-full w-full">
      <defs>
        <linearGradient id="ph-feat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C9A66B" />
          <stop offset="100%" stopColor="#9C7A3C" />
        </linearGradient>
      </defs>
      <path fill="url(#ph-feat)" d="M200 20 C 260 100, 300 170, 300 240 C 300 320, 250 372, 200 384 C 150 372, 100 320, 100 240 C 100 170, 140 100, 200 20 Z" />
      <g stroke="#F5ECDF" strokeWidth="1" fill="none" opacity="0.7">
        <path d="M200 40 L 200 380" />
      </g>
    </svg>
  );
}
