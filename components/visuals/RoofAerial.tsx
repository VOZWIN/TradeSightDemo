/**
 * Aerial roof analyser — top-down view with main roof polygon, hip lines,
 * dormer, neighbor properties, compass.
 */
export default function RoofAerial() {
  return (
    <div
      style={{
        position: "relative",
        flex: 1,
        background:
          "radial-gradient(ellipse at 50% 40%, rgba(232,160,32,0.06), transparent 60%), linear-gradient(180deg, #0a0d10 0%, #131a20 50%, #07090c 100%)",
        overflow: "hidden",
      }}
    >
      {/* blueprint grid overlay */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(232,160,32,0.06) 0 1px, transparent 1px 32px), repeating-linear-gradient(90deg, rgba(232,160,32,0.06) 0 1px, transparent 1px 32px)",
        }}
      />

      <svg
        viewBox="0 0 412 540"
        preserveAspectRatio="xMidYMid slice"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        {/* Neighbor properties */}
        <g opacity="0.55">
          <rect x="20" y="40" width="80" height="60" fill="#1a242f" stroke="#2a3540" />
          <line x1="20" y1="70" x2="100" y2="70" stroke="#2a3540" strokeWidth="0.5" />
          <line x1="60" y1="40" x2="60" y2="100" stroke="#2a3540" strokeWidth="0.5" />

          <rect x="320" y="50" width="72" height="56" fill="#1a242f" stroke="#2a3540" />
          <line x1="320" y1="78" x2="392" y2="78" stroke="#2a3540" strokeWidth="0.5" />

          <rect x="20" y="430" width="92" height="80" fill="#1a242f" stroke="#2a3540" />
          <line x1="20" y1="470" x2="112" y2="470" stroke="#2a3540" strokeWidth="0.5" />

          <rect x="296" y="430" width="96" height="80" fill="#1a242f" stroke="#2a3540" />
          <line x1="296" y1="470" x2="392" y2="470" stroke="#2a3540" strokeWidth="0.5" />

          {/* roads */}
          <rect x="0" y="135" width="412" height="14" fill="#0a1014" />
          <line x1="0" y1="142" x2="412" y2="142" stroke="#26303a" strokeWidth="1" strokeDasharray="6 6" />
          <rect x="0" y="395" width="412" height="14" fill="#0a1014" />
          <line x1="0" y1="402" x2="412" y2="402" stroke="#26303a" strokeWidth="1" strokeDasharray="6 6" />
        </g>

        {/* Subject property — main roof outline */}
        <g>
          <polygon
            points="100,170 312,170 332,260 312,380 100,380 80,260"
            fill="rgb(43 58 74 / 0.7)"
            stroke="rgb(var(--amber))"
            strokeWidth="1.8"
          />
          {/* ridge */}
          <line x1="100" y1="275" x2="312" y2="275" stroke="rgb(var(--amber))" strokeWidth="2" />
          {/* hips */}
          <line x1="100" y1="170" x2="206" y2="275" stroke="rgb(232 160 32 / 0.55)" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="312" y1="170" x2="206" y2="275" stroke="rgb(232 160 32 / 0.55)" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="100" y1="380" x2="206" y2="275" stroke="rgb(232 160 32 / 0.55)" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="312" y1="380" x2="206" y2="275" stroke="rgb(232 160 32 / 0.55)" strokeWidth="1.2" strokeDasharray="3 2" />

          {/* Dormer */}
          <rect x="232" y="200" width="50" height="36" fill="rgb(232 160 32 / 0.18)" stroke="rgb(var(--amber))" strokeDasharray="2 2" />

          {/* Plane labels */}
          <text x="120" y="225" fontFamily="JetBrains Mono" fontSize="9" fill="rgb(var(--amber-light))" letterSpacing="0.05em">
            A · 720 SF
          </text>
          <text x="232" y="225" fontFamily="JetBrains Mono" fontSize="9" fill="rgb(var(--ink))" fontWeight="700" letterSpacing="0.05em">
            DORMER
          </text>
          <text x="120" y="335" fontFamily="JetBrains Mono" fontSize="9" fill="rgb(var(--amber-light))" letterSpacing="0.05em">
            C · 720 SF
          </text>
          <text x="232" y="335" fontFamily="JetBrains Mono" fontSize="9" fill="rgb(var(--amber-light))" letterSpacing="0.05em">
            D · 680 SF
          </text>

          {/* Dimensions */}
          <text x="180" y="160" fontFamily="JetBrains Mono" fontSize="9" fill="rgb(var(--amber-light))" letterSpacing="0.05em">
            42 FT
          </text>
          <text x="338" y="280" fontFamily="JetBrains Mono" fontSize="9" fill="rgb(var(--amber-light))" letterSpacing="0.05em">
            28 FT
          </text>
        </g>

        {/* Compass */}
        <g transform="translate(370, 30)">
          <circle r="14" fill="none" stroke="rgb(var(--amber))" strokeWidth="1" />
          <line y2="-12" stroke="rgb(var(--amber))" strokeWidth="2" />
          <text y="-15" textAnchor="middle" fontFamily="JetBrains Mono" fontSize="9" fill="rgb(var(--amber))">
            N
          </text>
        </g>

        {/* Scan line */}
        <rect x="0" y="0" width="412" height="3" fill="rgb(var(--amber-light))" opacity="0.5">
          <animate attributeName="y" from="170" to="380" dur="2.6s" repeatCount="indefinite" />
        </rect>
      </svg>

      {/* Coordinates corner */}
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
        📍 142 OAK ST · TORONTO
      </div>
      <div
        className="font-mono"
        style={{
          position: "absolute",
          top: 12,
          right: 60,
          fontSize: 9,
          color: "rgb(var(--amber))",
          letterSpacing: "0.12em",
        }}
      >
        SAT · 18 IN/PX
      </div>
    </div>
  );
}
