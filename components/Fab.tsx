"use client";

import Link from "next/link";

interface FabProps {
  href: string;
  children: React.ReactNode;
  ariaLabel?: string;
  variant?: "round" | "pill";
  tone?: "amber" | "geo";
}

export default function Fab({ href, children, ariaLabel, variant = "pill", tone = "amber" }: FabProps) {
  const bg = tone === "geo" ? "rgb(var(--geo))" : "rgb(var(--amber))";
  const fg = tone === "geo" ? "#fff" : "rgb(var(--ink))";

  if (variant === "round") {
    return (
      <Link
        href={href}
        aria-label={ariaLabel}
        className="font-display animate-cta-glow"
        style={{
          position: "absolute",
          bottom: 80,
          right: 16,
          width: 56,
          height: 56,
          background: bg,
          color: fg,
          display: "grid",
          placeItems: "center",
          fontSize: 30,
          borderRadius: "50%",
          zIndex: 10,
          boxShadow: "0 8px 18px rgba(0,0,0,0.2)",
        }}
      >
        {children}
      </Link>
    );
  }

  // pill
  return (
    <Link
      href={href}
      className="font-mono animate-cta-glow"
      style={{
        position: "absolute",
        bottom: 80,
        right: 16,
        padding: "13px 20px",
        background: bg,
        color: fg,
        fontSize: 12,
        letterSpacing: "0.14em",
        textTransform: "uppercase",
        fontWeight: 700,
        zIndex: 10,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        boxShadow: "0 8px 18px rgba(0,0,0,0.2)",
      }}
    >
      {children}
    </Link>
  );
}
