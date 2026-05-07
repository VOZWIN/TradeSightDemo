/**
 * Mobile status bar — time + signal/battery.
 * `tone` swaps colors over dark screens.
 */
export default function StatusBar({
  time = "9:41",
  tone = "light",
  liveTag,
}: {
  time?: string;
  tone?: "light" | "dark";
  liveTag?: string;
}) {
  const isDark = tone === "dark";
  return (
    <div
      className="flex shrink-0 items-center justify-between px-6 font-mono"
      style={{
        height: 28,
        fontSize: 11,
        color: isDark ? "#fff" : "rgb(var(--ink))",
        zIndex: 10,
      }}
    >
      <span style={{ fontWeight: 500 }}>{time}</span>
      <div className="flex items-center gap-1.5">
        {liveTag && (
          <span
            style={{
              fontSize: 9,
              color: "rgb(var(--geo-bright))",
              letterSpacing: "0.1em",
            }}
          >
            {liveTag}
          </span>
        )}
        {/* signal */}
        <span style={{ display: "inline-block", width: 14, height: 10, position: "relative" }}>
          <i style={{ display: "block", position: "absolute", bottom: 0, width: 2, height: 3, left: 0, background: "currentColor" }} />
          <i style={{ display: "block", position: "absolute", bottom: 0, width: 2, height: 5, left: 4, background: "currentColor" }} />
          <i style={{ display: "block", position: "absolute", bottom: 0, width: 2, height: 7, left: 8, background: "currentColor" }} />
          <i style={{ display: "block", position: "absolute", bottom: 0, width: 2, height: 9, left: 12, background: "currentColor", opacity: 0.4 }} />
        </span>
        {/* battery */}
        <span
          style={{
            width: 22,
            height: 11,
            border: "1px solid currentColor",
            position: "relative",
            padding: 1,
          }}
        >
          <i style={{ display: "block", height: "100%", width: "76%", background: "currentColor" }} />
          <span
            style={{
              content: '""',
              position: "absolute",
              right: -3,
              top: 3,
              width: 2,
              height: 5,
              background: "currentColor",
            }}
          />
        </span>
      </div>
    </div>
  );
}
