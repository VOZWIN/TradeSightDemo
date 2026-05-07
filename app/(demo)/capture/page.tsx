"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import StatusBar from "@/components/StatusBar";
import AppBar from "@/components/AppBar";
import ScreenContainer from "@/components/ScreenContainer";
import RoomScene from "@/components/visuals/RoomScene";
import GeoBadge from "@/components/GeoBadge";

export default function CapturePage() {
  const router = useRouter();
  return (
    <ScreenContainer tone="ink">
      <StatusBar tone="dark" liveTag="● SCANNING" />
      <AppBar title="CAPTURE" meta="ROOM 1 OF 3 · 11 ITEMS" back="/locate" tone="transparent" />

      <RoomScene />

      {/* Compliance pill, bottom-left of viewfinder */}
      <div
        style={{
          position: "absolute",
          left: 16,
          bottom: 142,
          zIndex: 6,
        }}
      >
        <GeoBadge variant="dark" text="ON · CEC-2021 · OBC" />
      </div>

      {/* Counter, bottom-right */}
      <div
        className="font-mono"
        style={{
          position: "absolute",
          right: 16,
          bottom: 142,
          background: "rgba(13,14,15,0.85)",
          color: "rgb(var(--amber))",
          fontSize: 10,
          letterSpacing: "0.12em",
          padding: "6px 10px",
          border: "1px solid rgb(var(--amber))",
          zIndex: 6,
        }}
      >
        11 ITEMS · 0.96
      </div>

      {/* Bottom shutter bar */}
      <div
        style={{
          height: 130,
          background: "linear-gradient(transparent, rgba(0,0,0,0.85) 40%)",
          position: "relative",
          flexShrink: 0,
          marginTop: -130,
          zIndex: 7,
          paddingTop: 24,
          paddingBottom: 30,
        }}
      >
        <div
          className="font-mono flex items-center justify-between"
          style={{
            paddingLeft: 24,
            paddingRight: 24,
            color: "rgb(var(--amber-light))",
            fontSize: 9,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            marginBottom: 8,
          }}
        >
          <span>// LIVE.SUMMARY</span>
          <span>OUTLETS×4 · SWITCH×3 · PANEL · LIGHTS×3</span>
        </div>
        <div
          className="flex items-center justify-around"
          style={{ paddingLeft: 24, paddingRight: 24 }}
        >
          {/* thumbnail */}
          <div
            className="font-mono"
            style={{
              width: 44,
              height: 44,
              border: "1.5px solid #fff",
              background: "#1a242f",
              display: "grid",
              placeItems: "center",
              fontSize: 9,
              color: "#fff",
              letterSpacing: "0.1em",
            }}
          >
            01
          </div>
          {/* shutter */}
          <button
            type="button"
            onClick={() => router.push("/analyse")}
            aria-label="Capture and analyse"
            style={{
              width: 70,
              height: 70,
              border: "4px solid #fff",
              borderRadius: "50%",
              background: "rgb(var(--amber))",
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
              transition: "transform 100ms ease",
            }}
          >
            <span
              style={{
                width: 56,
                height: 56,
                border: "1.5px solid rgb(var(--ink))",
                borderRadius: "50%",
                display: "block",
              }}
            />
          </button>
          {/* done */}
          <Link
            href="/analyse"
            className="font-mono"
            style={{
              padding: "10px 12px",
              background: "rgb(var(--amber))",
              color: "rgb(var(--ink))",
              fontSize: 10,
              letterSpacing: "0.12em",
              fontWeight: 700,
              textAlign: "center",
            }}
          >
            DONE
          </Link>
        </div>
      </div>
    </ScreenContainer>
  );
}
