import type { Metadata } from "next";
import BudgetGamingPage from "@/components/builder/BudgetGamingPage";

export const metadata: Metadata = {
  title: "Best Gaming PC Build Under $750",
  description: "A balanced, compatibility-checked gaming PC build recommendation for a $750 budget, with pricing, performance estimates, and compatibility checks.",
  alternates: { canonical: "/gaming-pc-under-750" },
};

export default function Page() {
  return <BudgetGamingPage budget={750} />;
}
