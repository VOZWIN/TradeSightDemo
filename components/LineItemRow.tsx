import type { LineItem } from "@/lib/demo-data";
import { fmt } from "@/lib/utils";

export default function LineItemRow({ item, last }: { item: LineItem; last?: boolean }) {
  const isGeo = item.flag === "geo";
  const isAuto = item.flag === "auto";

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "32px 1fr auto",
        gap: 10,
        alignItems: "center",
        padding: "10px 16px",
        borderBottom: last ? "none" : "1px dashed rgb(var(--rule))",
        background: isGeo ? "rgb(var(--geo) / 0.04)" : "transparent",
        borderLeft: isGeo
          ? "3px solid rgb(var(--geo-bright))"
          : isAuto
          ? "3px solid rgb(var(--rust))"
          : "3px solid transparent",
        paddingLeft: isGeo || isAuto ? 13 : 16,
      }}
    >
      <div
        className="font-mono"
        style={{
          fontSize: 11,
          color: "rgb(var(--slate))",
          letterSpacing: "0.06em",
        }}
      >
        ×{item.qty}
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontSize: 13,
            fontWeight: 500,
            color: "rgb(var(--ink))",
            lineHeight: 1.3,
          }}
        >
          {item.name}
        </div>
        {item.citation && (
          <div
            className="font-mono"
            style={{
              fontSize: 9,
              letterSpacing: "0.06em",
              marginTop: 3,
              color: isGeo
                ? "rgb(var(--geo))"
                : isAuto
                ? "rgb(var(--rust))"
                : "rgb(var(--slate))",
            }}
          >
            {isGeo ? "📍 " : isAuto ? "⚡ AUTO · " : ""}
            {item.citation}
          </div>
        )}
        <div
          className="font-mono"
          style={{
            fontSize: 9,
            color: "rgb(var(--slate))",
            letterSpacing: "0.06em",
            marginTop: 2,
          }}
        >
          ea ${fmt(item.unit)}
        </div>
      </div>
      <div
        className="font-display"
        style={{
          fontSize: 18,
          color: isGeo
            ? "rgb(var(--geo))"
            : isAuto
            ? "rgb(var(--rust))"
            : "rgb(var(--steel))",
          letterSpacing: "0.02em",
          textAlign: "right",
        }}
      >
        ${fmt(item.total)}
      </div>
    </div>
  );
}
