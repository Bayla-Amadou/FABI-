import Link from "next/link";

export default function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const text = variant === "light" ? "#F5ECDF" : "#1B1512";
  const baseline = "#9C7A3C";
  return (
    <Link href="/" aria-label="FABI Conciergerie" className={`inline-flex items-center ${className}`}>
      <svg
        viewBox="0 0 300 110"
        className="h-12 md:h-14 w-auto"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fabiBronze" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C9A66B" />
            <stop offset="55%" stopColor="#9C7A3C" />
            <stop offset="100%" stopColor="#6E5426" />
          </linearGradient>
        </defs>

        {/* Golden serif F with integrated house roof */}
        <g fill="url(#fabiBronze)">
          {/* Top serif bar */}
          <rect x="20" y="8" width="52" height="4" />
          <rect x="24" y="12" width="42" height="7" />
          {/* Vertical stem */}
          <rect x="38" y="8" width="12" height="70" />
          {/* Middle bar */}
          <rect x="38" y="36" width="26" height="7" />
          <rect x="38" y="34" width="22" height="2" />
          <rect x="38" y="43" width="22" height="2" />
          {/* Roof forming the base of the F */}
          <path d="M18 82 L44 60 L70 82 L64 82 L44 66 L24 82 Z" />
          {/* Little window under the roof */}
          <rect x="39" y="70" width="10" height="10" />
          <rect x="43.5" y="70" width="1" height="10" fill="#F5ECDF" />
          <rect x="39" y="74.5" width="10" height="1" fill="#F5ECDF" />
          {/* Underline */}
          <rect x="30" y="86" width="28" height="1.6" />
        </g>

        {/* ABI text */}
        <text
          x="86"
          y="62"
          fill={text}
          fontFamily="'Playfair Display', Georgia, serif"
          fontSize="54"
          fontWeight="700"
          letterSpacing="4"
        >
          ABI
        </text>

        {/* CONCIERGERIE baseline */}
        <text
          x="92"
          y="84"
          fill={baseline}
          fontFamily="'Inter', system-ui, sans-serif"
          fontSize="10"
          letterSpacing="5"
          fontWeight="500"
        >
          CONCIERGERIE
        </text>
      </svg>
    </Link>
  );
}
