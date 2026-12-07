import type { Metadata } from "next";

import { TourFeatureProvider } from "@/features/tour";

export const metadata: Metadata = { title: "Điểm danh · Ovenote" };

export default function AttendancePage() {
  return <TourFeatureProvider screen="attendance" />;
}
