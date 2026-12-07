import type { Metadata } from "next";

import { TourFeatureProvider } from "@/features/tour";

export const metadata: Metadata = { title: "Sự kiện · Ovenote" };

export default function EventsPage() {
  return <TourFeatureProvider screen="events" />;
}
