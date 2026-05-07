import { cn } from "@/lib/utils";

/**
 * Wraps a screen's content with the entry animation (fade + slide-up).
 */
export default function ScreenContainer({
  children,
  className,
  tone = "paper",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "paper" | "ink" | "steel";
}) {
  const bg =
    tone === "ink" ? "bg-ink text-white" : tone === "steel" ? "bg-steel text-white" : "bg-paper text-ink";
  return (
    <div
      className={cn(
        "flex flex-1 flex-col overflow-hidden animate-screen-in",
        bg,
        className,
      )}
      style={{ minHeight: 0 }}
    >
      {children}
    </div>
  );
}
