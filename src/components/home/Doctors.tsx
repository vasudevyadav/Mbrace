"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import doctors from "./doctors.json";
export default function Doctors() {
  const track = useRef<HTMLDivElement>(null);
  function scroll(direction: number) {
    const row = track.current;
    const card = row?.querySelector(".dc8");
    if (row && card)
      row.scrollBy({
        left: direction * (card.getBoundingClientRect().width + 18) * 2,
        behavior: "smooth",
      });
  }
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const filtered = doctors.filter(
    (d) =>
      d.keywords.includes(query.trim().toLowerCase()) &&
      (!category || d.categories.includes(category)) &&
      d.location.includes(location),
  );

  return (
    <section className="dc8-sec relative m-0" id="doctors">
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1">
        <div className="center-head text-center max-w-[720px] min-w-0">
          <h2 className="h2 font-normal text-[#6a3a96] tracking-[-.01em] max-w-[820px] ml-auto mr-auto">
            Find The{" "}
            <em className="not-italic text-[#f5a12a] no-underline font-normal text-[.92em] tracking-[0]">
              Right Doctor
            </em>
          </h2>
          <p className="lead text-[var(--copy)] max-w-[780px]">
            Search our obstetricians, gynaecologists, fertility specialists,
            paediatricians and neonatologists.
          </p>
        </div>
        <div
          className="dc8-bar min-w-0 grid grid-cols-[minmax(0,420px)_210px_210px_1fr] max-[1101px]:grid-cols-[minmax(0,1fr)_170px_170px_auto] max-[861px]:grid-cols-[1fr_1fr] gap-[12px] max-w-[none] items-center"
          role="search"
        >
          <label className="dc8-s flex items-center gap-[10px] h-[50px] py-0 px-[16px] rounded-[14px]">
            <svg
              className="w-[18px] h-[18px] flex-none text-[var(--p8)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              className="flex-1 min-w-0 text-[var(--navy8)] h-full"
              type="search"
              placeholder="Search doctors or speciality"
              aria-label="Search doctors"
              onChange={(event) => {
                setQuery(event.target.value);
                track.current?.scrollTo(0, 0);
              }}
            />
          </label>
          <label className="dc8-f flex items-center gap-[10px] h-[50px] py-0 px-[16px] rounded-[14px]">
            <span className="sr absolute w-[1px] h-[1px] overflow-hidden">
              Speciality
            </span>
            <select
              className="flex-1 min-w-0 text-[var(--navy8)] h-full cursor-pointer"
              aria-label="Filter by speciality"
              onChange={(event) => {
                setCategory(event.target.value);
                track.current?.scrollTo(0, 0);
              }}
            >
              <option value="">All Specialities</option>
              <option value="fc">Fertility Care</option>
              <option value="pb">Pregnancy &amp; Birth</option>
              <option value="wc">Women&apos;s Care</option>
              <option value="cc">Child Care</option>
            </select>
          </label>
          <label className="dc8-f flex items-center gap-[10px] h-[50px] py-0 px-[16px] rounded-[14px]">
            <span className="sr absolute w-[1px] h-[1px] overflow-hidden">
              Hospital location
            </span>
            <select
              className="flex-1 min-w-0 text-[var(--navy8)] h-full cursor-pointer"
              aria-label="Filter by hospital location"
              onChange={(event) => {
                setLocation(event.target.value);
                track.current?.scrollTo(0, 0);
              }}
            >
              <option value="">All Locations</option>
              <option value="lb">LB Nagar</option>
              <option value="kk">King Koti</option>
            </select>
          </label>
          <Link
            className="btn dc8-page no-underline inline-flex items-center justify-center gap-[8px] cursor-pointer whitespace-nowrap h-[50px]"
            href="/doctors"
          >
            View All Doctors{" "}
            <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
              →
            </span>
          </Link>
        </div>
        <div className="dc8-rowwrap min-w-0 relative pb-[54px] max-[641px]:pb-0">
          <button
            className="dc8-arr prev absolute top-[auto] z-2 w-[42px] h-[42px] mt-0 leading-[1] cursor-pointer left-[calc(50%_-_50px)] max-[641px]:hidden bottom-0"
            type="button"
            aria-label="Previous doctors"
            onClick={() => scroll(-1)}
          >
            ‹
          </button>
          <div
            className="dc8-grid grid grid-cols-[none] gap-[18px] overflow-x-auto items-stretch"
            tabIndex={0}
            aria-label="Doctors"
            ref={track}
          >
            {filtered.map((doctor) => (
              <article
                className="dc8 flex-col items-start text-left rounded-[18px] grid-cols-[64px_minmax(0,1fr)] grid-rows-[auto_auto_auto_1fr] gap-x-[14px]"
                key={doctor.name}
              >
                <div
                  className={`dc8-pic w-[64px] h-[64px] rounded-[50%] overflow-hidden flex-none ${!doctor.photo ? "no-pic" : ""}`}
                >
                  {doctor.photo ? (
                    <Image
                      unoptimized
                      width={64}
                      height={64}
                      className="block max-w-full w-full h-full object-cover"
                      src={doctor.photo}
                      alt={doctor.name}
                      loading={"lazy"}
                    />
                  ) : (
                    <span
                      className="dc8-ini grid place-items-center w-full h-full text-[var(--p8d)]"
                      aria-hidden="true"
                    >
                      {doctor.initials}
                    </span>
                  )}
                </div>
                <h3 className="leading-[1.3] whitespace-nowrap overflow-hidden">
                  <Link className="no-underline" href="/doctors">
                    {doctor.name}
                  </Link>
                </h3>
                {doctor.qualification && (
                  <p className="dc8-q m-0 text-[11.5px] leading-[1.5] text-[var(--body8)] whitespace-nowrap overflow-hidden">
                    {doctor.qualification}
                  </p>
                )}
                <p className="dc8-sp text-[var(--p8d)] py-[8px] px-[10px] rounded-[10px] leading-[1.35]">
                  {doctor.speciality}
                </p>
                <ul className="dc8-ex list-none p-0 flex flex-nowrap justify-start gap-[6px] overflow-hidden">
                  {doctor.expertise.map((item) => (
                    <li
                      className="py-[4px] px-[9px] rounded-full text-[10.5px] text-[#6a5a3e] whitespace-nowrap flex-none"
                      key={item}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <ul className="dc8-meta list-none p-0 grid gap-[7px] text-[12px] text-[var(--body8)]">
                  <li className="flex items-center justify-start gap-[8px] leading-[1.3]">
                    <svg
                      className="w-[15px] h-[15px] text-[var(--p8d)] flex-none p-[5px] rounded-[50%]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
                      <circle cx="12" cy="9.5" r="2.5" />
                    </svg>
                    {doctor.details[0]}
                  </li>
                  <li className="flex items-center justify-start gap-[8px] leading-[1.3]">
                    <svg
                      className="w-[15px] h-[15px] text-[var(--p8d)] flex-none p-[5px] rounded-[50%]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c0 3-3 7-7 9" />
                      <path d="M13 21l4-9 4 9M14.5 18h5" />
                    </svg>
                    {doctor.details[1]}
                  </li>
                  <li className="flex items-center justify-start gap-[8px] leading-[1.3]">
                    <svg
                      className="w-[15px] h-[15px] text-[var(--p8d)] flex-none p-[5px] rounded-[50%]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                    {doctor.details[2]}
                  </li>
                </ul>
                <div className="dc8-acts mt-auto w-full grid gap-[8px] grid-cols-[1fr_1fr]">
                  <button
                    data-doctor={doctor.name}
                    className="btn sm js-book inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap w-full h-[38px] min-w-0"
                    type="button"
                  >
                    Book Consultation
                  </button>
                  <Link
                    className="btn sm ghost no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap w-full h-[38px] min-w-0"
                    href="/doctors"
                  >
                    View Profile
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <button
            className="dc8-arr next absolute top-[auto] z-2 w-[42px] h-[42px] mt-0 leading-[1] cursor-pointer right-[calc(50%_-_50px)] max-[641px]:hidden bottom-0"
            type="button"
            aria-label="Next doctors"
            onClick={() => scroll(1)}
          >
            ›
          </button>
        </div>
        <p
          className="dc8-none min-w-0 text-center text-[var(--body8)]"
          hidden={filtered.length > 0}
        >
          No doctors match your search. Try another speciality or location.
        </p>
        <div className="dc8-more min-w-0 justify-center gap-[12px] flex-wrap mt-[18px]">
          <button
            className="btn ghost dc8-all inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap"
            type="button"
            hidden
          >
            Show All Doctors{" "}
            <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
              →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
