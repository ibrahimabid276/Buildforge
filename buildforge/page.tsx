import type { Metadata } from "next";
import SavedBuildsClient from "./SavedBuildsClient";

export const metadata: Metadata = {
  title: "Saved Builds",
  description: "View PC builds you've saved to this browser.",
  alternates: { canonical: "/saved-builds" },
};

export default function SavedBuildsPage() {
  return <SavedBuildsClient />;
}
