"use client";
import Image from "next/image";
import { useRef } from "react";
const reviews = [
  {
    speciality: "Women's Care",
    quote:
      "“The doctor explained my reports patiently and I never felt rushed. The staff were kind at every step.”",
    name: "Lakshmi P",
  },
  {
    speciality: "Pregnancy & Birth",
    quote:
      "“The team made us feel heard and supported throughout every appointment. Today, we are grateful parents.”",
    name: "Ananya & Vivek",
  },
  {
    speciality: "Child Care",
    quote:
      "“Every question was answered honestly. The experience felt personal, respectful and reassuring to us.”",
    name: "Meera & Arjun",
  },
  {
    speciality: "Fertility Care",
    quote:
      "“Clear guidance, warm care and constant encouragement gave us confidence through the entire journey.”",
    name: "Riya Sharma",
  },
  {
    speciality: "Pregnancy & Birth",
    quote:
      "“From the first scan to delivery, the care was calm and well organised. We felt safe the whole time.”",
    name: "Sneha & Karthik",
  },
  {
    speciality: "Child Care",
    quote:
      "“The NICU team kept us informed every day and treated our little one like their very own baby.”",
    name: "Divya R",
  },
];

export default function Reviews() {
  const track = useRef<HTMLDivElement>(null);
  function scroll(direction: number) {
    const row = track.current;
    const card = row?.querySelector(".rv8");
    if (row && card)
      row.scrollBy({
        left: direction * (card.getBoundingClientRect().width + 20),
        behavior: "smooth",
      });
  }
  return (
    <section className="rv8-sec relative overflow-hidden m-0" id="testimonials">
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1">
        <div className="rv8-head min-w-0 flex items-center gap-[24px] max-[641px]:gap-[14px] mb-[26px] flex-wrap">
          <div className="flex-1 min-w-[240px]">
            <h2 className="h2 font-normal text-[#6a3a96] tracking-[-.01em]">
              What Our{" "}
              <em className="not-italic text-[#f5a12a] no-underline font-normal text-[.92em] tracking-[0]">
                Patients Say
              </em>
            </h2>
            <p className="lead text-[var(--copy)] max-w-[560px]">
              Real experiences from mothers and families who trusted us with
              their pregnancy, birth and child care.
            </p>
          </div>
          <div className="rv8-sum flex items-center gap-[12px] py-[10px] px-[16px] rounded-[16px]">
            <span className="rv8-g">
              <Image
                unoptimized
                className="block max-w-full"
                src="/home-v9/23.webp"
                alt=""
                width="26"
                height="26"
              />
            </span>
            <strong className="text-[var(--navy8)]">4.9</strong>
            <span className="flex flex-col gap-[3px]">
              <span className="stars text-[var(--gold8)] tracking-[2px] text-[14px]">
                ★★★★★
              </span>
              <small className="text-[11.5px] text-[var(--body8)]">
                Google Rating
              </small>
            </span>
          </div>
          <div className="rv8-nav flex max-[641px]:hidden gap-[8px]">
            <button
              className="rv8-b prev w-[42px] h-[42px] leading-[1] cursor-pointer"
              type="button"
              aria-label="Previous reviews"
              onClick={() => scroll(-1)}
            >
              ‹
            </button>
            <button
              className="rv8-b next w-[42px] h-[42px] leading-[1] cursor-pointer"
              type="button"
              aria-label="Next reviews"
              onClick={() => scroll(1)}
            >
              ›
            </button>
          </div>
        </div>
        <div
          className="rv8-row min-w-0 grid gap-[20px] overflow-x-auto items-stretch"
          tabIndex={0}
          aria-label="Patient reviews"
          ref={track}
        >
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="rv8 m-0 flex flex-col gap-[12px] p-[20px] rounded-[20px] min-h-[220px] max-[641px]:min-h-[230px] h-full box-border"
            >
              <div className="rv8-top flex justify-between items-center gap-[8px]">
                <span
                  className="stars text-[var(--gold8)] tracking-[2px] text-[14px]"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </span>
                <span className="rv8-sp text-[var(--p8d)] py-[5px] px-[9px] rounded-full whitespace-nowrap">
                  {review.speciality}
                </span>
              </div>
              <blockquote className="m-0 text-[#4a4566] text-[13.5px] leading-[1.6] flex-1 flex items-start">
                {review.quote}
              </blockquote>
              <figcaption className="flex items-center gap-[10px]">
                <i className="flex-none w-[36px] h-[36px] rounded-[50%] grid place-items-center text-[var(--p8d)]">
                  {review.name[0]}
                </i>
                <div>
                  <b className="block text-[var(--navy8)]">{review.name}</b>
                  <span className="rv8-src inline-flex items-center gap-[5px] text-[11.5px] text-[var(--body8)]">
                    <Image
                      unoptimized
                      className="block max-w-full"
                      src="/home-v9/23.webp"
                      alt=""
                      width="16"
                      height="16"
                    />
                    Google review
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
