import { useState } from "react";

import { Button, Card } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";

import { tourStatuses, type TourEvent } from "../domain/tour";

const filters = ["Tất cả", ...tourStatuses] as const;

export function TourEvents({ events }: { events: TourEvent[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tất cả");
  const visibleEvents = filter === "Tất cả" ? events : events.filter((event) => event.status === filter);

  return (
    <>
      <div>
        <h1 className="text-2xl leading-tight font-semibold">Sự kiện</h1>
        <p className="mt-1 text-[#536258]">Tour, hội nghị, khoá học bạn đang điều hành.</p>
      </div>
      <div
        className="flex flex-wrap gap-1 rounded-md bg-[#ebf1ed] p-1"
        role="group"
        aria-label="Lọc trạng thái sự kiện"
      >
        {filters.map((item) => (
          <Button
            key={item}
            variant={filter === item ? "outline" : "ghost"}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}{" "}
            <span className="text-[#536258]">
              {item === "Tất cả" ? events.length : events.filter((event) => event.status === item).length}
            </span>
          </Button>
        ))}
      </div>
      <Card className="gap-0 rounded-lg bg-white py-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left">
            <thead className="border-b bg-[#f7f9f7] text-[13px] text-[#536258]">
              <tr>
                {["Sự kiện", "Thời gian", "Điểm đến", "Người tham gia", "Trưởng đoàn", "Trạng thái"].map((label) => (
                  <th scope="col" key={label} className="px-3 py-2 font-medium">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y">
              {visibleEvents.map((event) => (
                <tr key={event.code} id={event.code} className="scroll-mt-20 target:bg-emerald-50">
                  <th scope="row" className="max-w-72 px-3 py-3 font-medium">
                    <span>{event.name}</span>
                    <span className="block text-[13px] font-normal text-[#536258]">
                      {event.code} · {event.kind}
                    </span>
                  </th>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {event.date}
                    <div className="text-[13px] text-[#536258]">{event.duration}</div>
                  </td>
                  <td className="px-3 py-3">{event.destination}</td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {event.registered} / {event.capacity}
                  </td>
                  <td className="px-3 py-3">
                    {event.leader || (
                      <span className="rounded-sm bg-red-50 px-2 py-0.5 text-xs whitespace-nowrap text-red-800">
                        Chưa phân công
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3">
                    <span
                      className={cn(
                        "rounded-sm bg-emerald-50 px-2 py-0.5 text-xs whitespace-nowrap text-emerald-900",
                        event.status === "Đang diễn ra" && "bg-emerald-800 text-white",
                        event.status === "Bản nháp" && "bg-muted text-muted-foreground",
                      )}
                    >
                      {event.status}
                    </span>
                  </td>
                </tr>
              ))}
              {!visibleEvents.length && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-left text-[#536258]">
                    Không có sự kiện phù hợp.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
