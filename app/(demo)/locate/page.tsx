"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import StatusBar from "@/components/StatusBar";
import AppBar from "@/components/AppBar";
import ScreenContainer from "@/components/ScreenContainer";
import MapLocate from "@/components/visuals/MapLocate";
import { CODE_STACK, SITE } from "@/lib/demo-data";

const TIERS = [
  { ...CODE_STACK.federal, delay: 800 },
  { ...CODE_STACK.provincial, delay: 1500 },
  { ...CODE_STACK.municipal, delay: 2200 },
];

export default function LocatePage() {
  const router = useRouter();
  const [loaded, setLoaded] = useState<number>(0);

  // Sequentially "load" the three tiers. Auto-advance to /capture after the third loads
  // — but only after a brief pause so the presenter has time to absorb the moment.
  useEffect(() => {
    const t1 = setTimeout(() => setLoaded(1), 800);
    const t2 = setTimeout(() => setLoaded(2), 1500);
    const t3 = setTimeout(() => setLoaded(3), 2200);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  return (
    <ScreenContainer tone="ink">
      <StatusBar tone="dark" liveTag="📍 GPS" />
      <AppBar
        title="LOCATE"
        meta="STEP 01 OF 04"
        back="/"
        tone="steel"
      />

      <MapLocate />

      {/* Bottom drawer */}
      <div
        style={{
          background: "rgb(var(--steel))",
          color: "#fff",
          padding: "18px 18px 14px",
          borderTop: "3px solid rgb(var(--geo-bright))",
          flexShrink: 0,
        }}
      >
        <div
          className="font-mono"
          style={{
            fontSize: 10,
            letterSpacing: "0.18em",
            color: "rgb(var(--geo-bright))",
            textTransform: "uppercase",
            marginBottom: 6,
          }}
        >
          📍 LOCATION DETECTED
        </div>
        <div
          className="font-display"
          style={{ fontSize: 26, letterSpacing: "0.04em", lineHeight: 1 }}
        >
          {SITE.street.toUpperCase()}
        </div>
        <div
          className="font-mono"
          style={{
            fontSize: 11,
            letterSpacing: "0.08em",
            color: "#cfd6dc",
            marginTop: 4,
            textTransform: "uppercase",
          }}
        >
          {SITE.city}, {SITE.province} · {SITE.postal}
        </div>

        {/* Tier rows loading sequentially */}
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgb(var(--rule-dark))" }}>
          {TIERS.map((tier, i) => {
            const isLoaded = i < loaded;
            return (
              <div
                key={i}
                className="flex items-center justify-between"
                style={{
                  padding: "8px 0",
                  borderBottom: i < TIERS.length - 1 ? "1px dashed rgb(var(--rule-dark))" : "none",
                  opacity: isLoaded ? 1 : 0.5,
                  transition: "opacity 240ms ease",
                }}
              >
                <div className="flex items-center gap-3">
                  <span style={{ fontSize: 18 }}>{tier.icon}</span>
                  <div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: 10,
                        letterSpacing: "0.14em",
                        color: isLoaded ? "rgb(var(--geo-bright))" : "rgb(var(--slate))",
                      }}
                    >
                      {tier.name}
                    </div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: 9,
                        letterSpacing: "0.06em",
                        color: "#cfd6dc",
                        marginTop: 2,
                      }}
                    >
                      {tier.codes.join(" · ")}
                    </div>
                  </div>
                </div>
                <span
                  className="font-mono"
                  style={{
                    fontSize: 9,
                    letterSpacing: "0.1em",
                    color: isLoaded ? "rgb(var(--geo-bright))" : "rgb(var(--amber))",
                  }}
                >
                  {isLoaded ? "✓ LOADED" : "◷ LOADING"}
                </span>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => router.push("/capture")}
          disabled={loaded < 3}
          className="font-mono w-full"
          style={{
            marginTop: 14,
            padding: "14px",
            background: loaded < 3 ? "rgb(var(--rule-dark))" : "rgb(var(--amber))",
            color: loaded < 3 ? "rgb(var(--slate))" : "rgb(var(--ink))",
            fontSize: 12,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            fontWeight: 700,
            cursor: loaded < 3 ? "not-allowed" : "pointer",
            transition: "background 200ms ease, color 200ms ease",
          }}
        >
          {loaded < 3 ? "LOADING CODES…" : "START QUOTE →"}
        </button>
      </div>
    </ScreenContainer>
  );
}
