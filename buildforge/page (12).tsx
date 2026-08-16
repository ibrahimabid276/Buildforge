import type { Metadata } from "next";
import BuilderClient from "./BuilderClient";

export const metadata: Metadata = {
  title: "PC Builder — Build a Compatible PC on Any Budget",
  description: "Create a balanced, compatibility-checked PC build around your budget, workload, and gaming goals. Swap parts and see prices, performance, and compatibility update live.",
  alternates: { canonical: "/builder" },
};

export default function BuilderPage() {
  return <BuilderClient />;
}
