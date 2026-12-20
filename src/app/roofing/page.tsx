import type { Metadata } from "next";
import { CategoryHubPage } from "@/components/common/CategoryHubPage";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "3D Roofing & Framing Calculators — Pitch, Rafters, Shingles & Metal",
  description:
    "Interactive 3D roof pitch, common rafter length, roofing square, architectural shingle bundle, and standing-seam metal roofing calculators.",
  alternates: { canonical: `${SITE_URL}/roofing` },
};

export default function RoofingHubPage() {
  return (
    <CategoryHubPage
      categoryId="roofing"
      introText="Convert rise and run into x:12 roof pitch, compute birdsmouth rafter lengths and plumb cut angles, and estimate shingle bundles or custom-cut metal panels with live 3D roof framing views."
    />
  );
}
