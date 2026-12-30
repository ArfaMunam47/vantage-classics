import type { WheelDesignId } from "@/lib/vehicleCatalog";

export function VehicleWheelPreview({
  design,
  active,
  size = 44,
}: {
  design: WheelDesignId;
  active: boolean;
  size?: number;
}) {
  const strokeMain = active ? "#e7d4b3" : "#b9bec8";
  const strokeMuted = active ? "#a8916d" : "#646973";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Tire */}
      <circle cx="32" cy="32" r="29" fill="#0d0e11" stroke="#2c2f36" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="23.5" fill="none" stroke="#1e2026" strokeWidth="1" />
      {/* Outer alloy rim barrel */}
      <circle
        cx="32"
        cy="32"
        r="21"
        fill={design === "graphite" ? "#1d1f24" : "#14161a"}
        stroke={design === "chrome" ? "#e9edf2" : strokeMain}
        strokeWidth={design === "chrome" ? "3" : "2"}
      />
      <circle cx="32" cy="32" r="18" fill="none" stroke={strokeMuted} strokeWidth="0.7" />

      {design === "wire" && (
        <g stroke={strokeMain} strokeWidth="0.85" strokeOpacity="0.92">
          {Array.from({ length: 18 }).map((_, i) => {
            const a1 = (i * Math.PI * 2) / 18;
            const a2 = a1 + 0.55;
            const a3 = a1 - 0.55;
            return (
              <g key={i}>
                <line
                  x1={32 + Math.cos(a1) * 6.5}
                  y1={32 + Math.sin(a1) * 6.5}
                  x2={32 + Math.cos(a2) * 18.5}
                  y2={32 + Math.sin(a2) * 18.5}
                />
                <line
                  x1={32 + Math.cos(a1) * 6.5}
                  y1={32 + Math.sin(a1) * 6.5}
                  x2={32 + Math.cos(a3) * 18.5}
                  y2={32 + Math.sin(a3) * 18.5}
                  strokeOpacity="0.55"
                />
              </g>
            );
          })}
          <circle cx="32" cy="32" r="6" fill="#23262c" stroke={strokeMain} strokeWidth="1.2" />
          <line x1="25" y1="32" x2="39" y2="32" stroke={strokeMain} strokeWidth="2.1" />
        </g>
      )}

      {design === "five-spoke" && (
        <g>
          {Array.from({ length: 5 }).map((_, i) => {
            const angle = (i * 360) / 5 - 90;
            return (
              <g key={i} transform={`rotate(${angle} 32 32)`}>
                <path
                  d="M28.8 14.5 L35.2 14.5 L34.2 26.5 L29.8 26.5 Z"
                  fill="#23262d"
                  stroke={strokeMain}
                  strokeWidth="1"
                />
              </g>
            );
          })}
          <circle cx="32" cy="32" r="6.2" fill="#17191d" stroke={strokeMain} strokeWidth="1.2" />
          <circle cx="32" cy="32" r="2.2" fill={strokeMain} />
        </g>
      )}

      {design === "multi-spoke" && (
        <g>
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 360) / 12;
            return (
              <line
                key={i}
                x1="32"
                y1="14"
                x2="32"
                y2="26.5"
                stroke={strokeMain}
                strokeWidth="1.8"
                strokeLinecap="round"
                transform={`rotate(${angle} 32 32)`}
              />
            );
          })}
          <circle cx="32" cy="32" r="6.5" fill="#1c1e23" stroke={strokeMain} strokeWidth="1.2" />
          <circle cx="32" cy="32" r="2.5" fill={strokeMuted} />
        </g>
      )}

      {design === "chrome" && (
        <g>
          <circle cx="32" cy="32" r="16.5" fill="#cfd5de" fillOpacity="0.18" />
          <circle
            cx="32"
            cy="32"
            r="12.5"
            fill="#dfe4ec"
            fillOpacity="0.32"
            stroke="#eef1f6"
            strokeWidth="1.1"
          />
          <circle
            cx="32"
            cy="32"
            r="6.5"
            fill="#eef2f6"
            fillOpacity="0.82"
            stroke="#9ca3af"
            strokeWidth="1"
          />
          {Array.from({ length: 6 }).map((_, i) => {
            const angle = (i * Math.PI * 2) / 6;
            return (
              <circle
                key={i}
                cx={32 + Math.cos(angle) * 14.8}
                cy={32 + Math.sin(angle) * 14.8}
                r="1.1"
                fill="#eef2f6"
              />
            );
          })}
        </g>
      )}

      {design === "graphite" && (
        <g>
          {Array.from({ length: 7 }).map((_, i) => {
            const angle = (i * 360) / 7;
            return (
              <g key={i} transform={`rotate(${angle} 32 32)`}>
                <path
                  d="M29.6 13.8 L34.4 13.8 L33.2 26.8 L30.8 26.8 Z"
                  fill="#40454e"
                  stroke={active ? "#d7c3a0" : "#787e8a"}
                  strokeWidth="0.9"
                />
              </g>
            );
          })}
          <circle cx="32" cy="32" r="6.2" fill="#2b2e35" stroke={strokeMuted} strokeWidth="1.2" />
          <circle cx="32" cy="32" r="2.2" fill={strokeMain} />
        </g>
      )}
    </svg>
  );
}

export function InteriorSwatchPreview({
  leatherHex,
  accentHex,
  stitchHex,
  trimHex,
  grainHex,
  leatherName,
  trimName,
}: {
  leatherHex: string;
  accentHex: string;
  stitchHex: string;
  trimHex: string;
  grainHex: string;
  leatherName: string;
  trimName: string;
}) {
  return (
    <div
      className="relative overflow-hidden rounded-lg border border-white/10"
      aria-label={`Interior preview: ${leatherName} with ${trimName}`}
    >
      <div className="grid h-[76px] grid-cols-[1.35fr_1fr]">
        {/* Leather grain & diamond stitch swatch */}
        <div
          className="relative flex items-end p-3"
          style={{
            background: `linear-gradient(145deg, ${accentHex} 0%, ${leatherHex} 58%, #0a0b0d 135%)`,
          }}
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
          >
            <defs>
              <pattern id="vc-stitch" width="22" height="22" patternUnits="userSpaceOnUse">
                <path
                  d="M0 11 L11 0 L22 11 L11 22 Z"
                  fill="none"
                  stroke={stitchHex}
                  strokeWidth="0.7"
                  strokeDasharray="2 2.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#vc-stitch)" />
          </svg>
          <span className="relative z-10 text-[9px] uppercase tracking-[0.22em] text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            {leatherName}
          </span>
        </div>

        {/* Wood / brushed trim veneer */}
        <div
          className="relative flex items-end border-l border-white/10 p-3"
          style={{
            background: `repeating-linear-gradient(100deg, ${trimHex} 0px, ${grainHex} 6px, ${trimHex} 14px, ${grainHex} 19px)`,
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(0,0,0,0.28) 100%)",
            }}
          />
          <span className="relative z-10 text-[9px] uppercase tracking-[0.2em] text-white/90 drop-shadow-[0_1px_2px_rgba(0,0,0,0.7)]">
            {trimName}
          </span>
        </div>
      </div>
    </div>
  );
}
