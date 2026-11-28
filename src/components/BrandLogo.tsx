interface BrandLogoProps {
  size?: number;
  variant?: "default" | "light";
  className?: string;
}

export function BrandLogo({
  size = 36,
  variant = "default",
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 40 40"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="12"
        fill={isLight ? "var(--color-paper-2)" : "var(--color-accent)"}
      />
      <path
        d="M12 13.5H28"
        stroke={isLight ? "var(--color-accent)" : "var(--color-accent-ink)"}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M20 13.5V29"
        stroke={isLight ? "var(--color-accent)" : "var(--color-accent-ink)"}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <circle
        cx="20"
        cy="21"
        r="5.5"
        fill={isLight ? "var(--color-paper-3)" : "var(--color-accent-2)"}
        stroke="var(--color-peach)"
        strokeWidth="1.8"
      />
      <circle cx="20" cy="21" r="2.4" fill="var(--color-peach)" />
    </svg>
  );
}
