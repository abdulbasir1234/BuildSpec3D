import type { Metadata } from "next";
import { CategoryHubPage } from "@/components/common/CategoryHubPage";
import { SITE_URL } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Solar Array & Electricity Cost Calculators (US kWh & Sun Hours)",
  description:
    "Size US rooftop solar panel arrays by peak sun-hours and calculate daily, monthly, and annual USD electricity bills for home appliances.",
  alternates: { canonical: `${SITE_URL}/solar-hvac` },
};

export default function SolarHvacHubPage() {
  return (
    <CategoryHubPage
      categoryId="solar-hvac"
      introText="Estimate solar PV system kW capacity, panel counts, roof footprint area, and appliance kWh utility costs tailored to US regional sun hours and electric rates."
    />
  );
}
