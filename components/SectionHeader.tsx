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
            <span className={`text-[11px] font-medium uppercase tracking-[0.35em] ${isLight ? "text-bronze-light" : "text-bronze"}`}>
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2 className={`mt-5 font-display font-black uppercase leading-[1.1] tracking-tight text-balance text-2xl sm:text-3xl md:text-4xl ${isLight ? "text-white" : "text-ink-900"}`}>
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className={`mt-5 font-serif italic text-base md:text-lg leading-snug ${isLight ? "text-white/80" : "text-ink-600"}`}>
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
