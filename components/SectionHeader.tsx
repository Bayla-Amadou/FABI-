import Reveal from "./Reveal";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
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
    <div
      className={`max-w-2xl ${
        align === "center" ? "mx-auto text-center" : ""
      }`}
    >
      {eyebrow && (
        <Reveal>
          <span className={isLight ? "eyebrow-light" : "eyebrow"}>
            <span className="divider-gold" /> {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2
          className={`heading-lg mt-4 text-balance ${
            isLight ? "text-ivory" : "text-night-800"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p
            className={`mt-5 lead ${isLight ? "text-ivory/75" : ""}`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}
