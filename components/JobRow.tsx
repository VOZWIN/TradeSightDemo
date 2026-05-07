import { fmt } from "@/lib/utils";

interface JobRowProps {
  id: string;
  addr: string;
  city: string;
  icon: string;
  status: "won" | "sent" | "draft";
  statusLabel: string;
  amount: number;
}

const STATUS_STYLES: Record<JobRowProps["status"], { stripe: string; badgeBg: string; badgeFg: string; dot: string }> = {
  won: {
    stripe: "rgb(var(--geo-bright))",
    badgeBg: "rgb(var(--geo-light))",
    badgeFg: "rgb(var(--geo))",
    dot: "rgb(var(--geo))",
  },
  sent: {
    stripe: "rgb(var(--amber))",
    badgeBg: "rgb(var(--amber) / 0.14)",
    badgeFg: "#8a5f00",
    dot: "rgb(var(--amber))",
  },
  draft: {
    stripe: "rgb(var(--slate))",
    badgeBg: "rgb(var(--paper))",
    badgeFg: "rgb(var(--slate))",
    dot: "rgb(var(--slate))",
  },
};

export default function JobRow({ id, addr, city, icon, status, statusLabel, amount }: JobRowProps) {
  const s = STATUS_STYLES[status];
  return (
    <div
      className="bg-white"
      style={{
        margin: "0 16px 8px",
        borderLeft: `3px solid ${s.stripe}`,
        border: "1px solid rgb(var(--rule))",
        borderLeftWidth: 3,
        padding: "14px 14px 12px",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div style={{ minWidth: 0, flex: 1 }}>
          <div
            className="font-mono"
            style={{ fontSize: 10, color: "rgb(var(--amber))", letterSpacing: "0.08em" }}
          >
            {id}
          </div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 500,
              color: "rgb(var(--ink))",
              marginTop: 2,
              lineHeight: 1.3,
            }}
          >
            {addr}
          </div>
          <div
            className="font-mono"
            style={{
              fontSize: 9,
              color: "rgb(var(--slate))",
              letterSpacing: "0.06em",
              marginTop: 3,
            }}
          >
            <span style={{ marginRight: 6 }}>{icon}</span>
            {city}
          </div>
        </div>
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <div
            className="font-display"
            style={{
              fontSize: 22,
              color: "rgb(var(--steel))",
              letterSpacing: "0.02em",
              lineHeight: 1,
            }}
          >
            ${fmt(amount).replace(/\.00$/, "")}
          </div>
          <div
            className="font-mono inline-flex items-center"
            style={{
              fontSize: 8,
              padding: "3px 7px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontWeight: 700,
              background: s.badgeBg,
              color: s.badgeFg,
              gap: 5,
              marginTop: 6,
            }}
          >
            <span
              aria-hidden
              style={{
                width: 5,
                height: 5,
                borderRadius: "50%",
                background: s.dot,
                flexShrink: 0,
              }}
            />
            {statusLabel}
          </div>
        </div>
      </div>
    </div>
  );
}
