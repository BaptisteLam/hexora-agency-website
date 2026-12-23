type Props = {
  /** "light" pour un fond clair, "dark" pour un fond Ink */
  variant?: "light" | "dark";
  size?: number;
  withWordmark?: boolean;
  className?: string;
};

export function LogoMark({ variant = "light", size = 28 }: Pick<Props, "variant" | "size">) {
  const stroke = variant === "dark" ? "#F7F7F5" : "#0A0A0B";
  const face = variant === "dark" ? "#6C6CFF" : "#3A3AFF";
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <polygon points="24,4 41.3,14 24,24 6.7,14" fill={face} />
      <polygon
        points="24,4 41.3,14 41.3,34 24,44 6.7,34 6.7,14"
        stroke={stroke}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <polyline points="6.7,14 24,24 41.3,14" stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
      <line x1="24" y1="24" x2="24" y2="44" stroke={stroke} strokeWidth="3" />
    </svg>
  );
}

export function Logo({ variant = "light", size = 28, withWordmark = true, className = "" }: Props) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark variant={variant} size={size} />
      {withWordmark && <span className="text-[22px] font-semibold tracking-[-0.04em]">hexora</span>}
    </span>
  );
}
