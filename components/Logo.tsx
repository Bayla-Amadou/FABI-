import Link from "next/link";

export default function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const abi = variant === "light" ? "#FBF9F5" : "#0B1E3F";
  const baseline = variant === "light" ? "#E7C765" : "#8E7218";
  return (
    <Link href="/" aria-label="FABI Conciergerie" className={`inline-flex items-center ${className}`}>
      <svg
        viewBox="0 0 260 88"
        className="h-11 md:h-12 w-auto"
        role="img"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fabiGold" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E7C765" />
            <stop offset="55%" stopColor="#C9A227" />
            <stop offset="100%" stopColor="#8E7218" />
          </linearGradient>
        </defs>

        {/* Golden serif F with integrated roof */}
        <g fill="url(#fabiGold)">
          {/* Vertical stem */}
          <rect x="16" y="8" width="10" height="58" />
          {/* Top bar with serif */}
          <path d="M8 8 H50 V17 H26 V17 H8 Z" />
          <rect x="6" y="6" width="4" height="10" />
          <rect x="48" y="6" width="4" height="10" />
          {/* Middle bar */}
          <rect x="16" y="34" width="24" height="8" />
          {/* Bottom serifs on stem */}
          <rect x="10" y="60" width="22" height="6" />
          {/* House roof forming the base of F */}
          <path d="M14 78 L34 60 L54 78 L50 78 L34 66 L18 78 Z" />
          {/* Little window under the roof */}
          <rect x="30" y="70" width="8" height="8" />
          <rect x="33.5" y="70" width="1" height="8" fill="#FBF9F5" />
          <rect x="30" y="73.5" width="8" height="1" fill="#FBF9F5" />
          {/* Small underline */}
          <rect x="24" y="82" width="20" height="1.4" />
        </g>

        {/* ABI text */}
        <g fill={abi} fontFamily="'Cormorant Garamond', 'Playfair Display', Georgia, serif">
          <text x="76" y="60" fontSize="54" fontWeight="500" letterSpacing="6">
            ABI
          </text>
        </g>

        {/* CONCIERGERIE baseline */}
        <text
          x="82"
          y="80"
          fill={baseline}
          fontFamily="'Inter', system-ui, sans-serif"
          fontSize="10"
          letterSpacing="4"
          fontWeight="500"
        >
          CONCIERGERIE
        </text>
      </svg>
    </Link>
  );
}
