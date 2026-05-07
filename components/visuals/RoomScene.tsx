/**
 * Capture screen — viewfinder rendering of a bathroom-ish room,
 * with detection chips overlaid in amber and a sweeping scan line.
 */
export default function RoomScene() {
  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        background:
          "radial-gradient(ellipse at 50% 35%, rgba(232,160,32,0.07), transparent 60%), linear-gradient(180deg, #0e161e 0%, #1a242f 50%, #060a0e 100%)",
        overflow: "hidden",
      }}
    >
      {/* corner brackets */}
      <i style={{ position: "absolute", top: 70, left: 16, width: 22, height: 22, border: "2px solid rgb(var(--amber))", borderRight: 0, borderBottom: 0 }} />
      <i style={{ position: "absolute", top: 70, right: 16, width: 22, height: 22, border: "2px solid rgb(var(--amber))", borderLeft: 0, borderBottom: 0 }} />
      <i style={{ position: "absolute", bottom: 130, left: 16, width: 22, height: 22, border: "2px solid rgb(var(--amber))", borderRight: 0, borderTop: 0 }} />
      <i style={{ position: "absolute", bottom: 130, right: 16, width: 22, height: 22, border: "2px solid rgb(var(--amber))", borderLeft: 0, borderTop: 0 }} />

      {/* Scene SVG (rendered room with perspective) */}
      <svg
        viewBox="0 0 412 720"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <pattern id="floor-tex" width="40" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(0)">
            <line x1="0" y1="20" x2="40" y2="20" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
          </pattern>
          <linearGradient id="wall-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2b3a4a" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#1a242f" stopOpacity="0.5" />
          </linearGradient>
          <radialGradient id="ceiling-light" cx="50%" cy="0%" r="40%">
            <stop offset="0%" stopColor="rgb(252,212,122)" stopOpacity="0.32" />
            <stop offset="80%" stopColor="rgb(252,212,122)" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* back wall */}
        <polygon points="80,160 332,160 360,400 52,400" fill="url(#wall-grad)" />
        {/* left wall */}
        <polygon points="0,80 80,160 52,400 0,520" fill="rgba(43,58,74,0.35)" />
        {/* right wall */}
        <polygon points="412,80 332,160 360,400 412,520" fill="rgba(43,58,74,0.45)" />
        {/* floor */}
        <polygon points="52,400 360,400 412,720 0,720" fill="#0c1115" />
        <rect x="0" y="400" width="412" height="320" fill="url(#floor-tex)" />

        {/* perspective lines on floor */}
        <line x1="206" y1="400" x2="0" y2="720" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <line x1="206" y1="400" x2="412" y2="720" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
        <line x1="206" y1="400" x2="206" y2="720" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

        {/* ceiling fixture & light */}
        <circle cx="206" cy="190" r="12" fill="#11181f" stroke="#2a3540" />
        <circle cx="206" cy="190" r="5" fill="rgb(252,212,122)" opacity="0.95" />
        <ellipse cx="206" cy="280" rx="120" ry="80" fill="url(#ceiling-light)" />

        {/* sconce (left wall) */}
        <rect x="36" y="240" width="14" height="22" fill="#11181f" stroke="#2a3540" />
        <circle cx="43" cy="246" r="4" fill="rgb(252,212,122)" opacity="0.7" />

        {/* breaker panel (right wall) */}
        <rect x="350" y="220" width="38" height="68" fill="#0d141a" stroke="#2a3540" />
        <rect x="354" y="226" width="30" height="6" fill="#1a242f" />
        {/* breakers */}
        {[0, 1, 2, 3].map((r) => (
          <g key={r}>
            <rect x={356} y={236 + r * 11} width={12} height={8} fill="#1f2a35" stroke="#2a3540" strokeWidth="0.5" />
            <rect x={370} y={236 + r * 11} width={12} height={8} fill="#1f2a35" stroke="#2a3540" strokeWidth="0.5" />
          </g>
        ))}

        {/* double-gang switch on left wall */}
        <rect x="42" y="320" width="20" height="30" fill="#11181f" stroke="#2a3540" />
        <rect x="46" y="324" width="5" height="12" fill="#1a242f" />
        <rect x="53" y="324" width="5" height="12" fill="#1a242f" />

        {/* duplex outlets along baseboard */}
        {[
          { x: 88, y: 388 },
          { x: 168, y: 388 },
          { x: 248, y: 388 },
          { x: 322, y: 388 },
        ].map((p, i) => (
          <g key={i}>
            <rect x={p.x} y={p.y} width={16} height={22} fill="#11181f" stroke="#2a3540" />
            <circle cx={p.x + 5} cy={p.y + 6} r={1.2} fill="#0a0d10" />
            <circle cx={p.x + 11} cy={p.y + 6} r={1.2} fill="#0a0d10" />
            <circle cx={p.x + 5} cy={p.y + 16} r={1.2} fill="#0a0d10" />
            <circle cx={p.x + 11} cy={p.y + 16} r={1.2} fill="#0a0d10" />
          </g>
        ))}

        {/* center crosshair */}
        <line x1="206" y1="80" x2="206" y2="600" stroke="rgba(232,160,32,0.18)" strokeDasharray="2 4" />
        <line x1="20" y1="380" x2="392" y2="380" stroke="rgba(232,160,32,0.18)" strokeDasharray="2 4" />
        <circle cx="206" cy="380" r="4" fill="none" stroke="rgb(var(--amber))" strokeWidth="1" />
      </svg>

      {/* DETECTION CHIPS — positioned over scene */}
      {/* Ceiling fixture */}
      <DetChip top={170} left={188} w={36} h={32} label="CEIL.FIX · 0.97" delay={0} />
      {/* Wall sconce (left) */}
      <DetChip top={228} left={26} w={32} h={42} label="SCONCE · 0.91" delay={300} />
      {/* Switch (left, double-gang) */}
      <DetChip top={310} left={32} w={36} h={48} label="SWITCH × 2 · 0.96" delay={500} />
      {/* Panel (right) */}
      <DetChip top={210} left={342} w={56} h={88} label="PANEL · 200A · 0.99" delay={700} geo />
      {/* Outlets row (one box wrapping all four) */}
      <DetChip top={376} left={78} w={262} h={42} label="OUTLETS × 4 · 0.94" delay={900} />

      {/* Animated scan line */}
      <span
        aria-hidden
        className="animate-scan"
        style={{
          position: "absolute",
          left: 28,
          right: 28,
          height: 2,
          background:
            "linear-gradient(90deg, transparent, rgb(var(--amber-light)), transparent)",
          boxShadow: "0 0 16px rgba(252,212,122,0.6)",
          zIndex: 4,
        }}
      />
    </div>
  );
}

function DetChip({
  top,
  left,
  w,
  h,
  label,
  delay,
  geo = false,
}: {
  top: number;
  left: number;
  w: number;
  h: number;
  label: string;
  delay: number;
  geo?: boolean;
}) {
  return (
    <div
      className="animate-det-in"
      style={{
        position: "absolute",
        top,
        left,
        width: w,
        height: h,
        border: `1.5px solid ${geo ? "rgb(var(--geo-bright))" : "rgb(var(--amber))"}`,
        background: geo ? "rgb(110 207 159 / 0.1)" : "rgb(232 160 32 / 0.08)",
        animationDelay: `${delay}ms`,
        zIndex: 3,
      }}
    >
      <span
        className="font-mono"
        style={{
          position: "absolute",
          top: -16,
          left: -1.5,
          background: geo ? "rgb(var(--geo))" : "rgb(var(--amber))",
          color: geo ? "rgb(var(--geo-light))" : "rgb(var(--ink))",
          fontSize: 9,
          padding: "2px 6px",
          letterSpacing: "0.04em",
          fontWeight: 700,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
}
