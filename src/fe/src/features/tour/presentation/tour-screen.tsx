"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CalendarCheck,
  ChartNoAxesColumn,
  Flag,
  House,
  List,
  Menu,
  Plus,
  ScanLine,
  Search,
  SlidersHorizontal,
  Users,
} from "lucide-react";

import { Button, Input } from "@/shared/ui";
import { cn } from "@/shared/lib/utils";

import type { TourDashboard } from "../domain/tour";
import { TourOverview } from "./tour-overview";
import { TourEvents } from "./tour-events";
import { TourAttendance } from "./tour-attendance";

const navigation = [
  { screen: "dashboard", href: "/ovenote", label: "Tổng quan", icon: House },
  { screen: "events", href: "/ovenote/su-kien", label: "Sự kiện", icon: List },
  { screen: "attendance", href: "/ovenote/diem-danh", label: "Điểm danh", icon: ScanLine },
] as const;

const previewNavigation = [
  { label: "Thông báo", icon: Bell, count: 2 },
  { label: "Thống kê", icon: ChartNoAxesColumn },
  { label: "Quản lý nhân sự", icon: Users, children: ["Nhân viên", "Chấm công", "Lịch phân công"] },
  { label: "Hồ sơ doanh nghiệp", icon: Flag },
  { label: "Cấu hình doanh nghiệp", icon: SlidersHorizontal },
  { label: "Tạo sự kiện", icon: Plus },
];

export function TourScreen({
  overview,
  screen,
}: {
  overview: TourDashboard;
  screen: (typeof navigation)[number]["screen"];
}) {
  const [desktopOpen, setDesktopOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { activeStop } = overview;
  const matchingEvents = overview.events.filter((event) =>
    `${event.name} ${event.code} ${event.destination}`
      .toLocaleLowerCase("vi")
      .includes(query.trim().toLocaleLowerCase("vi")),
  );

  return (
    <div className="min-h-screen bg-[#f3f6f4] text-[14px] text-[#14251d]">
      <div
        className={cn(
          "mx-auto grid min-h-screen max-w-[1920px] grid-cols-[minmax(0,1fr)]",
          desktopOpen && "min-[1050px]:grid-cols-[248px_minmax(0,1fr)] md:grid-cols-[224px_minmax(0,1fr)]",
        )}
      >
        <aside
          id="ovenote-navigation"
          className={cn(
            "fixed top-[61px] bottom-0 z-20 w-60 flex-col overflow-y-auto border-r border-black/10 bg-white p-3 md:sticky md:top-0 md:h-screen md:w-auto",
            mobileOpen ? "flex" : "hidden",
            desktopOpen ? "md:flex" : "md:hidden",
          )}
        >
          <Link href="/ovenote" className="mb-5 flex items-center gap-2.5 px-2 py-2 text-lg font-semibold">
            <span className="grid size-7 place-items-center rounded-md bg-emerald-800 text-white">
              <CalendarCheck size={20} />
            </span>
            Ovenote
          </Link>
          <nav aria-label="Điều hướng Ovenote" className="space-y-0.5">
            {navigation.map(({ screen: item, href, label, icon: Icon }) => (
              <Link
                key={item}
                href={href}
                aria-current={item === screen ? "page" : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex h-10 items-center gap-3 rounded-md border-l-2 border-transparent px-2 hover:bg-emerald-50",
                  item === screen && "border-emerald-800 bg-[#e4f0e8] font-semibold text-emerald-900",
                )}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
            {previewNavigation.map(({ label, icon: Icon, count, children }) => (
              <div key={label} title="Chưa có trong bản thử nghiệm">
                <div className="flex h-10 items-center gap-3 px-2.5 text-[#43524a]">
                  <Icon size={16} />
                  {label}
                  {count && <span className="ml-auto rounded bg-emerald-800 px-1.5 text-xs text-white">{count}</span>}
                </div>
                {children && (
                  <ul className="ml-5 border-l pl-5 text-[#43524a]">
                    {children.map((child) => (
                      <li key={child} className="py-2">
                        {child}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>
          <Link
            href="/ovenote/diem-danh"
            className="mt-auto hidden space-y-2 rounded-md border bg-[#fbfcfb] p-3 hover:bg-emerald-50 md:block"
          >
            <span className="rounded bg-emerald-800 px-2 py-0.5 text-xs font-semibold text-white">Đang điểm danh</span>
            <p className="font-semibold">{activeStop.name}</p>
            <p className="text-xs text-muted-foreground">
              {activeStop.checkedIn}/{activeStop.expected} người có mặt
            </p>
            <progress
              aria-label="Tiến độ điểm danh"
              className="h-2 w-full accent-emerald-800"
              value={activeStop.checkedIn}
              max={activeStop.expected}
            />
          </Link>
        </aside>

        <div className="min-w-0">
          <header className="sticky top-0 z-10 flex h-[61px] items-center gap-3 border-b border-black/10 bg-white px-4 sm:px-7">
            <Button
              variant="outline"
              size="icon-lg"
              className="md:hidden"
              aria-label="Thanh điều hướng"
              aria-expanded={mobileOpen}
              aria-controls="ovenote-navigation"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <Menu />
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              className="hidden md:inline-flex"
              aria-label="Thanh điều hướng"
              aria-expanded={desktopOpen}
              aria-controls="ovenote-navigation"
              onClick={() => setDesktopOpen(!desktopOpen)}
            >
              <Menu />
            </Button>
            <div className="relative w-full max-w-[420px] min-w-0">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="h-9 bg-[#fbfcfb] pl-9"
                type="search"
                aria-label="Tìm sự kiện"
                placeholder="Tìm sự kiện, mã tour, điểm đến…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {screen !== "events" && query.trim() && (
                <ul
                  aria-label="Kết quả tìm kiếm"
                  className="absolute right-0 left-0 mt-2 divide-y rounded-md border bg-white shadow-md"
                >
                  {matchingEvents.map((event) => (
                    <li key={event.code}>
                      <Link
                        className="block p-3 hover:bg-emerald-50"
                        href={`/ovenote/su-kien#${event.code}`}
                        onClick={() => setQuery("")}
                      >
                        {event.name}
                      </Link>
                    </li>
                  ))}
                  {!matchingEvents.length && <li className="p-3 text-muted-foreground">Không tìm thấy sự kiện</li>}
                </ul>
              )}
            </div>
            <span
              className="ml-auto grid size-9 shrink-0 place-items-center rounded-full bg-[#e4f0e8] text-xs font-semibold text-emerald-900"
              aria-label="Lê Minh Châu"
            >
              LC
            </span>
          </header>
          <main className="space-y-5 p-4 sm:p-7">
            {screen === "dashboard" && <TourOverview overview={overview} />}
            {screen === "events" && <TourEvents events={matchingEvents} />}
            {screen === "attendance" && (
              <TourAttendance event={overview.activeEvent} stops={overview.stops} initialStop={activeStop} />
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
