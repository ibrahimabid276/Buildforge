import type { Metadata } from "next";
import UpgradeClient from "./UpgradeClient";

export const metadata: Metadata = {
  title: "Upgrade Advisor — Find the Best Upgrade for Your PC",
  description: "Enter your current CPU, GPU, RAM, storage, and PSU to find the single most valuable upgrade for your system, with estimated improvement and value scores.",
  alternates: { canonical: "/upgrade" },
};

export default function UpgradePage() {
  return <UpgradeClient />;
}
