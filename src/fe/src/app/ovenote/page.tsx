import type { Metadata } from "next";

import { TourFeatureProvider } from "@/features/tour";

export const metadata: Metadata = { title: "Tổng quan · Ovenote" };

export default function OvenotePage() {
  return <TourFeatureProvider screen="dashboard" />;
}
