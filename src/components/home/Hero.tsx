"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
export default function Hero() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  function move(step: number) {
    setSlide((current) => (current + step + 3) % 3);
  }
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => move(1), 6500);
    return () => clearTimeout(timer);
  }, [slide, paused]);

  return (
    <section
      className="hero v3 hs banner relative mt-0 overflow-visible"
      aria-roledescription="carousel"
      aria-label="Highlights"
      data-tone={["lav", "peach", "blush"][slide]}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <i className="doodle h1 absolute hidden pointer-events-none z-0 w-[26px] h-[26px] text-[#f39bb8] left-[4%] top-[22%] opacity-[.55]">
        <svg
          className="w-full h-full"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
        </svg>
      </i>
      <i className="doodle s1 absolute hidden pointer-events-none z-0 w-[20px] h-[20px] text-[var(--gold)] left-[44%] top-[12%] opacity-[.55]">
        <svg
          className="w-full h-full"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 2l2.2 6.6L21 9l-5.3 4.2L17.6 20 12 16.2 6.4 20l1.9-6.8L3 9l6.8-.4z" />
        </svg>
      </i>
      <i className="doodle k1 absolute hidden pointer-events-none z-0 w-[30px] h-[30px] text-[#c9b3e6] left-[47%] bottom-[22%] opacity-[.55]">
        <svg
          className="w-full h-full"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
        </svg>
      </i>
      <i className="doodle h2 font-bold text-[var(--purple)] absolute hidden pointer-events-none z-0 w-[18px] h-[18px] opacity-[.55] right-[5%] top-[16%] tracking-[-.02em]">
        <svg
          className="w-full h-full"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
        </svg>
      </i>
      <i className="doodle k2 absolute hidden pointer-events-none z-0 w-[22px] h-[22px] text-[var(--gold)] right-[3%] bottom-[30%] opacity-[.55]">
        <svg
          className="w-full h-full"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z" />
        </svg>
      </i>
      <div className="hs-track grid relative rounded-[0] overflow-hidden isolate">
        <div
          className={`hs-slide full relative flex max-[761px]:block items-center min-h-full ${slide === 0 ? "on" : ""}`}
          data-tone="lav"
          aria-roledescription="slide"
          aria-label="1 of 3"
        >
          <div className="hs-bg overflow-hidden">
            <Image
              unoptimized
              width={1600}
              height={600}
              preload
              className="block max-w-full absolute top-0 right-0 h-full w-full object-cover opacity-[1]"
              src="/home-v9/7.webp"
              alt="A smiling mother holds her happy baby at home"
            />
          </div>
          <div className="wrap w-full relative z-2 block gap-[40px] items-center max-w-[none]">
            <div className="hero-text min-w-0">
              <span className="badge hidden items-center gap-[10px] font-semibold text-[13.3px] text-[var(--purple)]">
                <b className="text-[#fff] rounded-full py-[4px] px-[12px] text-[12.35px]">
                  35+
                </b>
                Years of Mother &amp; Child Care
              </span>
              <h1 className="h1s mt-[24px] leading-[1.15] font-normal text-[#6a3a96] tracking-[-.01em]">
                Caring for Mothers{" "}
                <strong className="block text-[#f5a12a] font-normal whitespace-nowrap max-[761px]:whitespace-normal tracking-[0] text-[1.02em] leading-[1.15] mt-[4px]">
                  &amp; Their Little Ones
                </strong>
              </h1>
              <p className="lead text-[#5c5970] not-italic">
                From the first heartbeat to your child&apos;s growing years, one
                trusted team for mother and child, all under one roof.
              </p>
              <div className="ctas flex gap-[12px] items-center flex-wrap">
                <button
                  className="btn js-book inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[52px] max-[761px]:w-full"
                  type="button"
                >
                  Book Appointment{" "}
                  <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`hs-slide full relative flex max-[761px]:block items-center min-h-full ${slide === 1 ? "on" : ""}`}
          data-tone="peach"
          aria-roledescription="slide"
          aria-label="2 of 3"
        >
          <div className="hs-bg overflow-hidden">
            <Image
              unoptimized
              width={1600}
              height={600}
              loading="eager"
              className="block max-w-full absolute top-0 right-0 h-full w-full object-cover opacity-[1]"
              src="/home-v9/8.webp"
              alt="A smiling mother holds her baby outdoors in soft sunlight"
            />
          </div>
          <div className="wrap w-full relative z-2 block gap-[40px] items-center max-w-[none]">
            <div className="hero-text min-w-0">
              <span className="badge hidden items-center gap-[10px] font-semibold text-[13.3px] text-[var(--purple)]">
                <b className="text-[#fff] rounded-full py-[4px] px-[12px] text-[12.35px]">
                  ♥
                </b>
                Mother &amp; Baby
              </span>
              <h1 className="h1s mt-[24px] leading-[1.15] font-normal text-[#6a3a96] tracking-[-.01em]">
                Every Mother Deserves{" "}
                <strong className="block text-[#f5a12a] font-normal whitespace-nowrap max-[761px]:whitespace-normal tracking-[0] text-[1.02em] leading-[1.15] mt-[4px]">
                  Gentle, Expert Care
                </strong>
              </h1>
              <p className="lead text-[#5c5970] not-italic">
                Pregnancy, safe delivery and recovery care that puts you and
                your baby at ease, every step of the way.
              </p>
              <div className="ctas flex gap-[12px] items-center flex-wrap">
                <button
                  className="btn js-book inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[52px] max-[761px]:w-full"
                  type="button"
                >
                  Book Appointment{" "}
                  <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div
          className={`hs-slide full relative flex max-[761px]:block items-center min-h-full ${slide === 2 ? "on" : ""}`}
          data-tone="blush"
          aria-roledescription="slide"
          aria-label="3 of 3"
        >
          <div className="hs-bg overflow-hidden">
            <Image
              unoptimized
              width={1600}
              height={600}
              loading="eager"
              className="block max-w-full absolute top-0 right-0 h-full w-full object-cover opacity-[1]"
              src="/home-v9/9.webp"
              alt="A little girl whispers to her smiling mother at home"
            />
          </div>
          <div className="wrap w-full relative z-2 block gap-[40px] items-center max-w-[none]">
            <div className="hero-text min-w-0">
              <span className="badge hidden items-center gap-[10px] font-semibold text-[13.3px] text-[var(--purple)]">
                <b className="text-[#fff] rounded-full py-[4px] px-[12px] text-[12.35px]">
                  ♥
                </b>
                Child Care
              </span>
              <h1 className="h1s mt-[24px] leading-[1.15] font-normal text-[#6a3a96] tracking-[-.01em]">
                Healthy Beginnings for{" "}
                <strong className="block text-[#f5a12a] font-normal whitespace-nowrap max-[761px]:whitespace-normal tracking-[0] text-[1.02em] leading-[1.15] mt-[4px]">
                  Happy Childhoods
                </strong>
              </h1>
              <p className="lead text-[#5c5970] not-italic">
                Newborn care, vaccinations and paediatric check-ups, with child
                specialists available round the clock.
              </p>
              <div className="ctas flex gap-[12px] items-center flex-wrap">
                <button
                  className="btn js-book inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[52px] max-[761px]:w-full"
                  type="button"
                >
                  Book Appointment{" "}
                  <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
                    →
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="hs-nav absolute z-4 flex items-center justify-start max-[761px]:justify-center h-auto">
        <button
          className="hs-prev w-[44px] h-[44px] cursor-pointer hidden place-items-center"
          type="button"
          aria-label="Previous slide"
          onClick={() => move(-1)}
        >
          <svg
            className="w-[18px] h-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>
        <div className="hs-dots flex">
          <button
            className={`p-0 cursor-pointer ${slide === 0 ? "on" : ""}`}
            type="button"
            aria-label="Slide 1"
            onClick={() => setSlide(0)}
            aria-current={slide === 0}
          />
          <button
            className={`p-0 cursor-pointer ${slide === 1 ? "on" : ""}`}
            type="button"
            aria-label="Slide 2"
            onClick={() => setSlide(1)}
            aria-current={slide === 1}
          />
          <button
            className={`p-0 cursor-pointer ${slide === 2 ? "on" : ""}`}
            type="button"
            aria-label="Slide 3"
            onClick={() => setSlide(2)}
            aria-current={slide === 2}
          />
        </div>
        <button
          className="hs-next w-[44px] h-[44px] cursor-pointer hidden place-items-center"
          type="button"
          aria-label="Next slide"
          onClick={() => move(1)}
        >
          <svg
            className="w-[18px] h-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </button>
      </div>
      <svg
        className="wave cloud bottom absolute left-0 w-full h-[64px] max-[761px]:h-[34px] hidden z-0 bottom-[-1px]"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#ffffff"
          d="M0 90V58a75.5 34 0 0 1 151.0 0a55.4 24 0 0 1 110.8 0a85.6 40 0 0 1 171.2 0a47.85 20 0 0 1 95.7 0a70.5 30 0 0 1 141.0 0a60.4 26 0 0 1 120.8 0a90.65 42 0 0 1 181.3 0a50.35 22 0 0 1 100.7 0a75.5 36 0 0 1 151.0 0a62.95 28 0 0 1 125.9 0a45.3 20 0 0 1 90.6 0V90z"
        />
      </svg>
      <div
        className="hq z-3 mt-[-74px] max-[761px]:mt-[-58px]"
        aria-label="Quick booking"
      >
        <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-2 block gap-[40px] items-center">
          <div className="hq-row min-w-0 grid grid-cols-4 max-[761px]:grid-cols-2">
            <button
              data-online="true"
              type="button"
              className="hq-c js-book flex flex-col items-center justify-center gap-[12px] max-[761px]:gap-[8px] text-[#1f2b70] text-center no-underline cursor-pointer border-0 font-[inherit]"
            >
              <span className="hq-ic grid place-items-center w-[56px] max-[761px]:w-[44px] h-[56px] max-[761px]:h-[44px] rounded-[0]">
                <svg
                  className="w-[50px] max-[761px]:w-[40px] h-[50px] max-[761px]:h-[40px]"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="7"
                    y="13"
                    width="28"
                    height="20"
                    rx="2"
                    fill="#efe8f6"
                  />
                  <path d="M3 37h36l-2 3H5z" />
                  <circle cx="21" cy="21" r="3.2" />
                  <path d="M15 30c.8-3 3.2-4.6 6-4.6s5.2 1.6 6 4.6" />
                  <path d="M29 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4 4v-4h-3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
                  <path d="M33 11h.01M36 11h.01M39 11h.01" />
                </svg>
              </span>
              <span className="hq-t">
                Book Online
                <br />
                Consult
              </span>
            </button>
            <button
              type="button"
              className="hq-c js-book flex flex-col items-center justify-center gap-[12px] max-[761px]:gap-[8px] text-[#1f2b70] text-center no-underline cursor-pointer border-0 font-[inherit]"
            >
              <span className="hq-ic grid place-items-center w-[56px] max-[761px]:w-[44px] h-[56px] max-[761px]:h-[44px] rounded-[0]">
                <svg
                  className="w-[50px] max-[761px]:w-[40px] h-[50px] max-[761px]:h-[40px]"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect
                    x="5"
                    y="9"
                    width="36"
                    height="32"
                    rx="3"
                    fill="#efe8f6"
                  />
                  <path d="M5 17h36M13 5v8M33 5v8" />
                  <path d="M11 23h3M18 23h3M25 23h3M32 23h3M11 29h3M18 29h3M25 29h3M11 35h3M18 35h3" />
                  <circle
                    cx="37"
                    cy="37"
                    r="7"
                    fill="#fbad31"
                    stroke="#fbad31"
                  />
                  <path d="m34 37 2.2 2.2L40.5 35" stroke="#fff" />
                </svg>
              </span>
              <span className="hq-t">
                Book Hospital
                <br />
                Visit
              </span>
            </button>
            <button
              type="button"
              className="hq-c js-book flex flex-col items-center justify-center gap-[12px] max-[761px]:gap-[8px] text-[#1f2b70] text-center no-underline cursor-pointer border-0 font-[inherit]"
            >
              <span className="hq-ic grid place-items-center w-[56px] max-[761px]:w-[44px] h-[56px] max-[761px]:h-[44px] rounded-[0]">
                <svg
                  className="w-[50px] max-[761px]:w-[40px] h-[50px] max-[761px]:h-[40px]"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m34 6 8 8M38 10l-5 5" />
                  <path d="M33 15 15 33l-4-4 18-18z" fill="#efe8f6" />
                  <path d="m29 11 8 8M11 29l-5 5 2 2-3 3M15 33l-5 5" />
                  <path d="M19 25l2 2M23 21l2 2M27 17l2 2" />
                  <path d="M41 3c1.5 2 1.5 3.4 0 4.2-1.5-.8-1.5-2.2 0-4.2z" />
                </svg>
              </span>
              <span className="hq-t">
                Book
                <br />
                Vaccine
              </span>
            </button>
            <button
              type="button"
              className="hq-c js-book flex flex-col items-center justify-center gap-[12px] max-[761px]:gap-[8px] text-[#1f2b70] text-center no-underline cursor-pointer border-0 font-[inherit]"
            >
              <span className="hq-ic grid place-items-center w-[56px] max-[761px]:w-[44px] h-[56px] max-[761px]:h-[44px] rounded-[0]">
                <svg
                  className="w-[50px] max-[761px]:w-[40px] h-[50px] max-[761px]:h-[40px]"
                  viewBox="0 0 48 48"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d="M11 5h24a3 3 0 0 1 3 3v35H11a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z"
                    fill="#efe8f6"
                  />
                  <path d="M15 11h12M15 15h18" />
                  <path d="M18 21v6a5 5 0 0 0 10 0v-6" />
                  <path d="M23 32v3a4 4 0 0 0 8 0v-2" />
                  <circle cx="31" cy="31" r="2" />
                  <circle
                    cx="37"
                    cy="17"
                    r="5"
                    fill="#fbad31"
                    stroke="#fbad31"
                  />
                  <path d="m35 17 1.5 1.5L39.5 15.5" stroke="#fff" />
                </svg>
              </span>
              <span className="hq-t">
                Book
                <br />
                Scans
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
