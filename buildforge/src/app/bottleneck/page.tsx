import type { Metadata } from "next";
import BottleneckClient from "./BottleneckClient";

export const metadata: Metadata = {
  title: "Bottleneck Analyzer — Is Your CPU or GPU Limiting Performance?",
  description: "Analyze whether your system is likely CPU-limited, GPU-limited, or balanced at your target resolution and settings.",
  alternates: { canonical: "/bottleneck" },
};

export default function BottleneckPage() {
  return <BottleneckClient />;
}
