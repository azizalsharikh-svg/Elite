// The brand's own line set: 24px grid, stroke 1.8, round caps/joins, no fill.
type IconName =
  | "arrow"
  | "back"
  | "close"
  | "check"
  | "plus"
  | "calendar"
  | "wallet"
  | "chevron-down"
  | "menu"
  | "instagram";

const paths: Record<IconName, React.ReactNode> = {
  arrow: <path d="M4 12h16M14 6l6 6-6 6" />,
  back: <path d="M20 12H4M10 6l-6 6 6 6" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  plus: <path d="M12 5v14M5 12h14" />,
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </>
  ),
  wallet: (
    <>
      <path d="M3.5 6.5h15v13h-15z" />
      <path d="M14 13h6.5v-3H14a1.5 1.5 0 000 3z" />
      <path d="M5 6.5L16 3.5v3" />
    </>
  ),
  "chevron-down": <path d="M6 9l6 6 6-6" />,
  menu: <path d="M4 8h16M4 16h16" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </>
  ),
};

const directional: IconName[] = ["arrow", "back"];

export function Icon({
  name,
  className = "",
  size,
  label,
}: {
  name: IconName;
  className?: string;
  size?: number;
  label?: string;
}) {
  const flip = directional.includes(name) ? " flip" : "";
  return (
    <svg
      viewBox="0 0 24 24"
      className={`icon${flip} ${className}`}
      style={size ? { width: size, height: size } : undefined}
      aria-hidden={label ? undefined : true}
      role={label ? "img" : undefined}
      aria-label={label}
    >
      {paths[name]}
    </svg>
  );
}

export function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 004.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0012.04 2zm5.8 14.03c-.24.68-1.42 1.3-1.95 1.34-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.83s.71-2.01.96-2.28c.25-.27.55-.34.73-.34h.52c.17 0 .4-.06.62.47.24.55.8 1.92.87 2.06.07.14.11.3.02.48-.09.18-.14.3-.27.46-.14.16-.29.36-.41.48-.14.14-.28.29-.12.56.16.27.71 1.17 1.52 1.89 1.04.93 1.92 1.22 2.19 1.36.27.14.43.11.59-.07.16-.18.68-.79.86-1.06.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.34z" />
    </svg>
  );
}
