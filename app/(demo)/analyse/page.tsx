import StatusBar from "@/components/StatusBar";
import AppBar from "@/components/AppBar";
import ScreenContainer from "@/components/ScreenContainer";
import StatCard from "@/components/StatCard";
import Fab from "@/components/Fab";
import { AUTO_INSERTED, DETECTED_ITEMS, QUOTE } from "@/lib/demo-data";
import { confPct } from "@/lib/utils";

export default function AnalysePage() {
  return (
    <ScreenContainer>
      <StatusBar liveTag="◷ ANALYSING" />
      <AppBar
        title="ANALYSE"
        meta="STEP 03 OF 04"
        back="/capture"
      />

      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: 96 }}>
        <div style={{ padding: "16px 16px 0" }}>
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              color: "rgb(var(--amber))",
              textTransform: "uppercase",
            }}
          >
            // ANALYSIS COMPLETE
          </div>
          <h1
            className="font-display"
            style={{
              fontSize: 36,
              letterSpacing: "0.02em",
              lineHeight: 0.95,
              color: "rgb(var(--steel))",
              marginTop: 6,
            }}
          >
            {QUOTE.itemsDetected} ITEMS<br />
            <span style={{ color: "rgb(var(--ink))" }}>DETECTED.</span>
          </h1>
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              color: "rgb(var(--slate))",
              letterSpacing: "0.1em",
              marginTop: 8,
              textTransform: "uppercase",
            }}
          >
            CV · cross-referenced against {QUOTE.rooms} rooms · 3 code layers
          </div>
        </div>

        <div
          className="grid gap-2 px-4"
          style={{ gridTemplateColumns: "1fr 1fr", marginTop: 14 }}
        >
          <StatCard value={`${QUOTE.avgConfidence}%`} label="Avg confidence" tone="amber" />
          <StatCard
            value={String(QUOTE.autoLines)}
            label="Auto-inserted lines"
            tone="geo"
            hint="📍 code-required"
          />
        </div>

        {/* Detected list */}
        <div
          className="font-mono px-4"
          style={{
            fontSize: 10,
            letterSpacing: "0.16em",
            color: "rgb(var(--slate))",
            textTransform: "uppercase",
            paddingTop: 22,
            paddingBottom: 6,
          }}
        >
          // DETECTED · {DETECTED_ITEMS.length} types
        </div>
        <div
          style={{
            background: "#fff",
            border: "1px solid rgb(var(--rule))",
            margin: "0 16px",
          }}
        >
          {DETECTED_ITEMS.map((d, i) => (
            <div
              key={i}
              style={{
                padding: "12px 14px",
                borderBottom:
                  i < DETECTED_ITEMS.length - 1 ? "1px dashed rgb(var(--rule))" : "none",
                display: "grid",
                gridTemplateColumns: "1fr auto auto",
                gap: 10,
                alignItems: "center",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "rgb(var(--ink))" }}>
                  {d.name}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: 9,
                    color: "rgb(var(--slate))",
                    letterSpacing: "0.08em",
                    marginTop: 2,
                  }}
                >
                  conf {confPct(d.confidence)}
                </div>
                {d.note && (
                  <div
                    className="font-mono"
                    style={{
                      fontSize: 9,
                      color: "rgb(var(--rust))",
                      letterSpacing: "0.06em",
                      marginTop: 2,
                    }}
                  >
                    ⚠ {d.note} · {d.citation}
                  </div>
                )}
              </div>
              <span
                className="font-display"
                style={{
                  fontSize: 22,
                  color: "rgb(var(--amber))",
                  letterSpacing: "0.04em",
                }}
              >
                ×{d.qty}
              </span>
              <span
                className="font-mono"
                style={{
                  fontSize: 8,
                  padding: "3px 6px",
                  background: "rgb(var(--paper-dim))",
                  color: "rgb(var(--steel))",
                  letterSpacing: "0.08em",
                }}
              >
                CV
              </span>
            </div>
          ))}
        </div>

        {/* Auto-inserted */}
        <div
          className="font-mono px-4"
          style={{
            fontSize: 10,
            letterSpacing: "0.16em",
            color: "rgb(var(--rust))",
            textTransform: "uppercase",
            paddingTop: 22,
            paddingBottom: 6,
          }}
        >
          // AUTO-INSERTED · {AUTO_INSERTED.length} lines
        </div>
        <div
          style={{
            background: "#fff",
            border: "1px solid rgb(var(--rule))",
            borderLeft: "3px solid rgb(var(--rust))",
            margin: "0 16px",
          }}
        >
          {AUTO_INSERTED.map((a, i) => (
            <div
              key={i}
              style={{
                padding: "12px 14px",
                borderBottom:
                  i < AUTO_INSERTED.length - 1 ? "1px dashed rgb(var(--rule))" : "none",
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: 10,
                alignItems: "center",
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "rgb(var(--ink))" }}>
                  {a.name}
                </div>
                <div
                  className="font-mono"
                  style={{
                    fontSize: 9,
                    color: "rgb(var(--rust))",
                    letterSpacing: "0.08em",
                    marginTop: 2,
                  }}
                >
                  ⚡ AUTO · {a.citation}
                </div>
              </div>
              <span
                className="font-mono"
                style={{
                  fontSize: 8,
                  padding: "3px 6px",
                  background: "rgb(var(--rust) / 0.12)",
                  color: "rgb(var(--rust))",
                  letterSpacing: "0.1em",
                  fontWeight: 700,
                }}
              >
                COMPLIANCE
              </span>
            </div>
          ))}
        </div>
      </div>

      <Fab href="/quote">→ BUILD QUOTE</Fab>
    </ScreenContainer>
  );
}
