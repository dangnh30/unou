import Link from "next/link";
import { Circle, Clock3, Plus, ScanLine, TriangleAlert } from "lucide-react";

import { Button, Card } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";

import type { TourDashboard, TourStop } from "../domain/tour";

const primaryAction = "h-10 rounded-md bg-emerald-800 px-4 text-white hover:bg-emerald-900";
const stopIcons = {
  complete: "border-emerald-800 bg-emerald-800",
  active: "border-emerald-800 bg-white ring-4 ring-emerald-100",
  optional: "scale-50 border-[#93a199] bg-[#93a199]",
  upcoming: "border-[#93a199] bg-white",
};

function stopSummary(stop: TourStop) {
  if (stop.expected !== undefined) return `${stop.checkedIn}/${stop.expected}`;
  return stop.status === "optional" ? "Không điểm danh" : "Chưa tới";
}

export function TourOverview({ overview }: { overview: TourDashboard }) {
  const { activeEvent, activeStop, events, stops, updates } = overview;
  const upcoming = events.filter((event) => event.status === "Sắp tới");
  const missing = (activeStop.expected ?? 0) - (activeStop.checkedIn ?? 0);
  const stats = [
    { label: "Đang diễn ra", value: 1, description: activeEvent.destination },
    {
      label: "Khởi hành 14 ngày tới",
      value: upcoming.filter((event) => (event.daysUntil ?? Infinity) <= 14).length,
      description: "Gần nhất 28/11",
    },
    {
      label: "Người tham gia",
      value: events.reduce((total, event) => total + event.registered, 0),
      description: "trong 4 sự kiện đang mở",
    },
    { label: "Nhắc nhở hôm nay", value: 5, description: "3 đã gửi, 2 chờ gửi" },
  ];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl leading-tight font-semibold">Tổng quan</h1>
          <p className="mt-1 text-[13px] text-[#536258]">Công ty Du lịch Xanh Travel · Thứ Bảy, 21/11/2026 · 10:42</p>
        </div>
        <Button className={primaryAction} disabled>
          <Plus />
          Tạo sự kiện
        </Button>
      </div>

      <Card
        aria-label="Sự kiện đang diễn ra"
        className="@container gap-0 rounded-lg border-l-3 border-emerald-800 bg-white py-0"
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-b px-5 py-3">
          <span className="rounded-sm bg-emerald-800 px-2 py-0.5 text-xs font-semibold text-white">● Đang diễn ra</span>
          <Link className="font-semibold hover:underline" href={`/ovenote/su-kien#${activeEvent.code}`}>
            {activeEvent.name}
          </Link>
          <span className="text-[13px] text-[#536258] @min-[740px]:ml-auto">Trưởng đoàn {activeEvent.leader}</span>
        </div>
        <div className="grid gap-6 p-5 @min-[680px]:grid-cols-[minmax(210px,0.85fr)_minmax(0,1.4fr)] @min-[680px]:items-center">
          <div className="min-w-0 space-y-2">
            <p className="text-[13px] text-[#536258]">
              Điểm danh tại <strong className="text-[#14251d]">{activeStop.name}</strong>
            </p>
            <p className="flex items-baseline gap-1.5 text-[#536258]">
              <strong className="text-4xl leading-none text-[#14251d]">{activeStop.checkedIn}</strong> /{" "}
              {activeStop.expected} người
            </p>
            <progress
              aria-label="Tiến độ điểm danh"
              className="block h-2 w-full max-w-72 accent-emerald-800"
              value={activeStop.checkedIn}
              max={activeStop.expected}
            />
            <p className="font-medium text-red-800">{missing} người chưa có mặt</p>
            <Button asChild className={cn(primaryAction, "mt-2")}>
              <Link href="/ovenote/diem-danh">
                <ScanLine />
                Mở điểm danh
              </Link>
            </Button>
          </div>
          <ol
            aria-label="Lịch trình hôm nay"
            className="relative grid grid-cols-3 gap-x-1 gap-y-4 text-center text-[13px] sm:grid-cols-6 sm:before:absolute sm:before:top-[10px] sm:before:right-[8%] sm:before:left-[8%] sm:before:h-0.5 sm:before:bg-gradient-to-r sm:before:from-emerald-800 sm:before:from-40% sm:before:to-[#dfe5e1] sm:before:to-40%"
          >
            {stops.map((stop) => (
              <li key={stop.time} className="relative flex flex-col items-center gap-1">
                <span aria-hidden="true" className={cn("size-[21px] rounded-full border-3", stopIcons[stop.status])} />
                <time className="text-[#536258]">{stop.time}</time>
                <span className={cn("leading-tight font-medium", stop.status === "active" && "text-emerald-800")}>
                  {stop.name}
                </span>
                <span className="text-[#536258]">{stopSummary(stop)}</span>
              </li>
            ))}
          </ol>
        </div>
      </Card>

      <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-[#e1e6e2] sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0 bg-white px-4 py-3">
            <dt className="text-[13px]">{stat.label}</dt>
            <dd className="mt-1 text-2xl leading-tight font-semibold">{stat.value}</dd>
            <dd className="text-[13px] text-[#536258]">{stat.description}</dd>
          </div>
        ))}
      </dl>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,1fr)]">
        <Card className="gap-0 rounded-lg bg-white py-0">
          <div className="flex items-center justify-between gap-2 border-b px-4 py-3">
            <h2 className="font-semibold">Sắp khởi hành</h2>
            <Link href="/ovenote/su-kien" className="text-[13px] text-emerald-900 hover:underline">
              Tất cả sự kiện
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[380px] border-collapse text-left text-[13px]">
              <thead className="border-b bg-[#f7f9f7] text-[#536258]">
                <tr>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Sự kiện
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Khởi hành
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Người tham gia
                  </th>
                  <th scope="col" className="px-3 py-2 font-medium">
                    Mức sẵn sàng
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {upcoming.map((event) => (
                  <tr key={event.code}>
                    <td className="px-3 py-3">
                      <Link className="font-medium hover:underline" href={`/ovenote/su-kien#${event.code}`}>
                        {event.name}
                      </Link>
                      <div className="text-[#536258]">{event.code}</div>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      {event.date}
                      <div className="mt-0.5 w-fit rounded-sm bg-emerald-50 px-1 text-emerald-900">
                        Còn {event.daysUntil} ngày
                      </div>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">
                      {event.registered} / {event.capacity}
                    </td>
                    <td className="px-3 py-3">
                      <progress
                        aria-label={`Mức sẵn sàng của ${event.name}`}
                        className="block h-2 w-20 accent-emerald-800"
                        value={4 - (event.tasksRemaining ?? 0)}
                        max={4}
                      />
                      <span className="whitespace-nowrap text-[#536258]">{event.tasksRemaining} việc cần xử lý</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        <div className="space-y-5">
          {updates.map((group, index) => {
            const Icon = [Circle, TriangleAlert, Clock3][index] ?? Circle;
            return (
              <Card key={group.title} className="gap-0 rounded-lg bg-white py-0">
                <div className="flex items-center justify-between border-b px-4 py-3">
                  <h2 className="font-semibold">{group.title}</h2>
                  <span className="text-[#536258]">{group.items.length}</span>
                </div>
                <ul className="divide-y">
                  {group.items.map((item) => (
                    <li key={item.title} className="flex items-center gap-3 px-4 py-2.5">
                      <Icon aria-hidden="true" className="size-4 shrink-0 text-emerald-800" />
                      <div className="flex-1">
                        <p className="font-medium">{item.title}</p>
                        <p className="text-[13px] text-[#536258]">{item.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}
