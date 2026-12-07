import { mockTourRepository } from "./infrastructure/mock-tour-repository";
import { TourScreen } from "./presentation/tour-screen";

export function TourFeatureProvider({ screen }: { screen: "dashboard" | "events" | "attendance" }) {
  return <TourScreen screen={screen} overview={mockTourRepository.overview()} />;
}
