import { cn } from "@/lib/utils";

interface StatCardProps {
  value: string;
  label: string;
  tone?: "amber" | "geo" | "steel";
  hint?: string;
}

export default function StatCard({ value, label, tone = "amber", hint }: StatCardProps) {
  const valueColor =
    tone === "amber"
      ? "rgb(var(--amber))"
      : tone === "geo"
      ? "rgb(var(--geo-bright))"
      : "rgb(var(--paper))";

  const stripeColor =
    tone === "amber"
      ? "rgb(var(--amber))"
      : tone === "geo"
      ? "rgb(var(--geo-bright))"
      : "rgb(var(--rule))";

  return (
    <div
      className={cn("relative bg-ink", "p-3")}
      style={{ overflow: "hidden" }}
    >
      <div
        className="font-display"
        style={{
          fontSize: 28,
          color: valueColor,
          lineHeight: 1,
          letterSpacing: "0.02em",
        }}
      >
        {value}
      </div>
      <div
        className="font-mono"
        style={{
          fontSize: 8,
          color: "#a9b6c0",
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          marginTop: 6,
        }}
      >
        {label}
      </div>
      {hint && (
        <div
          className="font-mono"
          style={{
            fontSize: 8,
            color: tone === "geo" ? "rgb(var(--geo-bright))" : "rgb(var(--slate))",
            letterSpacing: "0.06em",
            marginTop: 3,
          }}
        >
          {hint}
        </div>
      )}
      <span
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: stripeColor,
        }}
      />
    </div>
  );
}
