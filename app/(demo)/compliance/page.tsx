import StatusBar from "@/components/StatusBar";
import AppBar from "@/components/AppBar";
import ScreenContainer from "@/components/ScreenContainer";
import BottomNav from "@/components/BottomNav";
import TierRow from "@/components/TierRow";
import { AUTO_INSERTED_SUMMARY, CODE_STACK } from "@/lib/demo-data";

export default function CompliancePage() {
  return (
    <ScreenContainer>
      <StatusBar liveTag="📍 LIVE" />
      <AppBar
        title="COMPLIANCE"
        meta="3 LAYERS ACTIVE"
        back="/quote"
      />

      <div
        className="bp-grid-paper flex-1 overflow-y-auto"
        style={{ paddingBottom: 12 }}
      >
        <div style={{ padding: "16px 16px 0" }}>
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              color: "rgb(var(--geo))",
              textTransform: "uppercase",
            }}
          >
            // COMPLIANCE.CHECK
          </div>
          <h1
            className="font-display"
            style={{
              fontSize: 32,
              letterSpacing: "0.02em",
              lineHeight: 0.95,
              color: "rgb(var(--steel))",
              marginTop: 6,
            }}
          >
            THREE LAYERS<br />
            <span className="tape-geo" style={{ display: "inline-block" }}>
              CHECKED.
            </span>
          </h1>
        </div>

        {/* All Clear banner */}
        <div
          style={{
            margin: "16px",
            background: "rgb(var(--geo))",
            color: "#fff",
            padding: "16px 18px",
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: "50%",
              background: "#fff",
              color: "rgb(var(--geo))",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <div>
            <div
              className="font-mono"
              style={{
                fontSize: 10,
                letterSpacing: "0.14em",
                color: "rgb(var(--geo-light))",
                textTransform: "uppercase",
              }}
            >
              // STATUS
            </div>
            <div
              className="font-display"
              style={{ fontSize: 28, letterSpacing: "0.04em", lineHeight: 1, marginTop: 2 }}
            >
              ALL CLEAR
            </div>
            <div
              className="font-mono"
              style={{
                fontSize: 10,
                color: "rgb(var(--geo-light))",
                letterSpacing: "0.06em",
                marginTop: 4,
              }}
            >
              24 rules checked · 0 violations
            </div>
          </div>
        </div>

        {/* Tier cards */}
        <div style={{ padding: "0 16px" }}>
          <TierRow {...CODE_STACK.federal} />
          <TierRow {...CODE_STACK.provincial} />
          <TierRow {...CODE_STACK.municipal} />
        </div>

        {/* Auto-inserted panel */}
        <div
          style={{
            margin: "16px",
            background: "#fff",
            border: "1px solid rgb(var(--amber))",
            borderLeft: "4px solid rgb(var(--amber))",
            padding: "14px 16px",
          }}
        >
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              letterSpacing: "0.16em",
              color: "rgb(var(--amber))",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            ⚡ AUTO-INSERTED · {AUTO_INSERTED_SUMMARY.length} LINES
          </div>
          <div style={{ marginTop: 12 }}>
            {AUTO_INSERTED_SUMMARY.map((a, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "auto 1fr",
                  gap: 12,
                  padding: "8px 0",
                  borderBottom:
                    i < AUTO_INSERTED_SUMMARY.length - 1 ? "1px dashed rgb(var(--rule))" : "none",
                  alignItems: "baseline",
                }}
              >
                <span
                  className="font-mono"
                  style={{
                    fontSize: 9,
                    padding: "3px 7px",
                    background: "rgb(var(--ink))",
                    color: "rgb(var(--amber))",
                    letterSpacing: "0.08em",
                  }}
                >
                  {a.code}
                </span>
                <span style={{ fontSize: 12, color: "rgb(var(--ink))", lineHeight: 1.4 }}>
                  {a.note}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </ScreenContainer>
  );
}
