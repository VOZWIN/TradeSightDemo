"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

interface AppBarProps {
  title?: string;
  meta?: string;
  back?: string; // path to go back to, or undefined for menu
  action?: React.ReactNode;
  tone?: "light" | "steel" | "transparent";
}

const ICON_BACK = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ICON_MENU = (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
    <line x1="4" y1="6" x2="20" y2="6" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="18" x2="20" y2="18" />
  </svg>
);

export default function AppBar({ title, meta, back, action, tone = "light" }: AppBarProps) {
  const router = useRouter();
  const bgClass = tone === "steel"
    ? "bg-steel border-rule-dark text-white"
    : tone === "transparent"
    ? "bg-transparent border-transparent text-white"
    : "bg-white border-rule text-ink";

  return (
    <header
      className={`flex shrink-0 items-center px-2 border-b ${bgClass}`}
      style={{ height: 56, position: "relative", zIndex: 5 }}
    >
      {back ? (
        <button
          onClick={() => router.push(back)}
          aria-label="Back"
          className="grid place-items-center"
          style={{ width: 40, height: 40 }}
        >
          {ICON_BACK}
        </button>
      ) : (
        <Link
          href="/"
          aria-label="Home"
          className="grid place-items-center"
          style={{ width: 40, height: 40 }}
        >
          {ICON_MENU}
        </Link>
      )}

      <div className="flex flex-1 flex-col items-center" style={{ minWidth: 0 }}>
        {title && (
          <div
            className="font-display"
            style={{
              fontSize: 22,
              letterSpacing: "0.04em",
              lineHeight: 1,
            }}
          >
            {title}
          </div>
        )}
        {meta && (
          <div
            className="font-mono"
            style={{
              fontSize: 9,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              marginTop: 4,
              color: tone === "light" ? "rgb(var(--slate))" : "rgb(var(--amber))",
              lineHeight: 1,
            }}
          >
            {meta}
          </div>
        )}
      </div>

      <div className="grid place-items-center" style={{ width: 40, height: 40 }}>
        {action}
      </div>
    </header>
  );
}
