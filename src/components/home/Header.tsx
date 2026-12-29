"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import items from "./search.json";
import { useScrolled } from "./useScrolled";
export default function Header() {
  const [menu, setMenu] = useState(false);
  const [query, setQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const scrolled = useScrolled(40);
  const term = query.trim().toLowerCase();
  const matches = term
    ? items.filter((item) =>
        (item.label + " " + item.group).toLowerCase().includes(term),
      )
    : items.slice(0, 8);
  useEffect(() => {
    if (searching) panel.current?.querySelector("input")?.focus();
    function close() {
      setSearching(false);
      setMenu(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    function outside(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        !event.target.closest("header.site")
      )
        close();
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("click", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("click", outside);
    };
  }, [searching]);

  return (
    <header
      className={`site v3 fixed top-0 z-90 pointer-events-none left-0 right-0 ${scrolled ? "scrolled" : ""}`}
      id="home"
    >
      <div className="topstrip overflow-hidden max-[761px]:block pointer-events-auto">
        <div className="wrap ts-row w-[min(1440px,calc(100%_-_32px))] max-[641px]:w-[calc(100%_-_20px)] relative z-1 flex items-center justify-between gap-[20px] max-[761px]:gap-[8px] h-[56px] max-[761px]:h-[48px] box-border">
          <a
            className="ts-rep no-underline min-w-0 inline-flex items-center gap-[10px] max-[761px]:gap-[6px] h-[40px] max-[761px]:h-[34px] rounded-[12px] max-[761px]:rounded-[10px]"
            href="#download-app"
          >
            <span className="ts-ic text-[#fff] grid place-items-center w-[30px] max-[761px]:w-[26px] h-[30px] max-[761px]:h-[26px] rounded-[9px] max-[761px]:rounded-[8px]">
              <svg
                className="w-[18px] max-[761px]:w-[15px] h-[18px] max-[761px]:h-[15px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
                <path d="M11 18.5h2" />
              </svg>
            </span>
            <span>
              <i className="ts-lg not-italic max-[761px]:hidden">
                Access Your{" "}
              </i>
              Reports
            </span>
          </a>
          <div className="ts-right min-w-0 flex items-center gap-[22px] max-[1101px]:gap-[14px] max-[761px]:gap-[8px]">
            <button
              className="ts-search flex items-center justify-between max-[761px]:justify-center gap-[12px] w-[260px] max-[1101px]:w-[200px] max-[761px]:w-[34px] h-[40px] max-[761px]:h-[34px] py-0 px-[14px] max-[761px]:p-0 text-[#8a86a0]"
              type="button"
              aria-label="Search treatments"
              aria-expanded={searching}
              onClick={() => {
                setSearching(!searching);
                setMenu(false);
              }}
            >
              <span className="max-[761px]:hidden">Search Treatments…</span>
              <svg
                className="w-[18px] max-[761px]:w-[16px] h-[18px] max-[761px]:h-[16px] text-[#6f5498]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <div
              className="ts-seals flex max-[381px]:hidden items-center gap-[10px] max-[761px]:gap-[5px]"
              aria-label="Accreditations"
            >
              <Image
                unoptimized
                width={156}
                height={160}
                loading="eager"
                className="ts-logo block max-w-full h-[40px] max-[761px]:h-[30px] w-auto object-contain"
                src="/home-v9/3.webp"
                alt="NABH accredited"
                title="NABH Accredited"
              />
              <Image
                unoptimized
                width={139}
                height={160}
                loading="eager"
                className="ts-logo block max-w-full h-[40px] max-[761px]:h-[30px] w-auto object-contain"
                src="/home-v9/4.webp"
                alt="NABL accredited"
                title="NABL Accredited"
              />
            </div>
            <a
              className="ts-emg no-underline inline-flex items-center gap-[10px] max-[761px]:gap-[6px] h-[40px] max-[761px]:h-[34px] rounded-[12px] max-[761px]:rounded-[10px]"
              href="tel:+919390634074"
            >
              <span className="ts-ic grid place-items-center w-[30px] max-[761px]:w-[26px] h-[30px] max-[761px]:h-[26px] rounded-[9px] max-[761px]:rounded-[8px] text-[#fff]">
                <svg
                  className="w-[18px] max-[761px]:w-[15px] h-[18px] max-[761px]:h-[15px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M2.5 16.5V8a1.5 1.5 0 0 1 1.5-1.5h10v10" />
                  <path d="M14 9.5h3.6l3.9 4V16.5h-2" />
                  <path d="M14 16.5h-5.5" />
                  <circle cx="6.5" cy="17" r="2" />
                  <circle cx="17.5" cy="17" r="2" />
                  <path d="M8.2 9v4M6.2 11h4" />
                </svg>
              </span>
              <span>
                24/7 Emergency
                <i className="ts-lg not-italic max-[761px]:hidden"> Call</i>
              </span>
            </a>
          </div>
        </div>
      </div>
      <div className="wrap w-[min(1440px,calc(100%_-_32px))] max-[641px]:w-[calc(100%_-_20px)] relative z-1">
        <div className="nav-pill pointer-events-auto flex items-center gap-[10px] max-[641px]:gap-[8px] min-w-0 relative">
          <Link
            className="logos no-underline flex items-center gap-[10px] max-[641px]:gap-[8px] flex-none"
            href="/"
            aria-label="M’Brace by Kamineni Hospitals home"
          >
            <Image
              unoptimized
              width={118}
              height={48}
              loading="eager"
              className="block max-w-full w-[112px] max-[641px]:w-[88px]"
              src="/home-v9/5.webp"
              alt="Kamineni Hospitals"
            />
            <i className="w-[1px] h-[36px] max-[641px]:h-[28px]" />
            <Image
              unoptimized
              width={132}
              height={62}
              loading="eager"
              className="block max-w-full w-[118px] max-[641px]:w-[96px]"
              src="/home-v9/6.webp"
              alt="M’Brace"
            />
          </Link>
          <nav
            className="main flex max-[1341px]:hidden items-center gap-0 my-0 mx-auto font-bold text-[12.82px] text-[#4a4566] whitespace-nowrap min-w-0 tracking-[.005em]"
            aria-label="Main navigation"
          >
            <Link
              className="on no-underline items-center gap-[5px] py-[10px] px-[11px] font-normal"
              href="/about-us"
            >
              About Us
            </Link>
            <div className="dd t-mint relative">
              <Link
                className="no-underline items-center gap-[5px] py-[10px] px-[11px] font-normal"
                href="/fertility-care"
              >
                Fertility Care
              </Link>
              <div className="mega grid grid-cols-[230px_460px] gap-[14px] p-[14px]">
                <Link
                  className="mega-head no-underline flex flex-col justify-start gap-[10px] p-[22px] whitespace-normal overflow-hidden"
                  href="/fertility-care"
                >
                  <span className="w-[54px] h-[54px] rounded-[18px] grid place-items-center text-[#fff] text-[18.4px] mb-[8px]">
                    <svg
                      className="w-[28px] h-[28px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 20c-4.5 0-8-2.5-9-6 3 .2 6 1.6 9 6zM12 20c4.5 0 8-2.5 9-6-3 .2-6 1.6-9 6z" />
                      <path d="M12 20c-2.5-2.3-3.5-5-3.5-7.5S10 7 12 4.5c2 2.5 3.5 5.5 3.5 8S14.5 17.7 12 20z" />
                    </svg>
                  </span>
                  <b className="text-[16.56px] leading-[1.3] font-medium">
                    Fertility Care
                  </b>
                  <em className="not-italic text-[11.88px] text-[var(--copy)] font-semibold">
                    8 specialised services
                  </em>
                  <small className="text-[var(--c)] font-bold text-[11.88px] mt-auto pt-[22px] inline-flex items-center gap-[8px]">
                    View Overview{" "}
                    <i className="not-italic w-[26px] h-[26px] rounded-[50%] grid place-items-center">
                      →
                    </i>
                  </small>
                </Link>
                <ul className="list-none grid grid-cols-2">
                  {items
                    .filter((item) => item.group === "Fertility Care")
                    .map((item) => (
                      <li key={item.label}>
                        <Link
                          className="no-underline flex items-center gap-[10px] py-[11px] px-[12px] rounded-[14px] font-normal text-[12.82px] whitespace-normal"
                          href={item.href}
                        >
                          <i className="h-[8px] rounded-[50%]" />
                          {item.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <div className="dd t-lav relative">
              <Link
                className="no-underline items-center gap-[5px] py-[10px] px-[11px] font-normal"
                href="/pregnancy-birth-support"
              >
                Pregnancy &amp; Birth Support
              </Link>
              <div className="mega grid grid-cols-[230px_460px] gap-[14px] p-[14px]">
                <Link
                  className="mega-head no-underline flex flex-col justify-start gap-[10px] p-[22px] whitespace-normal overflow-hidden"
                  href="/pregnancy-birth-support"
                >
                  <span className="w-[54px] h-[54px] rounded-[18px] grid place-items-center text-[#fff] text-[18.4px] mb-[8px]">
                    <svg
                      className="w-[28px] h-[28px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="11" cy="3.8" r="2" />
                      <path d="M10 22v-5.5L8.7 12c-.5-1.8.7-4 2.8-4 1.7 0 2.7 1.1 3 2.4" />
                      <path d="M14.5 10.4c2.6.5 4.3 2.2 4.3 4.2s-1.8 3.3-3.9 3.3H13V22" />
                    </svg>
                  </span>
                  <b className="text-[16.56px] leading-[1.3] font-medium">
                    Pregnancy &amp; Birth Support
                  </b>
                  <em className="not-italic text-[11.88px] text-[var(--copy)] font-semibold">
                    8 specialised services
                  </em>
                  <small className="text-[var(--c)] font-bold text-[11.88px] mt-auto pt-[22px] inline-flex items-center gap-[8px]">
                    View Overview{" "}
                    <i className="not-italic w-[26px] h-[26px] rounded-[50%] grid place-items-center">
                      →
                    </i>
                  </small>
                </Link>
                <ul className="list-none grid grid-cols-2">
                  {items
                    .filter(
                      (item) => item.group === "Pregnancy & Birth Support",
                    )
                    .map((item) => (
                      <li key={item.label}>
                        <Link
                          className="no-underline flex items-center gap-[10px] py-[11px] px-[12px] rounded-[14px] font-normal text-[12.82px] whitespace-normal"
                          href={item.href}
                        >
                          <i className="h-[8px] rounded-[50%]" />
                          {item.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <div className="dd t-rose relative">
              <Link
                className="no-underline items-center gap-[5px] py-[10px] px-[11px] font-normal"
                href="/womens-care"
              >
                Women&apos;s Care
              </Link>
              <div className="mega grid grid-cols-[230px_460px] gap-[14px] p-[14px]">
                <Link
                  className="mega-head no-underline flex flex-col justify-start gap-[10px] p-[22px] whitespace-normal overflow-hidden"
                  href="/womens-care"
                >
                  <span className="w-[54px] h-[54px] rounded-[18px] grid place-items-center text-[#fff] text-[18.4px] mb-[8px]">
                    <svg
                      className="w-[28px] h-[28px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="9" r="6" />
                      <path d="M12 15v7M8.5 19h7" />
                      <path
                        d="M12 11.6s-2.4-1.4-2.4-3a1.3 1.3 0 0 1 2.4-.7 1.3 1.3 0 0 1 2.4.7c0 1.6-2.4 3-2.4 3z"
                        fill="currentColor"
                        strokeWidth="1"
                      />
                    </svg>
                  </span>
                  <b className="text-[16.56px] leading-[1.3] font-medium">
                    Women&apos;s Care
                  </b>
                  <em className="not-italic text-[11.88px] text-[var(--copy)] font-semibold">
                    8 specialised services
                  </em>
                  <small className="text-[var(--c)] font-bold text-[11.88px] mt-auto pt-[22px] inline-flex items-center gap-[8px]">
                    View Overview{" "}
                    <i className="not-italic w-[26px] h-[26px] rounded-[50%] grid place-items-center">
                      →
                    </i>
                  </small>
                </Link>
                <ul className="list-none grid grid-cols-2">
                  {items
                    .filter((item) => item.group === "Women's Care")
                    .map((item) => (
                      <li key={item.label}>
                        <Link
                          className="no-underline flex items-center gap-[10px] py-[11px] px-[12px] rounded-[14px] font-normal text-[12.82px] whitespace-normal"
                          href={item.href}
                        >
                          <i className="h-[8px] rounded-[50%]" />
                          {item.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <div className="dd t-gold relative">
              <Link
                className="no-underline items-center gap-[5px] py-[10px] px-[11px] font-normal"
                href="/child-care"
              >
                Child Care
              </Link>
              <div className="mega grid grid-cols-[230px_460px] gap-[14px] p-[14px]">
                <Link
                  className="mega-head no-underline flex flex-col justify-start gap-[10px] p-[22px] whitespace-normal overflow-hidden"
                  href="/child-care"
                >
                  <span className="w-[54px] h-[54px] rounded-[18px] grid place-items-center text-[#fff] text-[18.4px] mb-[8px]">
                    <svg
                      className="w-[28px] h-[28px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="10" r="6.5" />
                      <path d="M9.6 9.3h.01M14.4 9.3h.01" />
                      <path d="M10 12.6c1.2.9 2.8.9 4 0" />
                      <path d="M12 3.5c-1 0-1.6.8-1.2 1.6.3.6 1.2.6 1.4 0" />
                      <path d="M8 18.5 7 21M16 18.5l1 2.5" />
                    </svg>
                  </span>
                  <b className="text-[16.56px] leading-[1.3] font-medium">
                    Child Care
                  </b>
                  <em className="not-italic text-[11.88px] text-[var(--copy)] font-semibold">
                    6 specialised services
                  </em>
                  <small className="text-[var(--c)] font-bold text-[11.88px] mt-auto pt-[22px] inline-flex items-center gap-[8px]">
                    View Overview{" "}
                    <i className="not-italic w-[26px] h-[26px] rounded-[50%] grid place-items-center">
                      →
                    </i>
                  </small>
                </Link>
                <ul className="list-none grid grid-cols-2">
                  {items
                    .filter((item) => item.group === "Child Care")
                    .map((item) => (
                      <li key={item.label}>
                        <Link
                          className="no-underline flex items-center gap-[10px] py-[11px] px-[12px] rounded-[14px] font-normal text-[12.82px] whitespace-normal"
                          href={item.href}
                        >
                          <i className="h-[8px] rounded-[50%]" />
                          {item.label}
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            </div>
            <div className="dd relative">
              <a
                className="no-underline items-center gap-[5px] py-[10px] px-[11px] font-normal"
                href="#locations"
              >
                Locations
              </a>
              <div className="mega small grid grid-cols-[220px] gap-[14px] p-[14px]">
                <ul className="list-none grid grid-cols-[1fr]">
                  <li>
                    <a
                      className="no-underline flex items-center gap-[10px] py-[11px] px-[12px] rounded-[14px] font-normal text-[12.82px] whitespace-normal"
                      href="#locations"
                    >
                      <i className="h-[8px] rounded-[50%]" />
                      LB Nagar
                    </a>
                  </li>
                  <li>
                    <a
                      className="no-underline flex items-center gap-[10px] py-[11px] px-[12px] rounded-[14px] font-normal text-[12.82px] whitespace-normal"
                      href="#locations"
                    >
                      <i className="h-[8px] rounded-[50%]" />
                      King Koti
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
          <div className="nav-act flex items-center gap-[8px] flex-none max-[1341px]:ml-auto">
            <button
              className="nav-search w-[46px] max-[641px]:w-[42px] h-[46px] max-[641px]:h-[42px] cursor-pointer place-items-center"
              type="button"
              aria-label="Search services"
              aria-controls="site-search"
              aria-expanded={searching}
              onClick={() => {
                setSearching(!searching);
                setMenu(false);
              }}
            >
              <svg
                className="w-[19px] h-[19px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <a
              className="btn nav-book js-book no-underline inline-flex max-[641px]:hidden items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap"
              href="#contact-us"
            >
              Book Appointment{" "}
              <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
                →
              </span>
            </a>
          </div>
          <button
            className="menu-btn hidden max-[1341px]:flex ml-auto max-[1341px]:ml-0 w-[50px] max-[641px]:w-[44px] h-[50px] max-[641px]:h-[44px] cursor-pointer flex-col items-center justify-center gap-[4px]"
            type="button"
            aria-label="Explore our care"
            onClick={() => {
              setMenu(!menu);
              setSearching(false);
            }}
            aria-expanded={menu}
          >
            <span className="w-[18px] h-[2px] rounded-[2px]" />
            <span className="w-[12px] h-[2px] rounded-[2px] ml-[6px]" />
            <span className="w-[18px] h-[2px] rounded-[2px]" />
          </button>
        </div>
        <div
          className={`search-pop min-w-0 pointer-events-auto absolute right-[16px] max-[641px]:right-0 top-[calc(100%_+_4px)] w-[min(560px,calc(100%_-_32px))] max-[641px]:w-full p-[14px] z-5 ${searching ? (matches.length ? "open" : "open empty") : ""}`}
          id="site-search"
          role="dialog"
          aria-label="Search services"
          ref={panel}
        >
          <div className="sp-box flex items-center gap-[10px] rounded-full">
            <i className="w-[18px] h-[18px] text-[var(--purple)] grid">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </i>
            <input
              className="flex-1 text-[var(--navy)] py-[10px] px-0 min-w-0"
              type="search"
              placeholder="Search a treatment or service, e.g. NICU, IVF, 4D scan"
              aria-label="Search services"
              onChange={(event) => setQuery(event.target.value)}
            />
            <button
              className="sp-x w-[36px] h-[36px] text-[var(--purple)] cursor-pointer"
              type="button"
              aria-label="Close search"
              onClick={() => setSearching(false)}
            >
              ×
            </button>
          </div>
          <div className="sp-res grid grid-cols-[1fr] mt-[10px] max-h-[320px] overflow-auto">
            {matches.map((item) => (
              <a
                className="no-underline items-center gap-[10px] py-[10px] px-[12px] rounded-[14px] text-[12.82px] font-semibold"
                key={item.label + item.group}
                href={item.href}
                onClick={() => setSearching(false)}
              >
                <i className="h-[8px] rounded-[50%]" />
                <span className="flex-1">{item.label}</span>
                <small className="text-[10.5px] text-[var(--purple)] font-medium whitespace-nowrap max-[641px]:hidden ml-auto py-[3px] px-[10px] rounded-full">
                  {item.group}
                </small>
              </a>
            ))}
          </div>
          <p className="sp-none text-[12.82px] text-[var(--copy)]">
            No match. Call us on{" "}
            <Link className="no-underline font-bold" href="tel:+919390634074">
              +91 93906 34074
            </Link>
            .
          </p>
        </div>
      </div>
      {menu && (
        <nav
          className="pointer-events-auto absolute inset-x-3 top-full z-50 grid rounded-2xl bg-white p-5 text-sm font-semibold shadow-xl"
          aria-label="Mobile navigation"
        >
          {[
            ["About Us", "/about-us"],
            ["Fertility Care", "/fertility-care"],
            ["Pregnancy & Birth", "/pregnancy-birth-support"],
            ["Women’s Care", "/womens-care"],
            ["Child Care", "/child-care"],
            ["Doctors", "/doctors"],
            ["Locations", "#locations"],
          ].map(([label, href]) => (
            <a
              key={href}
              className="px-3 py-2 hover:text-care-purple"
              href={href}
              onClick={() => setMenu(false)}
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
