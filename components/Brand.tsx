// The wave is a logo, never a bullet or divider.
export function WaveMark({ color = "currentColor" }: { color?: string }) {
  return (
    <svg viewBox="0 0 40 20" fill="none" aria-hidden="true">
      <path
        d="M2 6c3-3 6-3 9 0s6 3 9 0 6-3 9 0 6 3 9 0"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M2 14c3-3 6-3 9 0s6 3 9 0 6-3 9 0 6 3 9 0"
        stroke="var(--pool)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <WaveMark />
      <span>Elite</span>
    </span>
  );
}

/* Decorative waves drawn over a water-toned photo stand-in. */
export function WaterLines({ rows = 6 }: { rows?: number }) {
  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="none"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.35 }}
      aria-hidden="true"
    >
      {Array.from({ length: rows }).map((_, i) => (
        <path
          key={i}
          d={`M-20 ${40 + i * 45} q25 -14 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0`}
          stroke={i % 3 === 1 ? "var(--pool)" : "rgba(255,255,255,.5)"}
          strokeWidth="2"
          fill="none"
        />
      ))}
    </svg>
  );
}
