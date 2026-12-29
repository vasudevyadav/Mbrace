"use client";
import { useState, useEffect, useRef } from "react";
function Counter({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(target);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function tick(now: number) {
        const progress = Math.max(0, Math.min(1, (now - start) / 1600));
        setValue(Math.round(target * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);
  return <span ref={ref}>{value.toLocaleString("en-IN")}</span>;
}
export default function Commitment() {
  return (
    <section className="cm2 relative z-5 min-h-0" aria-label="Our commitment">
      <ul className="cm2-list list-none my-0 mx-auto p-0 grid grid-cols-[repeat(4,minmax(0,1fr))] max-[981px]:grid-cols-[repeat(2,minmax(0,1fr))] max-w-[1440px] rounded-[28px] max-[761px]:rounded-[22px] overflow-hidden">
        <li className="c1 flex flex-col justify-center max-[561px]:justify-start min-h-0">
          <strong className="block tracking-[-.01em] text-[#1f2b70] whitespace-nowrap leading-[1.1]">
            <span className="cnt" data-to="110000" data-fmt="in">
              <Counter target={110000} />
            </span>
            +
          </strong>
          <small className="mt-[6px] tracking-[.04em] uppercase text-[#56536a] leading-[1.3]">
            Babies Delivered
          </small>
        </li>
        <li className="c2 flex flex-col justify-center max-[561px]:justify-start min-h-0">
          <strong className="block tracking-[-.01em] text-[#1f2b70] whitespace-nowrap leading-[1.1]">
            <span className="cnt" data-to="10">
              <Counter target={10} />
            </span>{" "}
            Lakh+
          </strong>
          <small className="mt-[6px] tracking-[.04em] uppercase text-[#56536a] leading-[1.3]">
            Happy Families
          </small>
        </li>
        <li className="c3 flex flex-col justify-center max-[561px]:justify-start min-h-0">
          <strong className="block tracking-[-.01em] text-[#1f2b70] whitespace-nowrap leading-[1.1]">
            <span className="cnt" data-to="35">
              <Counter target={35} />
            </span>
            +
          </strong>
          <small className="mt-[6px] tracking-[.04em] uppercase text-[#56536a] leading-[1.3]">
            Years of Mother &amp; Child Care
          </small>
        </li>
        <li className="c4 flex flex-col justify-center max-[561px]:justify-start min-h-0">
          <strong className="block tracking-[-.01em] text-[#1f2b70] whitespace-nowrap leading-[1.1]">
            <span className="cnt" data-to="98">
              <Counter target={98} />
            </span>
            %
          </strong>
          <small className="mt-[6px] tracking-[.04em] uppercase text-[#56536a] leading-[1.3]">
            Patient Satisfaction
          </small>
        </li>
      </ul>
    </section>
  );
}
