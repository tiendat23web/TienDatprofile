"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";

import PinterestPj from "@/assets/project/ProjectPinterset.png";
import AppMusic from "@/assets/project/appMusic.png";
import LangdingPage from "@/assets/project/reactFramerMotion.png";
import ThoiTiet from "@/assets/project/thoiTiet.png";
import TiendatStore from "@/assets/project/thoai.jpg";
import ViecImg from "@/assets/project/viec.png";
import CuaHangImg from "@/assets/project/cuahang.png";
import PhaoImg from "@/assets/project/phao.png";
import Github from "./my-component/iconProgram/Github";

export default function ExpandableCardDemo() {
  const [active, setActive] = useState<(typeof cards)[number] | boolean | null>(null);
  const id = useId();
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActive(false);
    }
    document.body.style.overflow = active && typeof active === "object" ? "hidden" : "auto";
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  useOutsideClick(ref, () => setActive(null));

  return (
    <>
      <AnimatePresence>
        {active && typeof active === "object" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm h-full w-full z-10"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active && typeof active === "object" ? (
          <div className="fixed inset-0 grid place-items-center z-[100]">
            <motion.button
              key={`button-${active.title}-${id}`}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.05 } }}
              className="flex absolute top-2 right-2 lg:hidden items-center justify-center bg-white rounded-full h-6 w-6"
              onClick={() => setActive(null)}
            >
              <CloseIcon />
            </motion.button>

            <motion.div
              layoutId={`card-${active.title}-${id}`}
              ref={ref}
              className="md:w-[80%] w-[90%] md:max-h-[90%] flex flex-col bg-white dark:bg-neutral-900 rounded-2xl sm:rounded-3xl overflow-auto"
            >
              <motion.div layoutId={`image-${active.title}-${id}`}>
                <img
                  src={active.src}
                  alt={active.title}
                  className="w-full lg:h-110 h-80 sm:rounded-tr-lg sm:rounded-tl-lg object-cover object-center m-auto"
                />
              </motion.div>

              <div>
                <div className="flex justify-between items-start p-4 lg:px-20 px-6 mt-5">
                  <div className="flex flex-col gap-1 w-[58%]">
                    <motion.h3
                      layoutId={`title-${active.title}-${id}`}
                      className="text-[#111827] dark:text-neutral-400 text-sm font-bold"
                    >
                      {active.title}
                    </motion.h3>
                    <motion.p
                      layoutId={`description-${active.description}-${id}`}
                      className="font-bold text-[#111827] dark:text-neutral-200 lg:text-4xl text-2xl"
                    >
                      {active.description}
                    </motion.p>
                  </div>

                  <div className="flex gap-3 items-center">
                    <motion.a
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      href={active.ctaLink}
                      target="_blank"
                      className="md:px-10 px-5 md:py-3 py-2 md:text-md text-sm rounded-full font-bold bg-black text-white"
                    >
                      {active.ctaText}
                    </motion.a>
                    <motion.a
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      href={active.gitLink}
                      target="_blank"
                      className="text-sm rounded-full font-bold bg-white"
                    >
                      <Github />
                    </motion.a>
                  </div>
                </div>

                <div className="pt-4 relative lg:px-20 p-6">
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-neutral-600 text-xs md:text-sm lg:text-base h-30 lg:h-40 md:h-fit flex flex-col items-start gap-4 overflow-auto dark:text-neutral-400"
                  >
                    {typeof active.content === "function" ? active.content() : active.content}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>

      {/* GRID LIST */}
      <ul className="mx-auto w-full grid grid-cols-1 md:grid-cols-2 items-start justify-center gap-7 lg:px-30 px-8">
        {cards.map((card) => (
          <motion.div
            layoutId={`card-${card.title}-${id}`}
            key={card.title}
            onClick={() => setActive(card)}
            className="w-full min-w-0 p-4 flex flex-col rounded-xl cursor-pointer transition-all
                       hover:bg-neutral-50 dark:hover:bg-neutral-800 overflow-hidden"
          >
            <div className="flex gap-4 flex-col w-full">
              {/* KHUNG ẢNH: khóa tỉ lệ + chặn tràn */}
              <motion.div
                layoutId={`image-${card.title}-${id}`}
                className="w-full overflow-hidden rounded-lg"
              >
                <img
                  src={card.src}
                  alt={card.title}
                  className="w-full h-full aspect-video object-cover object-center transition-transform duration-300 hover:scale-105"
                />
              </motion.div>

              <div className="flex justify-center items-center flex-col gap-3 h-30">
                <motion.h3
                  layoutId={`title-${card.title}-${id}`}
                  className="font-medium text-neutral-800 dark:text-neutral-200 text-center text-xl"
                >
                  {card.title}
                </motion.h3>
                <motion.p
                  layoutId={`description-${card.description}-${id}`}
                  className="text-neutral-600 dark:text-neutral-400 text-center text-3xl font-bold"
                >
                  {card.description}
                </motion.p>
              </div>
            </div>
          </motion.div>
        ))}
      </ul>
    </>
  );
}

export const CloseIcon = () => (
  <motion.svg
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0, transition: { duration: 0.05 } }}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4 text-black"
  >
    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
    <path d="M18 6l-12 12" />
    <path d="M6 6l12 12" />
  </motion.svg>
);

const cards = [
  {
    description: "HTML, CSS, JS",
    title: "Website bán điện thoại",
    src: TiendatStore,
    ctaText: "View",
    ctaLink: "https://tiendat23web.github.io/tiendatstore/",
    gitLink: "https://github.com/tiendat23web/tiendatstore",
    content: () => (
      <p>
        Website thương mại điện tử TiendatStore. Tôi đã thiết kế và xây dựng một website bán hàng trực tuyến sử dụng HTML, CSS và JavaScript. Giao diện trực quan, bố cục hiện đại và trải nghiệm mua sắm thân thiện cho người dùng. Website gồm trang chủ, danh mục sản phẩm, chi tiết, giỏ hàng và thanh toán, mô phỏng quy trình mua sắm thực tế. Dự án giúp tôi nâng cao kỹ năng UI, tổ chức bố cục, xử lý tương tác bằng JavaScript và tối ưu trải nghiệm đa nền tảng.
      </p>
    ),
  },
  {
    description: "WordPress, HTML, CSS, JS",
    title: "Website tìm việc làm - DatJob",
    src: ViecImg,
    ctaText: "View",
    ctaLink: "https://datjob.online/profile/",
    gitLink: "#",
    content: () => (
      <p>
        Website tìm kiếm việc làm DatJob. Tôi đã xây dựng một nền tảng hỗ trợ tìm việc và đăng tin tuyển dụng với giao diện trực quan, thanh tìm kiếm mạnh mẽ, danh sách công việc cập nhật và chức năng lọc theo ngành nghề hoặc vị trí. Dự án giúp tôi phát triển kỹ năng thiết kế giao diện người dùng, xử lý tương tác thời gian thực và tối ưu trải nghiệm trên cả desktop và thiết bị di động.
      </p>
    ),
  },
  {
    description: "WordPress, HTML, CSS, JS",
    title: "Website cửa hàng thực phẩm sạch",
    src: CuaHangImg,
    ctaText: "View",
    ctaLink: "https://tiendatgarden.store/",
    gitLink: "#",
    content: () => (
      <p>
        Website bán thực phẩm sạch TiendatGarden. Tôi đã thiết kế và xây dựng website này bằng nền tảng WordPress, với mục tiêu giới thiệu và kinh doanh thực phẩm sạch, rau củ hữu cơ và sản phẩm nông nghiệp an toàn. Giao diện hiện đại, thân thiện và tối ưu cho người dùng. Tích hợp WooCommerce để quản lý sản phẩm, giỏ hàng và thanh toán. Dự án giúp tôi rèn luyện kỹ năng tùy chỉnh giao diện, tối ưu SEO và triển khai website thương mại điện tử hoàn chỉnh.
      </p>
    ),
  },
  {
    description: "HTML, CSS, JS",
    title: "Mô phỏng bắn pháo hoa",
    src: PhaoImg,
    ctaText: "View",
    ctaLink: "https://tiendat23web.github.io/phaohoa23/",
    gitLink: "#",
    content: () => (
      <p>
        Dự án mô phỏng hiệu ứng bắn pháo hoa giúp tôi rèn luyện kỹ năng sử dụng animation bằng CSS và JavaScript để tạo hiệu ứng ánh sáng, xử lý tương tác người dùng (click/chạm để bắn pháo hoa) và tối ưu giao diện cho cả desktop lẫn thiết bị di động.
      </p>
    ),
  },
  {
    description: "React, Supabase, Tailwind CSS",
    title: "Clone Pinterest",
    src: PinterestPj,
    ctaText: "View",
    ctaLink: "https://tiendat23web.github.io/pinterest1/",
    gitLink: "https://tiendat23web.github.io/pinterest1/",
    content: () => (
      <p>
        Dự án clone Pinterest sử dụng React, TailwindCSS và Supabase. Giao diện lưới ảnh responsive, quản lý dữ liệu và xác thực người dùng qua Supabase. Giúp tôi nâng cao kỹ năng fullstack và tối ưu hiệu năng UI.
      </p>
    ),
  },
  {
    description: "HTML, CSS, JS",
    title: "App Music Mobile UI",
    src: AppMusic,
    ctaText: "View",
    ctaLink: "https://tiendat23web.github.io/test1/",
    gitLink: "https://tiendat23web.github.io/test1/",
    content: () => (
      <p>
        Giao diện ứng dụng nghe nhạc lấy cảm hứng từ Apple Music, thiết kế tối ưu cho mobile với trình phát, danh sách phát và layout hiện đại.
      </p>
    ),
  },
  {
    description: "React, Framer Motion, Tailwind CSS",
    title: "Landing Page Demo",
    src: LangdingPage,
    ctaText: "View",
    ctaLink: "https://react-framer-motion-hcsa.vercel.app",
    gitLink: "https://github.com/PhanNgocQuocVan/reactFramerMotion",
    content: () => (
      <p>
        Trang landing page responsive sử dụng React, TailwindCSS và Framer Motion, thiết kế hiện đại, hiệu ứng mượt và tương tác trực quan.
      </p>
    ),
  },
  {
    description: "HTML, CSS, JS, API",
    title: "Weather App",
    src: ThoiTiet,
    ctaText: "View",
    ctaLink: "https://tiendat23web.github.io/d-b-o-th-i-ti-t/",
    gitLink: "https://tiendat23web.github.io/d-b-o-th-i-ti-t/",
    content: () => (
      <p>
        Ứng dụng thời tiết hiển thị thông tin nhiệt độ, độ ẩm, dự báo theo API, với giao diện đơn giản và hiện đại.
      </p>
    ),
  },
];
