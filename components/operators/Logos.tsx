export function WaveLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="10" fill="#1DC8F2" />
      <path
        d="M8 23 C 12 15, 16 31, 20 23 C 24 15, 28 31, 32 23"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M8 15 C 12 11, 16 19, 20 15"
        stroke="white"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}

export function OrangeMoneyLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="4" fill="#FF7900" />
      <text
        x="20"
        y="18"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="900"
        fontSize="9"
        fill="white"
      >
        orange
      </text>
      <text
        x="20"
        y="30"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="700"
        fontSize="7"
        fill="white"
        opacity="0.95"
      >
        money
      </text>
    </svg>
  );
}

export function FreeMoneyLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="8" fill="#CC0033" />
      <text
        x="20"
        y="18"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="900"
        fontSize="10"
        fill="white"
      >
        free
      </text>
      <text
        x="20"
        y="30"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="500"
        fontSize="7"
        fill="white"
        opacity="0.9"
      >
        money
      </text>
    </svg>
  );
}

export function WizallLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="8" fill="#FFC72C" />
      <text
        x="20"
        y="24"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="900"
        fontSize="11"
        fill="#141112"
      >
        wizall
      </text>
    </svg>
  );
}

export function KpayLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <rect width="40" height="40" rx="8" fill="#6A1B9A" />
      <text
        x="20"
        y="25"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="900"
        fontSize="14"
        fill="white"
      >
        K
      </text>
      <text
        x="20"
        y="33"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="700"
        fontSize="5"
        fill="white"
        letterSpacing="1"
      >
        PAY
      </text>
    </svg>
  );
}

export function CardLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={className} aria-hidden>
      <rect width="60" height="40" rx="8" fill="#1B1512" />
      {/* Visa */}
      <text
        x="18"
        y="19"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="900"
        fontSize="9"
        fill="#F7B600"
      >
        VISA
      </text>
      {/* Mastercard circles */}
      <g transform="translate(32, 22)">
        <circle cx="7" cy="7" r="7" fill="#EB001B" opacity="0.9" />
        <circle cx="14" cy="7" r="7" fill="#F79E1B" opacity="0.9" />
        <path
          d="M 10.5 2 A 7 7 0 0 1 10.5 12 A 7 7 0 0 1 10.5 2 Z"
          fill="#FF5F00"
        />
      </g>
      <text
        x="30"
        y="12"
        textAnchor="middle"
        fontFamily="Helvetica, Arial, sans-serif"
        fontWeight="500"
        fontSize="5"
        fill="white"
        opacity="0.6"
        letterSpacing="1.5"
      >
        BANK CARD
      </text>
    </svg>
  );
}
