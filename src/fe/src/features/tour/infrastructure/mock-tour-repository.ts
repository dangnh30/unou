import type { TourRepository } from "../application/tour-repository";
import type { TourEvent, TourStop } from "../domain/tour";

const activeEvent: TourEvent = {
  code: "OVN-HN-2111",
  name: "City tour Hà Nội – Đoàn học sinh THPT Chu Văn An",
  kind: "Tour du lịch",
  date: "21/11/2026",
  duration: "07:00–17:30",
  destination: "Hà Nội",
  registered: 86,
  capacity: 90,
  leader: "Trần Thu Hà",
  status: "Đang diễn ra",
};

const activeStop: TourStop = {
  time: "10:30",
  name: "Văn Miếu – Quốc Tử Giám",
  status: "active",
  checkedIn: 71,
  expected: 84,
};

export const mockTourRepository: TourRepository = {
  overview: () => ({
    activeEvent,
    activeStop,
    events: [
      activeEvent,
      {
        code: "OVN-DL-2811",
        name: "Đà Lạt 3 ngày 2 đêm – Công ty Ánh Dương",
        kind: "Tour du lịch",
        date: "28/11/2026",
        duration: "3 ngày 2 đêm",
        destination: "Đà Lạt, Lâm Đồng",
        registered: 28,
        capacity: 30,
        leader: "Nguyễn Minh Tuấn",
        status: "Sắp tới",
        daysUntil: 7,
        tasksRemaining: 2,
      },
      {
        code: "OVN-PQ-0512",
        name: "Hội nghị khách hàng 2026 – Phú Quốc",
        kind: "Sự kiện – hội nghị",
        date: "05/12/2026",
        duration: "3 ngày 2 đêm",
        destination: "Phú Quốc, Kiên Giang",
        registered: 120,
        capacity: 130,
        leader: "Lê Hoàng Yến",
        status: "Sắp tới",
        daysUntil: 14,
        tasksRemaining: 1,
      },
      {
        code: "OVN-HL-1212",
        name: "Hạ Long 2 ngày 1 đêm – Ghép đoàn khách lẻ",
        kind: "Tour du lịch",
        date: "12/12/2026",
        duration: "2 ngày 1 đêm",
        destination: "Vịnh Hạ Long, Quảng Ninh",
        registered: 24,
        capacity: 30,
        leader: "",
        status: "Sắp tới",
        daysUntil: 21,
        tasksRemaining: 1,
      },
      {
        code: "OVN-HA-NHAP",
        name: "Teambuilding quý 1/2027 – Hội An",
        kind: "Tour du lịch",
        date: "Chưa chốt",
        duration: "",
        destination: "Hội An, Quảng Nam",
        registered: 0,
        capacity: 60,
        leader: "",
        status: "Bản nháp",
      },
    ],
    stops: [
      { time: "07:00", name: "Tập trung & lên xe", status: "complete", checkedIn: 84, expected: 84 },
      { time: "08:30", name: "Lăng Chủ tịch Hồ Chí Minh", status: "complete", checkedIn: 84, expected: 84 },
      activeStop,
      { time: "12:00", name: "Ăn trưa", status: "optional" },
      { time: "14:00", name: "Bảo tàng Dân tộc học", status: "upcoming" },
      { time: "16:30", name: "Lên xe về trường", status: "upcoming" },
    ],
    updates: [
      {
        title: "Hạng mục cần chú ý",
        items: [
          {
            title: "Thu đủ số CCCD cho vé máy bay",
            description: "Đà Lạt 3 ngày 2 đêm · Quá hạn 20/11 · Đặng Thu Trang",
          },
          {
            title: "Gửi vé QR cho 6 khách còn thiếu",
            description: "Hội nghị khách hàng 2026 · Quá hạn 19/11 · Đặng Thu Trang",
          },
          {
            title: "Gửi báo cáo điểm danh cho nhà trường",
            description: "City tour Hà Nội · Chưa giao người phụ trách · hạn 24/11",
          },
          {
            title: "Tổ chức gala dinner, MC",
            description: "Đà Lạt 3 ngày 2 đêm · Chưa giao người phụ trách · hạn 29/11",
          },
          {
            title: "Đặt xe đưa đón sân bay Phú Quốc",
            description: "Hội nghị khách hàng 2026 · Chưa giao người phụ trách · hạn 30/11",
          },
        ],
      },
      {
        title: "Cần xử lý",
        items: [
          { title: "2 người thiếu số CCCD", description: "Đà Lạt 3 ngày 2 đêm – Công ty Ánh Dương" },
          { title: "4 người chưa xếp phòng", description: "Đà Lạt 3 ngày 2 đêm – Công ty Ánh Dương" },
          { title: "6 người chưa nhận vé QR", description: "Hội nghị khách hàng 2026 – Phú Quốc" },
          { title: "Chưa phân công trưởng đoàn", description: "Hạ Long 2 ngày 1 đêm – Ghép đoàn khách lẻ" },
        ],
      },
      {
        title: "Nhắc nhở sắp gửi",
        items: [
          { title: "Tập trung ăn trưa lúc 12:00", description: "Hôm nay 11:30 · City tour Hà Nội" },
          { title: "Lên xe về trường lúc 16:30", description: "Hôm nay 16:00 · City tour Hà Nội" },
          { title: "Chuẩn bị hành lý cho chuyến đi Đà Lạt", description: "25/11 09:00 · Đà Lạt 3 ngày 2 đêm" },
          { title: "Có mặt tại sân bay Nội Bài trước 05:30", description: "27/11 20:00 · Đà Lạt 3 ngày 2 đêm" },
        ],
      },
    ],
  }),
};
