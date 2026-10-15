// Real brand logos. Each component just displays the official image file
// from /public/operators/. CardLogo stays an SVG (Visa + Mastercard combined).

export function WaveLogo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/operators/wave.jpg" alt="Wave" className={`object-contain rounded-lg ${className}`} />
  );
}

export function OrangeMoneyLogo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/operators/orange-money.png" alt="Orange Money" className={`object-contain ${className}`} />
  );
}

export function FreeMoneyLogo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/operators/free-money.png" alt="Free Money" className={`object-contain ${className}`} />
  );
}

export function WizallLogo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/operators/wizall.png" alt="Wizall Money" className={`object-contain rounded-lg ${className}`} />
  );
}

export function KpayLogo({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/operators/kpay.jpg" alt="Kpay" className={`object-contain rounded-lg ${className}`} />
  );
}

export function CardLogo({ className = "" }: { className?: string }) {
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
