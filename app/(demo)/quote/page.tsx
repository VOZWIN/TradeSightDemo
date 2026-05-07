import Link from "next/link";
import StatusBar from "@/components/StatusBar";
import AppBar from "@/components/AppBar";
import ScreenContainer from "@/components/ScreenContainer";
import LineItemRow from "@/components/LineItemRow";
import { LINE_ITEMS, QUOTE, SITE } from "@/lib/demo-data";
import { fmt } from "@/lib/utils";

export default function QuotePage() {
  return (
    <ScreenContainer>
      <StatusBar liveTag="📍 LIVE" />
      <AppBar
        title={`QUOTE · ${QUOTE.id.replace("Q-", "#")}`}
        meta="STEP 04 OF 04 · DRAFT"
        back="/analyse"
        action={
          <button aria-label="Save draft" className="grid place-items-center" style={{ width: 36, height: 36 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
              <polyline points="17 21 17 13 7 13 7 21" />
              <polyline points="7 3 7 8 15 8" />
            </svg>
          </button>
        }
      />

      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: 8 }}>
        <div style={{ padding: "16px 16px 4px" }}>
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              color: "rgb(var(--amber))",
              textTransform: "uppercase",
            }}
          >
            // QUOTE.DRAFT · {QUOTE.id}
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
            {QUOTE.job.toUpperCase()}
          </h1>
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              color: "rgb(var(--slate))",
              letterSpacing: "0.1em",
              marginTop: 6,
              textTransform: "uppercase",
            }}
          >
            {SITE.street} · {SITE.city}, {SITE.province}
          </div>
        </div>

        {/* Column header */}
        <div
          className="font-mono"
          style={{
            display: "grid",
            gridTemplateColumns: "32px 1fr auto",
            gap: 10,
            padding: "8px 16px",
            fontSize: 9,
            color: "rgb(var(--slate))",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            background: "rgb(var(--paper-dim))",
            marginTop: 14,
            borderTop: "1px solid rgb(var(--rule))",
            borderBottom: "1px solid rgb(var(--rule))",
          }}
        >
          <span>QTY</span>
          <span>ITEM · UNIT</span>
          <span style={{ textAlign: "right" }}>TOTAL</span>
        </div>

        {/* Line items */}
        <div style={{ background: "#fff", margin: 0 }}>
          {LINE_ITEMS.map((it, i) => (
            <LineItemRow key={i} item={it} last={i === LINE_ITEMS.length - 1} />
          ))}
        </div>

        {/* Add line button */}
        <button
          type="button"
          className="font-mono"
          style={{
            margin: "12px 16px",
            padding: "10px",
            border: "1px dashed rgb(var(--rule))",
            color: "rgb(var(--slate))",
            fontSize: 10,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            width: "calc(100% - 32px)",
          }}
        >
          + ADD CUSTOM LINE
        </button>
      </div>

      {/* Steel footer with totals */}
      <div
        style={{
          background: "rgb(var(--steel))",
          color: "#fff",
          padding: "16px",
          borderTop: "2px solid rgb(var(--amber))",
          flexShrink: 0,
        }}
      >
        <div
          className="font-mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            color: "#cfd6dc",
            letterSpacing: "0.04em",
            padding: "3px 0",
          }}
        >
          <span>SUBTOTAL</span>
          <span>${fmt(QUOTE.subtotal)}</span>
        </div>
        <div
          className="font-mono"
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            color: "#cfd6dc",
            letterSpacing: "0.04em",
            padding: "3px 0",
          }}
        >
          <span>HST · 13%</span>
          <span>${fmt(QUOTE.hst)}</span>
        </div>
        <div
          className="font-display flex items-baseline justify-between"
          style={{
            marginTop: 6,
            paddingTop: 10,
            borderTop: "2px solid rgb(var(--amber))",
            color: "rgb(var(--amber))",
            fontSize: 32,
            letterSpacing: "0.03em",
          }}
        >
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: "rgb(var(--amber-light))", letterSpacing: "0.14em" }}>
            TOTAL CAD
          </span>
          <span>${fmt(QUOTE.total)}</span>
        </div>

        <Link
          href="/pdf"
          className="font-mono"
          style={{
            marginTop: 12,
            padding: "14px",
            background: "rgb(var(--amber))",
            color: "rgb(var(--ink))",
            fontSize: 12,
            letterSpacing: "0.14em",
            fontWeight: 700,
            display: "block",
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          SEND QUOTE · PDF →
        </Link>
      </div>
    </ScreenContainer>
  );
}
