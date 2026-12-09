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
    <section className="relative pt-32 pb-12 md:pt-40 md:pb-16 overflow-hidden bg-white">
      <div className="container-x relative text-center max-w-3xl mx-auto">
        <Reveal>
          <div className="flex items-center gap-3 justify-center">
            <span className="text-[11px] font-medium uppercase tracking-[0.35em] text-bronze">{eyebrow}</span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="heading-xl mt-6 text-balance">{title}</h1>
        </Reveal>
        {description && (
          <Reveal delay={0.2}>
            <p className="subtitle mt-6 max-w-2xl mx-auto">{description}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
