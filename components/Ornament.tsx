export default function Ornament({
  position = "top-right",
  size = 520,
  opacity = 0.08,
}: {
  position?: "top-right" | "top-left" | "bottom-right" | "bottom-left";
  size?: number;
  opacity?: number;
}) {
  const posClasses = {
    "top-right": "top-0 right-0 -translate-y-1/4 translate-x-1/4",
    "top-left": "top-0 left-0 -translate-y-1/4 -translate-x-1/4 -scale-x-100",
    "bottom-right": "bottom-0 right-0 translate-y-1/4 translate-x-1/4 rotate-180",
    "bottom-left": "bottom-0 left-0 translate-y-1/4 -translate-x-1/4 rotate-180 -scale-x-100",
  }[position];

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute ${posClasses}`}
      style={{ width: size, height: size, opacity }}
    >
      <svg viewBox="0 0 400 400" className="h-full w-full">
        <defs>
          <linearGradient id="orn-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C9A66B" />
            <stop offset="100%" stopColor="#9C7A3C" />
          </linearGradient>
        </defs>
        {/* Stylized feather / leaf */}
        <g fill="url(#orn-g)">
          <path d="M200 20 C 250 90, 300 150, 300 240 C 300 320, 250 370, 200 380 C 150 370, 100 320, 100 240 C 100 150, 150 90, 200 20 Z" opacity="0.9"/>
          <path d="M200 40 L 200 370" stroke="#F5ECDF" strokeWidth="1.4" opacity="0.9" fill="none"/>
          {[70,100,130,160,190,220,250,280,310,340].map((y,i)=>(
            <g key={i}>
              <path d={`M200 ${y} L ${200-60+i*3} ${y+25}`} stroke="#F5ECDF" strokeWidth="1" opacity="0.7" fill="none"/>
              <path d={`M200 ${y} L ${200+60-i*3} ${y+25}`} stroke="#F5ECDF" strokeWidth="1" opacity="0.7" fill="none"/>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
