import { useState } from "react";
import Link from "next/link";
import { CalendarDays, ChevronRight, MapPin, Users } from "lucide-react";

import { Button, Card } from "@/shared/ui";

import type { TourEvent, TourStop } from "../domain/tour";

export function TourAttendance({
  event,
  stops,
  initialStop,
}: {
  event: TourEvent;
  stops: TourStop[];
  initialStop: TourStop;
}) {
  const [stop, setStop] = useState(initialStop);
  const { checkedIn, expected } = stop;

  return (
    <>
      <nav aria-label="Đường dẫn" className="flex items-center gap-2 text-[13px] text-[#536258]">
        <Link href="/ovenote/su-kien" className="hover:underline">
          Sự kiện
        </Link>
        <ChevronRight size={14} />
        {event.code}
      </nav>
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs">
          <span className="rounded-sm bg-emerald-800 px-2 py-0.5 font-semibold text-white">● {event.status}</span>
          <span className="rounded-sm bg-[#e8efea] px-2 py-0.5">{event.kind}</span>
        </div>
        <h1 className="max-w-2xl text-2xl leading-tight font-semibold">{event.name}</h1>
        <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-[#536258]">
          <span className="flex items-center gap-1.5">
            <CalendarDays size={15} />
            {event.date} · {event.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin size={15} />
            {event.destination}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={15} />
            {event.registered} / {event.capacity} người
          </span>
        </div>
      </div>
      <h2 className="border-b pb-3 font-semibold text-emerald-900">Lịch trình &amp; điểm danh</h2>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <Card className="gap-0 rounded-lg bg-white py-0">
          <h3 className="border-b px-4 py-3 font-semibold">Lịch trình hôm nay</h3>
          <ul className="divide-y">
            {stops.map((item) => (
              <li key={item.time}>
                <Button
                  variant="ghost"
                  className="h-auto min-h-11 w-full justify-start rounded-none px-4 py-2 text-left whitespace-normal aria-pressed:bg-emerald-50 aria-pressed:text-emerald-900"
                  aria-pressed={item.time === stop.time}
                  onClick={() => setStop(item)}
                >
                  <time className="mr-2 shrink-0 text-[#536258]">{item.time}</time>
                  {item.name}
                </Button>
              </li>
            ))}
          </ul>
        </Card>
        <Card className="gap-2 rounded-lg bg-white px-4 py-4" aria-live="polite">
          <h3 className="font-semibold">{stop.name}</h3>
          {checkedIn !== undefined && expected !== undefined ? (
            <>
              <p className="text-[#536258]">
                <strong className="text-4xl text-[#14251d]">{checkedIn}</strong> / {expected} có mặt
              </p>
              <progress
                aria-label="Tiến độ điểm danh"
                value={checkedIn}
                max={expected}
                className="h-2 w-full accent-emerald-800"
              />
              <p className="mt-1 flex justify-between text-[#536258]">
                Chưa có mặt <strong className="text-red-800">{expected - checkedIn}</strong>
              </p>
            </>
          ) : (
            <p className="text-[#536258]">{stop.status === "optional" ? "Không điểm danh" : "Chưa tới điểm này"}</p>
          )}
        </Card>
      </div>
    </>
  );
}
