"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { SCREENS } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

/**
 * Floating presenter shortcut. Bottom-left of the page (outside the phone frame).
 * Lets the presenter jump to any screen during a live pitch.
 */
export default function DemoFlowMenu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const router = useRouter();

  // Close on route change
  useEffect(() => setOpen(false), [path]);

  // Keyboard: arrow keys cycle screens, number keys jump
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // Ignore when typing in inputs
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const idx = SCREENS.findIndex((s) => s.path === path);
      if (idx < 0) return;
      if (e.key === "ArrowRight") {
        const next = SCREENS[Math.min(SCREENS.length - 1, idx + 1)];
        router.push(next.path);
      } else if (e.key === "ArrowLeft") {
        const prev = SCREENS[Math.max(0, idx - 1)];
        router.push(prev.path);
      } else if (/^[0-9]$/.test(e.key)) {
        const n = parseInt(e.key, 10);
        if (n >= 0 && n < SCREENS.length) router.push(SCREENS[n].path);
      } else if (e.key === "Escape") {
        setOpen(false);
      } else if (e.key === "?") {
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [path, router]);

  return (
    <>
      {/* Toggle button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Demo flow menu"
        aria-expanded={open}
        className="font-mono"
        style={{
          position: "fixed",
          bottom: 20,
          left: 20,
          zIndex: 100,
          padding: "12px 16px",
          background: open ? "rgb(var(--amber))" : "rgb(var(--ink))",
          color: open ? "rgb(var(--ink))" : "rgb(var(--amber))",
          border: `1px solid ${open ? "rgb(var(--amber))" : "rgb(var(--amber) / 0.6)"}`,
          fontSize: 11,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          fontWeight: 700,
          boxShadow: "0 8px 28px rgba(0,0,0,0.4)",
          display: "flex",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span style={{ fontSize: 14 }}>{open ? "×" : "≡"}</span>
        <span>Demo Flow</span>
      </button>

      {/* Panel */}
      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.45)",
              backdropFilter: "blur(4px)",
              zIndex: 90,
            }}
          />
          <div
            role="dialog"
            aria-label="Jump to screen"
            style={{
              position: "fixed",
              bottom: 76,
              left: 20,
              zIndex: 95,
              width: 320,
              maxWidth: "calc(100vw - 40px)",
              maxHeight: "calc(100vh - 110px)",
              overflowY: "auto",
              background: "rgb(var(--ink))",
              border: "1px solid rgb(var(--amber) / 0.4)",
              boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
              color: "#fff",
            }}
          >
            <div
              style={{
                padding: "14px 18px",
                borderBottom: "1px solid #1f2429",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                className="font-mono"
                style={{
                  fontSize: 10,
                  letterSpacing: "0.18em",
                  color: "rgb(var(--amber))",
                  textTransform: "uppercase",
                }}
              >
                // SCREEN INDEX
              </span>
              <span
                className="font-mono"
                style={{ fontSize: 9, color: "rgb(var(--slate))", letterSpacing: "0.1em" }}
              >
                ← → · 0–8 · ESC
              </span>
            </div>
            <div>
              {SCREENS.map((s, i) => {
                const active = s.path === path;
                return (
                  <button
                    type="button"
                    key={s.path}
                    onClick={() => router.push(s.path)}
                    className={cn(
                      "block w-full text-left transition-colors",
                      active ? "bg-amber/10" : "hover:bg-white/5",
                    )}
                    style={{
                      padding: "12px 18px",
                      borderBottom: i < SCREENS.length - 1 ? "1px solid #1f2429" : "none",
                      borderLeft: `3px solid ${active ? "rgb(var(--amber))" : "transparent"}`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                      <span
                        className="font-mono"
                        style={{
                          fontSize: 10,
                          color: active ? "rgb(var(--amber))" : "rgb(var(--slate))",
                          letterSpacing: "0.1em",
                          width: 24,
                        }}
                      >
                        {s.num}
                      </span>
                      <span
                        className="font-display"
                        style={{
                          fontSize: 18,
                          letterSpacing: "0.04em",
                          color: active ? "rgb(var(--amber))" : "#cfd6dc",
                          flex: 1,
                        }}
                      >
                        {s.name}
                      </span>
                    </div>
                    <div
                      className="font-mono"
                      style={{
                        fontSize: 9,
                        color: "rgb(var(--slate))",
                        letterSpacing: "0.06em",
                        marginTop: 4,
                        marginLeft: 36,
                        lineHeight: 1.4,
                      }}
                    >
                      {s.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </>
      )}
    </>
  );
}
