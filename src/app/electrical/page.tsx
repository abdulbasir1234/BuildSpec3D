import type { Metadata } from "next";
import { CategoryHubPage } from "@/components/common/CategoryHubPage";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "US NEC Electrical Calculators — Voltage Drop, Conduit Fill & Wire Size",
  description:
    "Free NEC-referenced voltage drop, Chapter 9 EMT/PVC conduit fill, AWG wire gauge, Table 310.16 ampacity chart, Watts-to-Amps, and backup generator calculators.",
  alternates: { canonical: `${SITE_URL}/electrical` },
};

export default function ElectricalHubPage() {
  return (
    <CategoryHubPage
      categoryId="electrical"
      introText="Verify copper and aluminum voltage drop, check NEC Chapter 9 conduit fill with visual raceway diagrams, look up Table 310.16 wire ampacities, and size backup generators accurately."
    />
  );
}
