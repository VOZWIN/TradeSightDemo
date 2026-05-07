interface TierRowProps {
  icon: string;
  name: string;
  codes: string[];
  rules: number;
  passed?: boolean;
  loading?: boolean;
}

export default function TierRow({ icon, name, codes, rules, passed = true, loading }: TierRowProps) {
  return (
    <div
      style={{
        background: "#fff",
        borderLeft: loading
          ? "3px solid rgb(var(--amber))"
          : passed
          ? "3px solid rgb(var(--geo-bright))"
          : "3px solid rgb(var(--rust))",
        border: "1px solid rgb(var(--rule))",
        borderLeftWidth: 3,
        padding: "14px 14px",
        marginBottom: 8,
      }}
    >
      <div className="flex items-center justify-between" style={{ marginBottom: 6 }}>
        <div className="flex items-center gap-2">
          <span style={{ fontSize: 18, lineHeight: 1 }}>{icon}</span>
          <span
            className="font-mono"
            style={{
              fontSize: 10,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: passed ? "rgb(var(--geo))" : "rgb(var(--amber))",
              fontWeight: 700,
            }}
          >
            {name}
          </span>
        </div>
        <span
          className="font-mono"
          style={{
            fontSize: 9,
            padding: "3px 7px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontWeight: 700,
            background: loading
              ? "rgb(var(--amber) / 0.15)"
              : passed
              ? "rgb(var(--geo-light))"
              : "rgb(var(--rust) / 0.15)",
            color: loading
              ? "#8a5f00"
              : passed
              ? "rgb(var(--geo))"
              : "rgb(var(--rust))",
          }}
        >
          {loading ? "◷ LOADING" : passed ? "✓ PASS" : "✗ FAIL"}
        </span>
      </div>
      <div className="flex flex-wrap gap-1" style={{ marginTop: 4 }}>
        {codes.map((c) => (
          <span
            key={c}
            className="font-mono"
            style={{
              fontSize: 9,
              padding: "2px 7px",
              background: "rgb(var(--paper))",
              color: "rgb(var(--steel))",
              letterSpacing: "0.06em",
              border: "1px solid rgb(var(--rule))",
            }}
          >
            {c}
          </span>
        ))}
      </div>
      <div
        className="font-mono"
        style={{
          fontSize: 9,
          color: "rgb(var(--slate))",
          letterSpacing: "0.08em",
          marginTop: 8,
          textTransform: "uppercase",
        }}
      >
        {rules} rules checked
      </div>
    </div>
  );
}
