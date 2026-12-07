import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

/** Full Avorun wordmark (official vector, extracted from the brand PDF). */
export function Logo({ className, href = "/" }: { className?: string; href?: string }) {
  return (
    <Link href={href} className={cn("inline-flex items-center", className)} aria-label="Avorun home">
      <Image src="/brand/avorun-logo.svg" alt="Avorun" width={118} height={27} priority unoptimized className="h-[26px] w-auto" />
    </Link>
  );
}

/** Standalone Avorun mark (double zig-zag). Inherits colour via currentColor. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="460 196 446 376" className={cn("text-brand-500", className)} aria-hidden fill="currentColor">
      <path d="M 496.52 407.18 L 600.02 303.68 C 611.48 292.22 630.05 292.22 641.51 303.68 L 745.02 407.18 L 786.93 365.69 L 890.22 261.97 C 901.68 250.52 901.68 231.94 890.22 220.48 L 869.48 199.74 L 765.98 303.25 C 754.52 314.7 735.95 314.7 724.49 303.25 L 620.98 199.74 L 579.07 241.23 L 475.78 344.95 C 464.32 356.41 464.32 374.98 475.78 386.44 Z" />
      <path d="M 496.52 568.26 L 600.02 464.75 C 611.48 453.3 630.05 453.3 641.51 464.75 L 745.02 568.26 L 786.93 526.77 L 890.22 423.05 C 901.68 411.59 901.68 393.02 890.22 381.56 L 869.48 360.82 L 765.98 464.32 C 754.52 475.78 735.95 475.78 724.49 464.32 L 620.98 360.82 L 579.07 402.31 L 475.78 506.03 C 464.32 517.48 464.32 536.06 475.78 547.52 Z" />
    </svg>
  );
}
