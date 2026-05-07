import Link from "next/link";
import StatusBar from "@/components/StatusBar";
import AppBar from "@/components/AppBar";
import ScreenContainer from "@/components/ScreenContainer";
import RoofAerial from "@/components/visuals/RoofAerial";
import GeoBadge from "@/components/GeoBadge";
import { ROOF_DATA } from "@/lib/demo-data";

const METRICS = [
  { label: "Area", value: `${ROOF_DATA.totalSqFt.toLocaleString()} SQ FT`, geo: false },
  { label: "Pitch", value: ROOF_DATA.pitch, geo: false },
  { label: "Planes", value: `${ROOF_DATA.planes}+${ROOF_DATA.dormers}`, geo: false },
  { label: "Wind", value: `${ROOF_DATA.windKpa} kPa`, geo: true },
  { label: "Snow", value: `${ROOF_DATA.snowKpa} kPa`, geo: true },
  { label: "Fire", value: ROOF_DATA.fireClass, geo: true },
];

export default function RoofPage() {
  return (
    <ScreenContainer tone="ink">
      <StatusBar tone="dark" liveTag="📍 GPS" />
      <AppBar title="AERIAL ROOF" meta="GEO METRICS · NBCC PT 4" back="/" tone="steel" />

      <RoofAerial />

      {/* Metrics grid */}
      <div
        style={{
          background: "rgb(var(--steel))",
          color: "#fff",
          padding: "16px",
          flexShrink: 0,
          borderTop: "3px solid rgb(var(--geo-bright))",
        }}
      >
        <div
          className="flex items-center justify-between"
          style={{ marginBottom: 10 }}
        >
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              letterSpacing: "0.16em",
              color: "rgb(var(--geo-bright))",
              textTransform: "uppercase",
            }}
          >
            // GEO METRICS · NBCC PART 4
          </div>
          <GeoBadge variant="compact" text="✓ ALL LOADED" />
        </div>

        <div className="grid gap-2" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
          {METRICS.map((m, i) => (
            <div
              key={i}
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgb(var(--rule-dark))",
                borderLeft: m.geo ? "3px solid rgb(var(--geo-bright))" : "3px solid rgb(var(--amber))",
                padding: "10px 12px",
              }}
            >
              <div
                className="font-mono"
                style={{
                  fontSize: 8,
                  color: "rgb(var(--slate))",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                }}
              >
                {m.label}
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: 18,
                  color: m.geo ? "rgb(var(--geo-bright))" : "rgb(var(--amber))",
                  letterSpacing: "0.03em",
                  marginTop: 4,
                  lineHeight: 1,
                }}
              >
                {m.value}
              </div>
            </div>
          ))}
        </div>

        <Link
          href="/quote"
          className="font-mono block w-full"
          style={{
            marginTop: 14,
            padding: "13px",
            background: "rgb(var(--amber))",
            color: "rgb(var(--ink))",
            fontSize: 12,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            fontWeight: 700,
            textAlign: "center",
          }}
        >
          BUILD ROOFING QUOTE →
        </Link>
      </div>
    </ScreenContainer>
  );
}
