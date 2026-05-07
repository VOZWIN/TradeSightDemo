import Link from "next/link";
import StatusBar from "@/components/StatusBar";
import AppBar from "@/components/AppBar";
import ScreenContainer from "@/components/ScreenContainer";
import StatCard from "@/components/StatCard";
import { CLIENT, QUOTE } from "@/lib/demo-data";
import { fmt } from "@/lib/utils";

export default function SentPage() {
  return (
    <ScreenContainer tone="ink">
      <StatusBar tone="dark" liveTag="✓ DELIVERED" />
      <AppBar
        title="SENT"
        meta={`${QUOTE.id} · 9:46`}
        back="/pdf"
        tone="transparent"
      />

      <div
        className="flex-1 overflow-y-auto bp-grid"
        style={{
          background:
            "radial-gradient(ellipse at 50% 25%, rgba(110,207,159,0.16), transparent 60%), rgb(var(--ink))",
          padding: "24px 20px",
          color: "#fff",
          textAlign: "center",
          position: "relative",
        }}
      >
        {/* Big checkmark */}
        <div
          style={{
            display: "inline-block",
            position: "relative",
            margin: "20px auto 24px",
          }}
        >
          <span
            aria-hidden
            className="animate-halo-out"
            style={{
              position: "absolute",
              inset: -16,
              background: "rgb(var(--geo-bright))",
              borderRadius: "50%",
              opacity: 0.3,
            }}
          />
          <div
            className="animate-mark-in font-display"
            style={{
              position: "relative",
              width: 96,
              height: 96,
              background: "rgb(var(--geo))",
              color: "#fff",
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              fontSize: 56,
              lineHeight: 1,
              border: "3px solid rgb(var(--geo-bright))",
            }}
          >
            ✓
          </div>
        </div>

        <div
          className="font-mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.18em",
            color: "rgb(var(--geo-bright))",
            textTransform: "uppercase",
          }}
        >
          // QUOTE.DELIVERED
        </div>
        <h1
          className="font-display"
          style={{
            fontSize: 38,
            letterSpacing: "0.03em",
            lineHeight: 0.95,
            marginTop: 8,
          }}
        >
          SENT TO {CLIENT.name.split(" ")[0].toUpperCase()} {CLIENT.name.split(" ")[1].toUpperCase()}.
        </h1>
        <div
          className="font-mono"
          style={{
            fontSize: 10,
            color: "#a9b6c0",
            letterSpacing: "0.08em",
            marginTop: 8,
          }}
        >
          {CLIENT.email} · 07 May · 9:46 AM
        </div>

        {/* Metrics */}
        <div
          className="grid gap-2"
          style={{ gridTemplateColumns: "1fr 1fr", marginTop: 24, textAlign: "left" }}
        >
          <StatCard value={`$${fmt(QUOTE.total).replace(".00", "")}`} label="Quoted" tone="amber" hint="Q-2856 · CAD" />
          <StatCard value={`${QUOTE.timeSavedHours}H`} label="Time saved" tone="geo" hint="vs. manual quote" />
        </div>

        {/* Next steps panel */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgb(var(--rule-dark))",
            padding: "16px 18px",
            marginTop: 18,
            textAlign: "left",
          }}
        >
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              color: "rgb(var(--amber))",
              textTransform: "uppercase",
              fontWeight: 700,
            }}
          >
            // NEXT STEPS
          </div>
          <ul style={{ listStyle: "none", padding: 0, margin: "10px 0 0", display: "flex", flexDirection: "column", gap: 10 }}>
            {[
              { k: "01", t: "Client gets the quote link by email + SMS — auto-tracked when opened." },
              { k: "02", t: "On accept, deposit (30%) charged via Stripe and ESA inspection booked." },
              { k: "03", t: "Code citations + work order auto-pushed to QuickBooks." },
            ].map((step) => (
              <li key={step.k} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <span
                  className="font-mono"
                  style={{
                    fontSize: 10,
                    color: "rgb(var(--amber))",
                    letterSpacing: "0.1em",
                    flexShrink: 0,
                    width: 24,
                    paddingTop: 2,
                  }}
                >
                  {step.k}
                </span>
                <span style={{ fontSize: 12, color: "#cfd6dc", lineHeight: 1.5 }}>{step.t}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
          <Link
            href="/locate"
            className="font-mono"
            style={{
              padding: 13,
              background: "rgb(var(--amber))",
              color: "rgb(var(--ink))",
              fontSize: 12,
              letterSpacing: "0.14em",
              fontWeight: 700,
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            + START ANOTHER QUOTE
          </Link>
          <Link
            href="/"
            className="font-mono"
            style={{
              padding: 13,
              border: "1px solid rgb(var(--rule-dark))",
              color: "#cfd6dc",
              fontSize: 11,
              letterSpacing: "0.14em",
              textAlign: "center",
              textTransform: "uppercase",
            }}
          >
            Back to dashboard
          </Link>
        </div>
      </div>
    </ScreenContainer>
  );
}
