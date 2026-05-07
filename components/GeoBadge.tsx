/**
 * Compliance pill — pulsing geo-green dot + label.
 * Used at the top of dashboards / inside camera viewfinders.
 */
export default function GeoBadge({
  text,
  variant = "default",
}: {
  text: string;
  variant?: "default" | "compact" | "dark";
}) {
  if (variant === "compact") {
    return (
      <div
        className="font-mono inline-flex items-center"
        style={{
          gap: 6,
          padding: "5px 9px",
          background: "rgb(var(--geo) / 0.08)",
          border: "1px solid rgb(var(--geo) / 0.4)",
          color: "rgb(var(--geo))",
          fontSize: 10,
          letterSpacing: "0.08em",
        }}
      >
        <span
          className="animate-pulse"
          style={{
            width: 6,
            height: 6,
            background: "rgb(var(--geo-bright))",
            borderRadius: "50%",
            boxShadow: "0 0 0 3px rgb(var(--geo-bright) / 0.2)",
          }}
        />
        {text}
      </div>
    );
  }

  if (variant === "dark") {
    return (
      <div
        className="font-mono inline-flex items-center"
        style={{
          gap: 6,
          padding: "6px 9px",
          background: "rgb(var(--geo))",
          color: "rgb(var(--geo-light))",
          fontSize: 9,
          letterSpacing: "0.06em",
          border: "1px solid rgb(var(--geo-bright))",
        }}
      >
        <span
          className="animate-pulse"
          style={{
            width: 6,
            height: 6,
            background: "rgb(var(--geo-bright))",
            borderRadius: "50%",
            boxShadow: "0 0 0 3px rgb(var(--geo-bright) / 0.25)",
          }}
        />
        {text}
      </div>
    );
  }

  return (
    <div
      className="font-mono"
      style={{
        margin: "12px 16px 0",
        padding: "9px 12px",
        background: "rgb(var(--geo) / 0.1)",
        border: "1px solid rgb(var(--geo) / 0.4)",
        borderLeft: "3px solid rgb(var(--geo-bright))",
        display: "flex",
        alignItems: "center",
        gap: 9,
        color: "rgb(var(--geo))",
        fontSize: 10,
        letterSpacing: "0.08em",
      }}
    >
      <span
        className="animate-pulse"
        style={{
          width: 7,
          height: 7,
          background: "rgb(var(--geo-bright))",
          borderRadius: "50%",
          boxShadow: "0 0 0 3px rgb(var(--geo-bright) / 0.18)",
          flexShrink: 0,
        }}
      />
      {text}
    </div>
  );
}
