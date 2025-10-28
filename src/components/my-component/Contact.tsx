import { useEffect, useRef, useState } from "react";
import LaserFlow from "../LaserFlow";
import avatar from "@/assets/anh cho contact.jpeg";
import { Button } from "../ui/stateful-button";
import emailjs from "@emailjs/browser";
import {
  TextRevealCard,
  TextRevealCardDescription,
  TextRevealCardTitle,
} from "../ui/text-reveal-card";
import { AnimatedTooltip } from "../ui/animated-tooltip";
import fb from "@/assets/social icon/facebook.png";
import zl from "@/assets/social icon/zalo.png";
import gh from "@/assets/social icon/github.png";
import ig from "@/assets/social icon/instagram.png";
import lk from "@/assets/social icon/linkedin.png";
import tt from "@/assets/social icon/tiktok.png";

const people = [
  { id: 1, name: "gitHub", designation: "Tiến Đạt", link: "https://github.com/tiendat23web", image: gh },
  { id: 2, name: "facebook", designation: "Tiến Đạt", link: "https://www.facebook.com/tiendat2308html?locale=vi_VN", image: fb },
  { id: 3, name: "instagram", designation: "Tiến Đạt", link: "https://www.instagram.com/van_vui_ve84?igsh=MTR2M21xeXNjdDRsbQ%3D%3D&utm_source=qr", image: ig },
  { id: 4, name: "linkedin", designation: "Tiến Đạt", link: "", image: lk },
  { id: 5, name: "tiktok", designation: "Truong.html", link: "https://www.tiktok.com/@truong.html?is_from_webapp=1&sender_device=pc", image: tt },
  { id: 6, name: "Zalo", designation: "Tiến Đạt", link: "https://zalo.me/0399961553", image: zl },
];

function Contact() {
  const revealImgRef = useRef<HTMLImageElement | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);

  const [error, setError] = useState<string>("");
  const [ok, setOk] = useState<string>("");
  const [sending, setSending] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setOk("");

    // validate email
    const emailEl = emailRef.current;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailEl || !emailRegex.test(emailEl.value)) {
      setError("Email không hợp lệ.");
      return;
    }

    if (!formRef.current) return;

    try {
      setSending(true);
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );
      setOk("Gửi thành công! Mình sẽ phản hồi sớm nhất.");
      formRef.current.reset();
    } catch (err) {
      console.error(err);
      setError("Gửi thất bại, thử lại sau giúp mình nha.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      id="Contact"
      style={{
        height: isMobile ? "900px" : "1300px",
        position: "relative",
        overflow: "hidden",
        backgroundColor: "#060010",
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const el = revealImgRef.current;
        if (el) {
          el.style.setProperty("--mx", `${x}px`);
          el.style.setProperty("--my", `${y + rect.height * 0.1}px`);
        }
      }}
      onMouseLeave={() => {
        const el = revealImgRef.current;
        if (el) {
          el.style.setProperty("--mx", "-9999px");
          el.style.setProperty("--my", "-9999px");
        }
      }}
    >
      <LaserFlow horizontalBeamOffset={-0.2} verticalBeamOffset={0.1} color="#3B82F6" />

      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "86%",
          height: "58%",
          backgroundColor: "#060010",
          borderRadius: "30px",
          border: "2px solid #3B82F6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: "2rem",
          zIndex: 6,
          padding: "2%",
        }}
      >
        <div className="w-full flex lg:flex-row flex-col h-full gap-10">
          {/* FORM */}
          <form
            ref={formRef}
            onSubmit={onSubmit}
            className="lg:w-[40%] w-full p-10 border-1 border-[#3B82F6] h-full rounded-[26px] flex flex-col items-center gap-4"
          >
            <h2 className="md:text-5xl text-2xl font-bold mb-5">Liên hệ với tôi</h2>

            <div className="flex flex-col items-start gap-2 w-full">
              <label className="md:text-2xl text-sm" htmlFor="name">Name</label>
              <input
                name="name"
                id="name"
                type="text"
                placeholder="Your name"
                className="w-full md:text-xl text-sm md:h-15 h-10 focus:outline-hidden md:px-8 px-5 rounded-full border-2 border-[#3B82F6] border-dashed"
                required
              />
            </div>

            <div className="flex flex-col items-start gap-2 w-full">
              <label className="md:text-2xl text-sm" htmlFor="email">Email</label>
              <input
                ref={emailRef}
                name="email"
                id="email"
                type="email"
                placeholder="you@example.com"
                onChange={() => setError("")}
                className="w-full md:text-xl text-sm md:h-15 h-10 focus:outline-hidden md:px-8 px-5 rounded-full border-2 border-[#3B82F6] border-dashed"
                required
              />
              {error && <p className="text-sm text-red-500 font-bold">{error}</p>}
              {ok && <p className="text-sm text-green-400 font-bold">{ok}</p>}
            </div>

            <div className="flex flex-col items-start gap-2 w-full">
              <label className="md:text-2xl text-sm" htmlFor="message">Message</label>
              <textarea
                name="message"
                id="message"
                placeholder="Write your message here..."
                className="resize-none w-full md:text-xl text-sm md:h-48 h-28 focus:outline-hidden md:p-8 p-2 md:rounded-4xl rounded-xl border-2 border-[#3B82F6] border-dashed"
                required
              />
            </div>

            <div className="w-full flex items-start">
              <Button type="submit" disabled={sending}>
                {sending ? "Đang gửi..." : "Send message"}
              </Button>
            </div>
          </form>

          {/* RIGHT SIDE */}
          <div className="lg:flex hidden flex-col items-center h-full justify-between flex-1">
            <TextRevealCard text="Tạo ra điều khác biệt" revealText="Làm việc cùng tôi  ">
              <TextRevealCardTitle>Hãy cùng hợp tác</TextRevealCardTitle>
              <TextRevealCardDescription>
               Mình luôn sẵn sàng cho những dự án, ý tưởng hoặc cơ hội hợp tác mới. Hãy nhắn cho mình — cùng nhau biến nó thành hiện thực nhé!
              </TextRevealCardDescription>
            </TextRevealCard>

            <div className="flex flex-col h-[30%] items-start w-full justify-center gap-5">
              <h1 className="text-4xl font-bold">social media</h1>
              <div className="flex flex-row items-center w-full">
                <AnimatedTooltip items={people} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* REVEAL IMG */}
      <img
        className="hidden md:block"
        ref={revealImgRef}
        src={avatar}
        alt="Reveal effect"
        style={
          {
            position: "absolute",
            height: "50%",
            objectFit: "cover",
            top: "-2%",
            zIndex: 5,
            mixBlendMode: "lighten",
            opacity: 0.3,
            pointerEvents: "none",
            "--mx": "-9999px",
            "--my": "-9999px",
            WebkitMaskImage:
              "radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)",
            maskImage:
              "radial-gradient(circle at var(--mx) var(--my), rgba(255,255,255,1) 0px, rgba(255,255,255,0.95) 60px, rgba(255,255,255,0.6) 120px, rgba(255,255,255,0.25) 180px, rgba(255,255,255,0) 240px)",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          } as unknown as React.CSSProperties
        }
      />
    </div>
  );
}

export default Contact;
