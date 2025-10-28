import ScrollReveal from "../../ScrollReveal";

function Time2024() {
  return (
    <div className="grid lg:grid-cols-2 grid-cols-1 gap-6 items-center">
      <div className="flex flex-col gap-4 text-white">
        <ScrollReveal className="text-2xl lg:text-3xl font-bold">
          Tăng tốc • Dự án thực hành & WordPress
        </ScrollReveal>

        <ScrollReveal className="text-base lg:text-lg leading-7 text-slate-200">
          Xây nhiều project practice, chú trọng trải nghiệm người dùng và hiệu năng.
          Làm quen WordPress, plugin thương mại điện tử, và triển khai thực tế.
        </ScrollReveal>
      </div>

      <div className="flex flex-col gap-3 text-slate-300">
        <ScrollReveal className="text-sm">
          • <span className="text-white font-semibold">TiendatStore</span> (HTML, CSS, JS):
          Website bán điện thoại: trang chủ, danh mục, chi tiết, giỏ hàng, thanh toán.
          Tập trung UI hiện đại, logic giỏ hàng và trải nghiệm đa thiết bị.
        </ScrollReveal>

        <ScrollReveal className="text-sm">
          • <span className="text-white font-semibold">TiendatGarden</span> (WordPress, WooCommerce):
          Website cửa hàng thực phẩm sạch. Tối ưu giao diện, danh mục, giỏ hàng, thanh toán, SEO cơ bản.
        </ScrollReveal>

        <ScrollReveal className="text-sm">
          • <span className="text-white font-semibold">Phao hoa</span> (HTML, CSS, JS):
          Mô phỏng bắn pháo hoa, luyện animation và tương tác click/chạm, tối ưu mobile/desktop.
        </ScrollReveal>
      </div>
    </div>
  );
}

export default Time2024;
