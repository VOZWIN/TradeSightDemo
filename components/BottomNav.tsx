"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  path: string; // "#" for placeholder
  icon: string;
  matches?: string[];
  geo?: boolean;
}

const NAV: NavItem[] = [
  { label: "Home", path: "/", icon: "▪", matches: ["/"] },
  { label: "Scan", path: "/locate", icon: "+", matches: ["/locate", "/capture", "/analyse", "/quote"] },
  { label: "Jobs", path: "#", icon: "≡" },
  { label: "Codes", path: "/compliance", icon: "📍", geo: true, matches: ["/compliance"] },
  { label: "Me", path: "#", icon: "⋯" },
];

export default function BottomNav() {
  const path = usePathname();

  return (
    <nav
      className="grid shrink-0 border-t bg-white"
      style={{
        height: 64,
        gridTemplateColumns: `repeat(${NAV.length}, 1fr)`,
        borderTopColor: "rgb(var(--rule))",
        position: "relative",
        zIndex: 5,
      }}
    >
      {NAV.map((item) => {
        const isActive = !!item.matches?.includes(path);
        const className = cn(
          "relative flex flex-col items-center justify-center gap-1 font-mono",
          "transition-colors",
          isActive
            ? item.geo
              ? "text-geo-bright"
              : "text-amber"
            : "text-slate hover:text-ink",
        );
        const style = {
          fontSize: 8,
          letterSpacing: "0.12em",
          textTransform: "uppercase" as const,
        };
        const indicator = isActive && (
          <span
            aria-hidden
            className={cn(item.geo ? "bg-geo-bright" : "bg-amber")}
            style={{
              position: "absolute",
              top: 0,
              width: "26%",
              height: 3,
            }}
          />
        );
        const inner = (
          <>
            {indicator}
            <span style={{ fontSize: 16, lineHeight: 1 }}>{item.icon}</span>
            <span>{item.label}</span>
          </>
        );

        return item.path === "#" ? (
          <button key={item.label} type="button" className={className} style={style}>
            {inner}
          </button>
        ) : (
          <Link key={item.label} href={item.path} className={className} style={style}>
            {inner}
          </Link>
        );
      })}
    </nav>
  );
}
