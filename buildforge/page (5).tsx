import type { Metadata } from "next";
import CheckPcClient from "./CheckPcClient";

export const metadata: Metadata = {
  title: "Check My PC — Estimate Your Current System's Performance",
  description: "Enter your CPU, GPU, and RAM to see estimated overall performance, gaming performance by resolution, productivity performance, and upgrade potential.",
  alternates: { canonical: "/check-pc" },
};

export default function CheckPcPage() {
  return <CheckPcClient />;
}
