import type { Metadata } from "next";
import FpsClient from "./FpsClient";

export const metadata: Metadata = {
  title: "FPS Estimator — Estimate Gaming Frame Rates",
  description: "Estimate expected FPS for specific games, CPU/GPU combinations, resolutions, and settings including ray tracing and upscaling.",
  alternates: { canonical: "/fps" },
};

export default function FpsPage() {
  return <FpsClient />;
}
