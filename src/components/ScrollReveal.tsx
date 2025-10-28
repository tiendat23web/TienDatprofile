import React, { useLayoutEffect, useMemo, useRef } from "react";
import type { ReactNode, RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ValidTag = keyof JSX.IntrinsicElements;

interface ScrollRevealProps {
  children: ReactNode;
  scrollContainerRef?: RefObject<HTMLElement>;
  enableBlur?: boolean;
  baseOpacity?: number;
  baseRotation?: number;
  blurStrength?: number;

  className?: string;          // wrapper classes
  containerClassName?: string; // backward compat
  textClassName?: string;      // inner <p> classes

  rotationEnd?: string;
  wordAnimationEnd?: string;

  as?: ValidTag;               // 'div' | 'h2' | ...
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  scrollContainerRef,
  enableBlur = true,
  baseOpacity = 0.1,
  baseRotation = 3,
  blurStrength = 4,

  className = "",
  containerClassName = "",
  textClassName = "",

  rotationEnd = "bottom bottom",
  wordAnimationEnd = "bottom bottom",

  // 👇 ép literal để khỏi widen thành string
  as = "h2" as ValidTag,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);

  const content = useMemo(() => {
    if (typeof children === "string") {
      return children.split(/(\s+)/).map((chunk, i) => {
        if (/^\s+$/.test(chunk)) return chunk;
        return (
          <span className="inline-block word" key={i}>
            {chunk}
          </span>
        );
      });
    }
    return <span className="inline-block word">{children}</span>;
  }, [children]);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const scroller: HTMLElement | Window =
      scrollContainerRef?.current ?? window;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { transformOrigin: "0% 50%", rotate: baseRotation },
        {
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            scroller,
            start: "top bottom",
            end: rotationEnd,
            scrub: true,
          },
        }
      );

      const wordEls = el.querySelectorAll<HTMLElement>(".word");

      if (wordEls.length) {
        gsap.fromTo(
          wordEls,
          { opacity: baseOpacity },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.05,
            scrollTrigger: {
              trigger: el,
              scroller,
              start: "top bottom-=20%",
              end: wordAnimationEnd,
              scrub: true,
            },
          }
        );

        if (enableBlur) {
          gsap.fromTo(
            wordEls,
            { filter: `blur(${blurStrength}px)` },
            {
              filter: "blur(0px)",
              ease: "none",
              stagger: 0.05,
              scrollTrigger: {
                trigger: el,
                scroller,
                start: "top bottom-=20%",
                end: wordAnimationEnd,
                scrub: true,
              },
            }
          );
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, [
    scrollContainerRef,
    enableBlur,
    baseRotation,
    baseOpacity,
    rotationEnd,
    wordAnimationEnd,
    blurStrength,
  ]);

  // 👇 cast chuẩn trước khi createElement
  const tag = (as ?? "h2") as ValidTag;
  const wrapperClass = `my-5 ${containerClassName} ${className}`.trim();

  return React.createElement(
    tag,
    { ref: containerRef as any, className: wrapperClass } as any,
    <p className={`text-[clamp(1rem,2.8vw,3rem)] leading-[1.5] font-semibold ${textClassName}`}>
      {content}
    </p>
  );
};

export default ScrollReveal;
