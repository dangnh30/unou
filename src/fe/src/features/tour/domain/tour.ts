export const tourStatuses = ["Đang diễn ra", "Sắp tới", "Đã kết thúc", "Bản nháp"] as const;

export interface TourEvent {
  code: string;
  name: string;
  kind: string;
  date: string;
  duration: string;
  destination: string;
  registered: number;
  capacity: number;
  leader: string;
  status: (typeof tourStatuses)[number];
  daysUntil?: number;
  tasksRemaining?: number;
}

export interface TourStop {
  time: string;
  name: string;
  status: "complete" | "active" | "optional" | "upcoming";
  checkedIn?: number;
  expected?: number;
}

export interface TourDashboard {
  events: TourEvent[];
  activeEvent: TourEvent;
  activeStop: TourStop;
  stops: TourStop[];
  updates: {
    title: string;
    items: { title: string; description: string }[];
  }[];
}
