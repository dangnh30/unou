import type { TourDashboard } from "../domain/tour";

export interface TourRepository {
  overview(): TourDashboard;
}
