/** Tailwind class merger (lightweight, no dependencies). */
export function cn(...args: Array<string | false | null | undefined>): string {
  return args.filter(Boolean).join(" ");
}

/** Format CAD dollars without the $ sign — caller adds it. */
export function fmt(n: number): string {
  return n.toLocaleString("en-CA", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

/** Format CAD as integer thousands (e.g. 28700 -> "28.7k"). */
export function fmtK(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

/** Confidence (0..1) -> "96%" */
export function confPct(c: number): string {
  return `${Math.round(c * 100)}%`;
}
