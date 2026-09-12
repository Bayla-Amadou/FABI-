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
    <section className="relative pt-40 pb-16 md:pt-48 md:pb-20 overflow-hidden bg-white">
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
