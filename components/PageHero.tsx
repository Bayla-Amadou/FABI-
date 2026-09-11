import Reveal from "./Reveal";

export default function PageHero({
  eyebrow,
  title,
  description,
  image,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  image: string;
}) {
  return (
    <section className="relative h-[60vh] min-h-[440px] w-full overflow-hidden bg-night-900 text-ivory">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover animate-slow-zoom"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-night-900/70 via-night-900/40 to-night-900/85" />
      <div className="relative h-full flex items-end pb-16 md:pb-24">
        <div className="container-x max-w-3xl">
          <Reveal>
            <span className="eyebrow-light">
              <span className="divider-gold" /> {eyebrow}
            </span>
          </Reveal>
          <Reveal delay={0.15}>
            <h1 className="heading-xl mt-6 text-balance">{title}</h1>
          </Reveal>
          {description && (
            <Reveal delay={0.3}>
              <p className="mt-6 max-w-2xl text-lg text-ivory/80 leading-relaxed">
                {description}
              </p>
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
