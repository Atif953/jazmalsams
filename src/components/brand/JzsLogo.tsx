import { cn } from "@/lib/utils";

interface JzsLogoProps {
  /**
   * "full" renders the approved header/footer lockup (monogram + wordmark + descriptor).
   * "symbol" renders the pure interlocking JZS geometric monogram (FIG 5.0).
   */
  variant?: "full" | "symbol";
  /**
   * Surface tone for foreground ink.
   */
  tone?: "light" | "dark";
  className?: string;
}

/**
 * Approved JAZMALSAMS (JZS) interlocking geometric monogram and wordmark.
 * Vector coordinates match Page 4 of the Phase 1 Master Handover specification.
 */
export function JzsLogo({
  variant = "full",
  tone = "light",
  className,
}: JzsLogoProps) {
  const ink = tone === "light" ? "#FFFFFF" : "#09090B";
  const subInk = tone === "light" ? "#A1A1AA" : "#52525B";

  if (variant === "symbol") {
    return (
      <svg
        width="44"
        height="36"
        viewBox="0 0 44 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="JZS monogram"
        className={cn("shrink-0", className)}
      >
        <rect x="6" y="4" width="4" height="4" fill={ink} />
        <path
          d="M10 11H6V25C6 27.2 4.2 29 2 29H0V33H3C7.4 33 10 29.8 10 25V11Z"
          fill={ink}
        />
        <path d="M13 4H29L18 29H29V33H12L23 8H13V4Z" fill={ink} />
        <path
          d="M42 4H33C30.2 4 28 6.2 28 9V15C28 17.8 30.2 20 33 20H39V29H29V33H39C41.8 33 44 30.8 44 28V21C44 18.2 41.8 16 39 16H32V8H42V4Z"
          fill={ink}
        />
      </svg>
    );
  }

  return (
    <svg
      width="190"
      height="36"
      viewBox="0 0 190 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="JAZMALSAMS — A Gradorra Enterprise"
      className={cn("shrink-0 overflow-visible", className)}
    >
      {/* Interlocking JZS Geometric Monogram */}
      <rect x="6" y="4" width="4" height="4" fill={ink} />
      <path
        d="M10 11H6V25C6 27.2 4.2 29 2 29H0V33H3C7.4 33 10 29.8 10 25V11Z"
        fill={ink}
      />
      <path d="M13 4H29L18 29H29V33H12L23 8H13V4Z" fill={ink} />
      <path
        d="M42 4H33C30.2 4 28 6.2 28 9V15C28 17.8 30.2 20 33 20H39V29H29V33H39C41.8 33 44 30.8 44 28V21C44 18.2 41.8 16 39 16H32V8H42V4Z"
        fill={ink}
      />
      <text
        x="54"
        y="18"
        fill={ink}
        fontFamily="var(--font-space-grotesk), 'Space Grotesk', sans-serif"
        fontWeight="800"
        fontSize="14"
        letterSpacing="1.8"
      >
        JAZMALSAMS
      </text>
      <text
        x="54"
        y="29"
        fill={subInk}
        fontFamily="var(--font-inter), 'Inter', sans-serif"
        fontWeight="600"
        fontSize="7"
        letterSpacing="1.4"
      >
        A GRADORRA ENTERPRISE
      </text>
    </svg>
  );
}
