import Link from "next/link";
import Image from "next/image";

export default function Logo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const src = variant === "light" ? "/logo-white.png" : "/logo.png";
  return (
    <Link href="/" aria-label="FABI Conciergerie" className={`inline-flex items-center ${className}`}>
      <Image
        src={src}
        alt="FABI Conciergerie"
        width={240}
        height={150}
        priority
        className="h-16 md:h-20 w-auto"
      />
    </Link>
  );
}
