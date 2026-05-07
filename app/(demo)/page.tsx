import Link from "next/link";
import StatusBar from "@/components/StatusBar";
import BottomNav from "@/components/BottomNav";
import StatCard from "@/components/StatCard";
import JobRow from "@/components/JobRow";
import GeoBadge from "@/components/GeoBadge";
import ScreenContainer from "@/components/ScreenContainer";
import { CONTRACTOR, DASHBOARD_METRICS, RECENT_JOBS } from "@/lib/demo-data";
import { fmtK } from "@/lib/utils";

export default function HomePage() {
  return (
    <ScreenContainer>
      <StatusBar liveTag="📍 LIVE" />

      {/* Top app bar */}
      <header
        className="flex shrink-0 items-center justify-between bg-white px-4"
        style={{
          height: 56,
          borderBottom: "1px solid rgb(var(--rule))",
        }}
      >
        <button
          aria-label="Menu"
          className="grid place-items-center"
          style={{ width: 36, height: 36, marginLeft: -6 }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <line x1="4" y1="6" x2="20" y2="6" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="18" x2="20" y2="18" />
          </svg>
        </button>
        <div
          className="font-display"
          style={{ fontSize: 22, letterSpacing: "0.06em" }}
        >
          TRADESIGHT
        </div>
        <div className="flex items-center gap-1">
          <button
            aria-label="Notifications"
            className="grid place-items-center"
            style={{ width: 36, height: 36, position: "relative" }}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span
              aria-hidden
              style={{
                position: "absolute",
                top: 7,
                right: 7,
                width: 7,
                height: 7,
                background: "rgb(var(--rust))",
                borderRadius: "50%",
                border: "1.5px solid #fff",
              }}
            />
          </button>
          <div
            className="font-display grid place-items-center"
            style={{
              width: 30,
              height: 30,
              background: "rgb(var(--amber))",
              color: "rgb(var(--ink))",
              fontSize: 16,
              marginLeft: 4,
            }}
          >
            {CONTRACTOR.initial}
          </div>
        </div>
      </header>

      {/* Scroll body */}
      <div className="flex-1 overflow-y-auto" style={{ paddingBottom: 12 }}>
        <GeoBadge text="📍 TORONTO, ON · CEC-2021 · OBC · HERITAGE" />

        <div className="px-4" style={{ paddingTop: 16 }}>
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              letterSpacing: "0.18em",
              color: "rgb(var(--amber))",
              textTransform: "uppercase",
            }}
          >
            // GOOD MORNING, MIKE
          </div>
          <h1
            className="font-display"
            style={{
              fontSize: 38,
              letterSpacing: "0.02em",
              lineHeight: 0.95,
              color: "rgb(var(--steel))",
              marginTop: 6,
            }}
          >
            {DASHBOARD_METRICS.jobsThisWeek} JOBS<br />
            <span style={{ color: "rgb(var(--ink))" }}>THIS WEEK.</span>
          </h1>
          <div
            className="font-mono"
            style={{
              fontSize: 10,
              color: "rgb(var(--slate))",
              letterSpacing: "0.12em",
              marginTop: 6,
              textTransform: "uppercase",
            }}
          >
            Wed · 07 May 2026
          </div>
        </div>

        <div
          className="grid gap-2 px-4"
          style={{ gridTemplateColumns: "repeat(3, 1fr)", marginTop: 16 }}
        >
          <StatCard value={`$${fmtK(DASHBOARD_METRICS.quotedThisMonth)}`} label="Quoted" tone="amber" hint="↑ +12%" />
          <StatCard value={`$${fmtK(DASHBOARD_METRICS.wonThisMonth)}`} label="Won" tone="geo" hint="↑ +18%" />
          <StatCard value={`${DASHBOARD_METRICS.winRate}%`} label="Win rate" tone="steel" hint="last 30d" />
        </div>

        {/* Big CTA card */}
        <Link
          href="/locate"
          className="bg-ink relative block"
          style={{
            margin: "20px 16px 0",
            padding: "18px",
            border: "1px solid rgb(var(--amber))",
            color: "#fff",
          }}
        >
          <span
            aria-hidden
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 3,
              background: "rgb(var(--amber))",
            }}
          />
          <div className="flex items-center gap-3">
            <div
              className="grid place-items-center"
              style={{
                width: 56,
                height: 56,
                background: "rgb(var(--amber))",
                color: "rgb(var(--ink))",
                borderRadius: "50%",
                fontSize: 24,
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                <rect x="3" y="6" width="18" height="14" />
                <circle cx="12" cy="13" r="4" />
                <path d="M9 6l2-3h2l2 3" />
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div
                className="font-mono"
                style={{
                  fontSize: 9,
                  letterSpacing: "0.18em",
                  color: "rgb(var(--amber))",
                  textTransform: "uppercase",
                }}
              >
                // PRIMARY ACTION
              </div>
              <div
                className="font-display"
                style={{
                  fontSize: 26,
                  letterSpacing: "0.04em",
                  lineHeight: 1,
                  marginTop: 4,
                }}
              >
                SCAN A SITE
              </div>
              <div
                className="font-mono"
                style={{
                  fontSize: 10,
                  color: "#a9b6c0",
                  letterSpacing: "0.06em",
                  marginTop: 4,
                }}
              >
                GPS auto · CV scan · code-compliant
              </div>
            </div>
            <div className="font-display" style={{ fontSize: 28, color: "rgb(var(--amber))" }}>
              →
            </div>
          </div>
        </Link>

        {/* Recent jobs */}
        <div
          className="font-mono flex items-center justify-between px-4"
          style={{
            fontSize: 10,
            letterSpacing: "0.16em",
            color: "rgb(var(--slate))",
            textTransform: "uppercase",
            paddingTop: 22,
            paddingBottom: 8,
          }}
        >
          <span>// RECENT JOBS</span>
          <span style={{ fontSize: 9, color: "rgb(var(--amber))" }}>SEE ALL →</span>
        </div>

        {RECENT_JOBS.map((job) => (
          <JobRow key={job.id} {...job} />
        ))}

        <div style={{ height: 12 }} />
      </div>

      <BottomNav />
    </ScreenContainer>
  );
}
