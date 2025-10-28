import ScrollReveal from "../../ScrollReveal";

function Time2025() {
  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 gap-6 items-center">
      <div className="flex flex-col gap-4 text-white">
        <ScrollReveal className="text-2xl lg:text-3xl font-bold">
          Hoàn thiện portfolio • Nâng kỹ năng UI/UX
        </ScrollReveal>

        <ScrollReveal className="text-base lg:text-lg leading-7 text-slate-200">
          Tập trung refactor code, chuẩn hóa component, tối ưu hiệu năng.
          Hoàn thiện portfolio cá nhân, bổ sung mô tả dự án & liên hệ.
        </ScrollReveal>
      </div>

      <div className="flex flex-col gap-3 text-slate-300">
        <ScrollReveal className="text-sm">
          • <span className="text-white font-semibold">DatJob</span> (WordPress, HTML, CSS, JS):
          Demo nền tảng tìm việc và đăng tin tuyển dụng, có lọc theo ngành nghề/vị trí và trải nghiệm mobile tốt.
        </ScrollReveal>

        <ScrollReveal className="text-sm">
          • Tiếp tục tối ưu các dự án cũ: cải thiện Lighthouse, ảnh, lazy-load, bundle nhỏ gọn.
        </ScrollReveal>

        <ScrollReveal className="text-sm">
          • Hướng tới mở rộng stack (React/Tailwind/Framer Motion) cho các module landing & dashboard.
        </ScrollReveal>
      </div>
    </div>
  );
}

export default Time2025;
