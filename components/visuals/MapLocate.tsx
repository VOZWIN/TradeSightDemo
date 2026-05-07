/**
 * Locate screen — dark map with blueprint grid, roads, property highlight,
 * and an animated GPS pin drop.
 */
export default function MapLocate() {
  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        background:
          "linear-gradient(180deg, #0d1217 0%, #11181f 60%, #0a1014 100%)",
        overflow: "hidden",
      }}
    >
      {/* blueprint grid */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,.04) 0 1px, transparent 1px 28px), repeating-linear-gradient(90deg, rgba(255,255,255,.04) 0 1px, transparent 1px 28px)",
        }}
      />

      {/* abstract block grid (city blocks) */}
      <svg
        viewBox="0 0 412 540"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <defs>
          <pattern id="blocks" width="120" height="160" patternUnits="userSpaceOnUse">
            <rect width="120" height="160" fill="#0d141b" />
            <rect x="6" y="6" width="108" height="148" fill="#11171c" />
          </pattern>
        </defs>
        <rect width="412" height="540" fill="url(#blocks)" opacity="0.5" />

        {/* Roads */}
        <line x1="0" y1="180" x2="412" y2="180" stroke="#1a2530" strokeWidth="14" />
        <line x1="0" y1="180" x2="412" y2="180" stroke="#26303a" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="0" y1="380" x2="412" y2="380" stroke="#1a2530" strokeWidth="10" />
        <line x1="160" y1="0" x2="160" y2="540" stroke="#1a2530" strokeWidth="12" />
        <line x1="160" y1="0" x2="160" y2="540" stroke="#26303a" strokeWidth="1" strokeDasharray="6 6" />
        <line x1="320" y1="0" x2="320" y2="540" stroke="#1a2530" strokeWidth="8" />

        {/* Property highlight (geo-green outline) */}
        <rect
          x="180"
          y="200"
          width="120"
          height="160"
          fill="rgb(110 207 159 / 0.06)"
          stroke="rgb(110 207 159)"
          strokeWidth="1.5"
          strokeDasharray="0"
        />
        <rect
          x="184"
          y="204"
          width="112"
          height="152"
          fill="none"
          stroke="rgb(110 207 159 / 0.4)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {/* Compass */}
        <g transform="translate(370, 40)">
          <circle r="14" fill="none" stroke="rgb(232 160 32)" strokeWidth="1" />
          <line y2="-12" stroke="rgb(232 160 32)" strokeWidth="2" />
          <text y="-15" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="rgb(232 160 32)">
            N
          </text>
        </g>
      </svg>

      {/* Coords */}
      <div
        className="font-mono"
        style={{
          position: "absolute",
          top: 12,
          left: 16,
          fontSize: 10,
          color: "rgb(var(--geo-bright))",
          letterSpacing: "0.1em",
        }}
      >
        📍 43.6532° N · 79.3832° W
      </div>

      {/* Acquired badge */}
      <div
        className="font-mono"
        style={{
          position: "absolute",
          top: 12,
          right: 16,
          fontSize: 9,
          padding: "3px 8px",
          background: "rgb(var(--geo))",
          color: "#fff",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
        }}
      >
        GPS · ACQUIRED
      </div>

      {/* Scale bar */}
      <div
        className="font-mono"
        style={{
          position: "absolute",
          bottom: 12,
          left: 16,
          fontSize: 9,
          color: "#fff",
          letterSpacing: "0.1em",
          display: "flex",
          alignItems: "center",
          gap: 6,
          opacity: 0.8,
        }}
      >
        <span style={{ display: "block", width: 60, height: 2, background: "#fff" }} />
        <span>50 M</span>
      </div>

      {/* Pin */}
      <div
        aria-hidden
        className="animate-pin-drop"
        style={{
          position: "absolute",
          left: "58%",
          top: "52%",
          fontSize: 44,
          lineHeight: 1,
          color: "rgb(var(--geo-bright))",
          filter: "drop-shadow(0 6px 10px rgba(0,0,0,0.7))",
          transform: "translate(-50%, -100%)",
        }}
      >
        ▼
      </div>

      {/* Pulse ring under pin */}
      <span
        aria-hidden
        className="animate-halo-out"
        style={{
          position: "absolute",
          left: "58%",
          top: "52%",
          transform: "translate(-50%, -50%)",
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: "2px solid rgb(var(--geo-bright))",
          opacity: 0.6,
        }}
      />
    </div>
  );
}
