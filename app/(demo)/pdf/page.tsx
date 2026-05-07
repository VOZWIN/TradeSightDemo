import Link from "next/link";
import StatusBar from "@/components/StatusBar";
import AppBar from "@/components/AppBar";
import ScreenContainer from "@/components/ScreenContainer";
import { CLIENT, CONTRACTOR, LINE_ITEMS, QUOTE, SITE } from "@/lib/demo-data";
import { fmt } from "@/lib/utils";

export default function PdfPage() {
  return (
    <ScreenContainer tone="ink">
      <StatusBar tone="dark" />
      <AppBar
        title="PREVIEW"
        meta={QUOTE.id}
        back="/quote"
        tone="steel"
        action={
          <button aria-label="Share" className="grid place-items-center" style={{ width: 36, height: 36 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
              <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
          </button>
        }
      />

      <div
        className="flex-1 overflow-y-auto bp-grid"
        style={{
          padding: 18,
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(232,160,32,0.06), transparent 50%), rgb(13 19 26)",
        }}
      >
        {/* Paper document */}
        <div
          style={{
            background: "#fff",
            color: "rgb(var(--ink))",
            padding: "26px 24px",
            position: "relative",
            boxShadow: "0 16px 40px rgba(0,0,0,0.4)",
          }}
        >
          <span
            aria-hidden
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 4,
              background: "rgb(var(--amber))",
            }}
          />

          {/* Letterhead */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              borderBottom: "1.5px solid rgb(var(--ink))",
              paddingBottom: 12,
              marginBottom: 14,
            }}
          >
            <div>
              <div
                className="font-display"
                style={{ fontSize: 22, letterSpacing: "0.04em", lineHeight: 1 }}
              >
                {CONTRACTOR.business.toUpperCase()}
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: 8,
                  color: "rgb(var(--slate))",
                  letterSpacing: "0.12em",
                  marginTop: 4,
                  textTransform: "uppercase",
                }}
              >
                {CONTRACTOR.esa} · {CONTRACTOR.city}
              </div>
            </div>
            <div style={{ textAlign: "right" }}>
              <div
                className="font-mono"
                style={{
                  fontSize: 10,
                  color: "rgb(var(--amber))",
                  letterSpacing: "0.08em",
                  fontWeight: 700,
                }}
              >
                QUOTE {QUOTE.id}
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: 8,
                  color: "rgb(var(--slate))",
                  letterSpacing: "0.08em",
                  marginTop: 2,
                }}
              >
                {QUOTE.date.toUpperCase()} · VALID 30 DAYS
              </div>
            </div>
          </div>

          {/* Bill to / Site */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
              marginBottom: 14,
            }}
          >
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: 8,
                  color: "rgb(var(--slate))",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: 3,
                }}
              >
                // BILL TO
              </div>
              <div style={{ fontSize: 11, fontWeight: 500 }}>{CLIENT.name}</div>
              <div
                className="font-mono"
                style={{ fontSize: 9, color: "rgb(var(--slate))", letterSpacing: "0.04em", marginTop: 2 }}
              >
                {CLIENT.email}
              </div>
            </div>
            <div>
              <div
                className="font-mono"
                style={{
                  fontSize: 8,
                  color: "rgb(var(--slate))",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginBottom: 3,
                }}
              >
                // SITE
              </div>
              <div style={{ fontSize: 11, fontWeight: 500, lineHeight: 1.3 }}>
                {SITE.street}<br />
                {SITE.city}, {SITE.province} {SITE.postal}
              </div>
            </div>
          </div>

          {/* Items table */}
          <div style={{ marginTop: 8 }}>
            <div
              className="font-mono"
              style={{
                display: "grid",
                gridTemplateColumns: "28px 1fr auto",
                gap: 6,
                fontSize: 8,
                color: "rgb(var(--slate))",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                paddingBottom: 6,
                borderBottom: "1.5px solid rgb(var(--ink))",
              }}
            >
              <span>QTY</span>
              <span>DESCRIPTION</span>
              <span style={{ textAlign: "right" }}>TOTAL</span>
            </div>

            {LINE_ITEMS.map((it, i) => (
              <div
                key={i}
                style={{
                  display: "grid",
                  gridTemplateColumns: "28px 1fr auto",
                  gap: 6,
                  padding: "6px 0",
                  borderBottom: "1px dashed rgb(var(--rule))",
                  alignItems: "baseline",
                }}
              >
                <span className="font-mono" style={{ fontSize: 9, color: "rgb(var(--slate))" }}>
                  ×{it.qty}
                </span>
                <span style={{ fontSize: 10.5 }}>
                  {it.name}
                  {it.flag === "geo" && (
                    <sup
                      className="font-mono"
                      style={{ fontSize: 7, color: "rgb(var(--geo))", marginLeft: 3 }}
                    >
                      ¹
                    </sup>
                  )}
                  {it.flag === "auto" && (
                    <sup
                      className="font-mono"
                      style={{ fontSize: 7, color: "rgb(var(--rust))", marginLeft: 3 }}
                    >
                      ²
                    </sup>
                  )}
                </span>
                <span className="font-mono" style={{ fontSize: 10, textAlign: "right" }}>
                  ${fmt(it.total)}
                </span>
              </div>
            ))}
          </div>

          {/* Totals */}
          <div
            style={{
              marginLeft: "auto",
              maxWidth: 220,
              marginTop: 12,
            }}
          >
            <div className="font-mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "rgb(var(--slate))", padding: "2px 0" }}>
              <span>SUBTOTAL</span>
              <span>${fmt(QUOTE.subtotal)}</span>
            </div>
            <div className="font-mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "rgb(var(--slate))", padding: "2px 0" }}>
              <span>HST · 13%</span>
              <span>${fmt(QUOTE.hst)}</span>
            </div>
            <div
              className="font-display"
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                fontSize: 22,
                color: "rgb(var(--ink))",
                borderTop: "2px solid rgb(var(--ink))",
                paddingTop: 6,
                marginTop: 4,
                letterSpacing: "0.03em",
              }}
            >
              <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, letterSpacing: "0.14em" }}>
                TOTAL CAD
              </span>
              <span>${fmt(QUOTE.total)}</span>
            </div>
          </div>

          {/* Geo footer */}
          <div
            style={{
              background: "rgb(var(--geo) / 0.08)",
              borderLeft: "3px solid rgb(var(--geo-bright))",
              padding: "10px 12px",
              marginTop: 18,
            }}
          >
            <div
              className="font-mono"
              style={{
                fontSize: 9,
                color: "rgb(var(--geo))",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                fontWeight: 700,
                marginBottom: 6,
              }}
            >
              ✓ ALL ITEMS CODE-COMPLIANT
            </div>
            <div className="font-mono" style={{ fontSize: 9, color: "rgb(var(--steel))", lineHeight: 1.6, letterSpacing: "0.04em" }}>
              ¹ AFCI breakers — CEC-2021 §26-724<br />
              ² Auto-inserted — ESA inspection per OBC compliance<br />
              Heritage permit fee included — Toronto Heritage zone
            </div>
          </div>
        </div>
      </div>

      {/* Action bar */}
      <div
        style={{
          background: "rgb(var(--steel-2))",
          padding: "12px 16px",
          flexShrink: 0,
          display: "grid",
          gridTemplateColumns: "auto 1fr",
          gap: 10,
        }}
      >
        <button
          type="button"
          className="font-mono"
          style={{
            padding: "12px 16px",
            border: "1px solid #fff",
            color: "#fff",
            fontSize: 11,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          SHARE
        </button>
        <Link
          href="/sent"
          className="font-mono"
          style={{
            padding: "12px",
            background: "rgb(var(--amber))",
            color: "rgb(var(--ink))",
            fontSize: 12,
            letterSpacing: "0.14em",
            fontWeight: 700,
            textAlign: "center",
            textTransform: "uppercase",
          }}
        >
          SEND TO CLIENT →
        </Link>
      </div>
    </ScreenContainer>
  );
}
