"use client";

import dynamic from "next/dynamic";

// PixelBlast uses WebGL/canvas (document, window, ResizeObserver) so it must
// never be rendered on the server.
const PixelBlast = dynamic(() => import("./PixelBlast"), { ssr: false });

/**
 * Fixed, full-viewport animated background layer.
 * Sits behind all page content (z-index -1) and does not affect
 * layout, scrolling, or interactivity of anything above it.
 */
export default function SiteBackground() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
      }}
    >
      <PixelBlast
        variant="circle"
        pixelSize={6}
        color="#06110E"
        patternScale={3}
        patternDensity={1.35}
        pixelSizeJitter={1.1}
        enableRipples
        rippleSpeed={0.4}
        rippleThickness={0.12}
        rippleIntensityScale={1.5}
        liquid
        liquidStrength={0.12}
        liquidRadius={1.2}
        liquidWobbleSpeed={5}
        speed={0.35}
        edgeFade={0.31}
        transparent
      />
    </div>
  );
}
