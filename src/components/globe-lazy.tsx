"use client";

// Loads the globe (with its ~37KB land-path data) in a separate client chunk
// after first paint, keeping the initial bundle lean. ssr:false is fine here:
// the layer is decorative and positioned on the client anyway.
import dynamic from "next/dynamic";

const Globe = dynamic(() => import("@/components/globe").then((m) => m.Globe), {
  ssr: false,
});

export function GlobeLayer() {
  return <Globe />;
}
