import type { Metadata } from "next";
import { CategoryHubPage } from "@/components/common/CategoryHubPage";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "3D Stair & Stringer Calculators — IRC Code Layout & Cut Lists",
  description:
    "Interactive 3D stair stringer, landing staircase, deck stair, and concrete porch step calculators engineered to US IRC R311.7 building standards.",
  alternates: { canonical: `${SITE_URL}/stairs` },
};

export default function StairsHubPage() {
  return (
    <CategoryHubPage
      categoryId="stairs"
      introText="Frame residential indoor stairs, exterior pressure-treated deck stairs, L-shaped landing flights, and poured concrete porch steps with interactive 3D geometry, fractional-inch measurements, and instant material lists."
    />
  );
}
