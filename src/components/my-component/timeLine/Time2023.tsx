import ScrollReveal from "../../ScrollReveal";

function Time2023() {
  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 gap-6 items-center">
      <div className="flex flex-col gap-4 text-white">
        <ScrollReveal className="text-2xl lg:text-3xl font-bold">
          Khởi đầu frontend • HTML/CSS/JS
        </ScrollReveal>
        <ScrollReveal className="text-base lg:text-lg leading-7 text-slate-200">
          Làm quen với HTML, CSS, JavaScript; nắm layout responsive, grid/flex.
          Thực hành các mini project UI và hiệu ứng cơ bản.
        </ScrollReveal>
        <ScrollReveal className="text-base lg:text-lg leading-7 text-slate-200">
          Bắt đầu tối ưu code theo cấu trúc component, tổ chức file rõ ràng.
        </ScrollReveal>
      </div>

      <div className="flex flex-col gap-3 text-slate-300">
        <ScrollReveal className="text-sm">
          • Làm các demo giao diện landing, gallery, hiệu ứng scroll/animation.
        </ScrollReveal>
        <ScrollReveal className="text-sm">
          • Học Git/GitHub cơ bản: init repo, commit, push, deploy GitHub Pages.
        </ScrollReveal>
      </div>
    </div>
  );
}

export default Time2023;
