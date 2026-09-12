import Reveal from "./Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  variant = "dark",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  variant?: "dark" | "light";
}) {
  const isLight = variant === "light";
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <Reveal>
          <div className={`flex items-center gap-3 ${align === "center" ? "justify-center" : ""}`}>
            <span className="h-px w-8 bg-bronze" />
            <span className={`text-[11px] font-medium uppercase tracking-[0.35em] ${isLight ? "text-bronze-light" : "text-bronze"}`}>
              {eyebrow}
            </span>
            <span className="h-px w-8 bg-bronze" />
          </div>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2 className={`mt-6 font-display font-black uppercase leading-[1.05] tracking-tight text-balance text-4xl sm:text-5xl md:text-6xl ${isLight ? "text-cream" : "text-ink-900"}`}>
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className={`mt-6 font-serif italic text-xl md:text-2xl leading-snug ${isLight ? "text-cream/80" : "text-ink-600"}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
