export function WaveLogo({ className = "" }: { className?: string }) {
  // Wave Senegal: carré arrondi bleu turquoise, "W" blanc en forme de vague
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="12" fill="#1DC8F2" />
      {/* W stylisé — formé de deux vagues */}
      <path
        d="M9 18 C 11 18, 12 20, 14 24 C 16 28, 17 32, 19 32 C 21 32, 22 28, 24 24 C 26 20, 27 18, 29 24 C 31 30, 32 32, 34 32 C 36 32, 37 28, 39 20"
        stroke="white"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function OrangeMoneyLogo({ className = "" }: { className?: string }) {
  // Orange Money: carré orange avec "orange" blanc puis "money" gris en dessous
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" fill="#FF7900" />
      <text
        x="24" y="22"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="900" fontSize="10.5" fill="white"
      >
        orange
      </text>
      <text
        x="24" y="35"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="400" fontSize="8.5" fill="white"
        letterSpacing="0.3"
      >
        money
      </text>
    </svg>
  );
}

export function FreeMoneyLogo({ className = "" }: { className?: string }) {
  // Free: fond blanc avec carré rouge Free + "money" en-dessous
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="6" fill="#CC0033" />
      <text
        x="24" y="22"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="900" fontSize="11" fill="white"
      >
        free
      </text>
      <text
        x="24" y="35"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="400" fontSize="7.5" fill="white"
      >
        money
      </text>
    </svg>
  );
}

export function WizallLogo({ className = "" }: { className?: string }) {
  // Wizall: jaune/orange avec texte "wizall" noir
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="8" fill="#FFC72C" />
      <text
        x="24" y="29"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="900" fontSize="11.5" fill="#141112"
        letterSpacing="-0.3"
      >
        wizall
      </text>
    </svg>
  );
}

export function KpayLogo({ className = "" }: { className?: string }) {
  // Kpay: violet avec "K" large blanc + "pay" en dessous
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="8" fill="#6A1B9A" />
      <text
        x="24" y="25"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="900" fontSize="16" fill="white"
      >
        K
      </text>
      <text
        x="24" y="37"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="700" fontSize="7" fill="white"
        letterSpacing="1.5"
      >
        PAY
      </text>
    </svg>
  );
}

export function CardLogo({ className = "" }: { className?: string }) {
  // Carte bancaire : fond foncé + Visa doré + anneaux Mastercard
  return (
    <svg viewBox="0 0 72 48" className={className} aria-hidden>
      <rect width="72" height="48" rx="8" fill="#1B1512" />
      <text
        x="21" y="22"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="900" fontSize="10" fill="#F7B600"
        letterSpacing="0.5"
      >
        VISA
      </text>
      <g transform="translate(38, 25)">
        <circle cx="8" cy="8" r="8" fill="#EB001B" opacity="0.92" />
        <circle cx="18" cy="8" r="8" fill="#F79E1B" opacity="0.92" />
        <path d="M 13 2 A 8 8 0 0 1 13 14 A 8 8 0 0 1 13 2 Z" fill="#FF5F00" />
      </g>
      <text
        x="36" y="12"
        textAnchor="middle"
        fontFamily="Helvetica Neue, Helvetica, Arial, sans-serif"
        fontWeight="500" fontSize="5" fill="white"
        opacity="0.65" letterSpacing="1.5"
      >
        CARTE BANCAIRE
      </text>
    </svg>
  );
}
