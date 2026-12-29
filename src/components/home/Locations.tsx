"use client";
import Image from "next/image";
import { useState } from "react";

export default function Locations() {
  const [location, setLocation] = useState("lb");
  return (
    <section className="loc-sec relative m-0 block" id="locations">
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1">
        <div className="ms-head min-w-0 flex items-center justify-between max-[761px]:flex-col">
          <div>
            <h2 className="h2 font-normal text-[#6a3a96] tracking-[-.01em]">
              Our Hospital &amp; Clinics{" "}
              <em className="not-italic text-[#f5a12a] no-underline font-normal text-[.92em] tracking-[0]">
                Locations
              </em>
            </h2>
            <p className="lead text-[var(--copy)] max-w-[720px]">
              M&apos;Brace welcomes you at two locations in Hyderabad, LB Nagar
              and King Koti, each equipped for consultations, diagnostics and
              every stage of care for mothers, newborns and children.
            </p>
          </div>
          <a
            className="btn js-book no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap flex-none"
            href="#contact-us"
          >
            Book a Visit{" "}
            <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
              →
            </span>
          </a>
        </div>
        <div className="loc grid gap-[22px] items-stretch min-w-0 max-w-[none] my-0 mx-auto">
          <div className="loc-map relative h-auto max-[1101px]:h-[280px] overflow-hidden min-h-0">
            <div
              className={`lm absolute inset-0 z-1 ${location === "lb" ? "on" : ""}`}
              data-loc="lb"
            >
              <iframe
                className="w-full h-full block"
                title="Map of M’Brace L.B. Nagar"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Mbrace%20Kamineni%20Hospitals%20Inner%20Ring%20Rd%2C%20Suryodaya%20Colony%2C%20Central%20Bank%20Colony%2C%20Bahadurguda%2C%20Hyderabad%2C%20Telangana%20500068&amp;z=15&amp;output=embed"
              />
            </div>
            <div
              className={`lm absolute inset-0 z-1 ${location === "kk" ? "on" : ""}`}
              data-loc="kk"
            >
              <iframe
                className="w-full h-full block"
                title="Map of M’Brace King Koti"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://maps.google.com/maps?q=Kamineni%20Hospitals%20King%20Koti%20Hyderabad&amp;z=15&amp;output=embed"
              />
            </div>
            <Image
              unoptimized
              width={607}
              height={451}
              className="lm-fallback block max-w-full w-full h-full object-cover absolute inset-0 z-0"
              src="/home-v9/22.webp"
              alt="Map of Hyderabad showing Mbrace Hospital"
            />
            <div
              className="lm-chip on absolute z-2 left-[20px] max-[641px]:left-[10px] bottom-[20px] max-[641px]:bottom-[10px] items-center gap-[14px] rounded-[22px]"
              data-loc="lb"
            >
              <i className="flex-none w-[44px] h-[44px] rounded-[14px] grid place-items-center text-[#fff]">
                <svg
                  className="w-[22px] h-[22px]"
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
              </i>
              <div className="flex-1">
                <b className="block text-[var(--navy)] text-[14.25px]">
                  M’Brace L.B. Nagar
                </b>
                <span className="text-[11.88px] text-[var(--copy)]">
                  Hyderabad
                </span>
              </div>
              <a
                className="no-underline inline-flex items-center gap-[6px] py-[10px] px-[16px] max-[641px]:py-[8px] max-[641px]:px-[12px] rounded-full font-bold text-[12.35px]"
                href="https://www.google.com/maps/search/?api=1&amp;query=Mbrace%20Kamineni%20Hospitals%20Inner%20Ring%20Rd%2C%20Suryodaya%20Colony%2C%20Central%20Bank%20Colony%2C%20Bahadurguda%2C%20Hyderabad%2C%20Telangana%20500068"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className="w-[15px] h-[15px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m3 11 18-8-8 18-2-8z" />
                </svg>
                Directions
              </a>
            </div>
            <div
              className="lm-chip absolute z-2 left-[20px] max-[641px]:left-[10px] bottom-[20px] max-[641px]:bottom-[10px] items-center gap-[14px] rounded-[22px]"
              data-loc="kk"
            >
              <i className="flex-none w-[44px] h-[44px] rounded-[14px] grid place-items-center text-[#fff]">
                <svg
                  className="w-[22px] h-[22px]"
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
              </i>
              <div className="flex-1">
                <b className="block text-[var(--navy)] text-[14.25px]">
                  M’Brace King Koti
                </b>
                <span className="text-[11.88px] text-[var(--copy)]">
                  Hyderabad
                </span>
              </div>
              <a
                className="no-underline inline-flex items-center gap-[6px] py-[10px] px-[16px] max-[641px]:py-[8px] max-[641px]:px-[12px] rounded-full font-bold text-[12.35px]"
                href="https://www.google.com/maps/search/?api=1&amp;query=Kamineni%20Hospitals%20King%20Koti%20Hyderabad"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className="w-[15px] h-[15px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m3 11 18-8-8 18-2-8z" />
                </svg>
                Directions
              </a>
            </div>
          </div>
          <div className="loc-info overflow-hidden flex flex-col justify-center max-[901px]:min-w-0 max-[901px]:max-w-full gap-0">
            <div
              className={`seg grid rounded-full p-[6px] gap-0 relative grid-cols-[1fr_1fr] w-full max-w-[340px] ${location === "kk" ? "second" : ""}`}
              role="tablist"
            >
              <span className="seg-ind absolute top-[6px] bottom-[6px] left-[6px] w-[calc(50%_-_6px)] rounded-full" />
              <button
                className={`py-[12px] px-[10px] tracking-[.06em] cursor-pointer relative z-1 ${location === "lb" ? "on" : ""}`}
                type="button"
                role="tab"
                data-loc="lb"
                onClick={() => setLocation("lb")}
                aria-selected={location === "lb"}
              >
                L.B.NAGAR
              </button>
              <button
                className={`py-[12px] px-[10px] tracking-[.06em] cursor-pointer relative z-1 ${location === "kk" ? "on" : ""}`}
                type="button"
                role="tab"
                data-loc="kk"
                onClick={() => setLocation("kk")}
                aria-selected={location === "kk"}
              >
                KING KOTI
              </button>
            </div>
            <div
              className={`lp max-[901px]:min-w-0 max-[901px]:max-w-full ${location === "lb" ? "on" : ""}`}
              data-loc="lb"
            >
              <h3 className="text-[16px] leading-[1.4] text-[var(--navy)]">
                Best Children&apos;s Hospital &amp; Maternity Hospital – Mbrace
                Hospital, Hyderabad
              </h3>
              <ul className="lrow list-none p-0 grid gap-[8px] max-[901px]:min-w-0 max-[901px]:max-w-full">
                <li className="flex gap-[12px] items-center py-[10px] px-[14px] rounded-[14px] max-[901px]:min-w-0 max-[901px]:max-w-full">
                  <i className="flex-none w-[32px] h-[32px] rounded-[12px] grid place-items-center text-[var(--purple)]">
                    <svg
                      className="w-[19px] h-[19px]"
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
                  </i>
                  <div className="text-[13px] text-[var(--copy)] leading-[1.45] max-[901px]:min-w-0">
                    <small className="block text-[10px] tracking-[.12em] uppercase text-[#d9891a] font-bold mb-[2px]">
                      Address
                    </small>
                    Inner Ring Rd, Suryodaya Colony, Central Bank Colony,
                    Bahadurguda, Hyderabad, Telangana 500068.
                  </div>
                </li>
                <li className="flex gap-[12px] items-center py-[10px] px-[14px] rounded-[14px] max-[901px]:min-w-0 max-[901px]:max-w-full">
                  <i className="flex-none w-[32px] h-[32px] rounded-[12px] grid place-items-center text-[var(--purple)]">
                    <svg
                      className="w-[19px] h-[19px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                  </i>
                  <div className="text-[13px] text-[var(--copy)] leading-[1.45] max-[901px]:min-w-0">
                    <small className="block text-[10px] tracking-[.12em] uppercase text-[#d9891a] font-bold mb-[2px]">
                      Contact No
                    </small>
                    <a
                      className="no-underline font-semibold"
                      href="tel:+919390634074"
                    >
                      +91 93906 34074
                    </a>
                  </div>
                </li>
                <li className="flex gap-[12px] items-center py-[10px] px-[14px] rounded-[14px] max-[901px]:min-w-0 max-[901px]:max-w-full">
                  <i className="flex-none w-[32px] h-[32px] rounded-[12px] grid place-items-center text-[var(--purple)]">
                    <svg
                      className="w-[19px] h-[19px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </i>
                  <div className="text-[13px] text-[var(--copy)] leading-[1.45] max-[901px]:min-w-0">
                    <small className="block text-[10px] tracking-[.12em] uppercase text-[#d9891a] font-bold mb-[2px]">
                      Email
                    </small>
                    <a
                      className="no-underline font-semibold"
                      href="mailto:mbrace@kaminenihospitals.com"
                    >
                      mbrace@kaminenihospitals.com
                    </a>
                  </div>
                </li>
              </ul>
              <div className="ctas flex max-[641px]:grid gap-[10px] flex-wrap mt-0 max-[641px]:grid-cols-[1fr_1fr]">
                <a
                  className="btn js-book no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[44px] max-[641px]:w-full"
                  href="#contact-us"
                >
                  Book An Appointment
                </a>
                <a
                  className="btn ghost no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[44px] max-[641px]:w-full"
                  href="https://www.google.com/maps/search/?api=1&amp;query=Mbrace%20Kamineni%20Hospitals%20Inner%20Ring%20Rd%2C%20Suryodaya%20Colony%2C%20Central%20Bank%20Colony%2C%20Bahadurguda%2C%20Hyderabad%2C%20Telangana%20500068"
                  target="_blank"
                  rel="noreferrer"
                >
                  View On Map
                </a>
              </div>
            </div>
            <div
              className={`lp max-[901px]:min-w-0 max-[901px]:max-w-full ${location === "kk" ? "on" : ""}`}
              data-loc="kk"
            >
              <h3 className="text-[16px] leading-[1.4] text-[var(--navy)]">
                Pregnancy, Newborn &amp; Child Specialists In King Koti, Central
                Hyderabad
              </h3>
              <ul className="lrow list-none p-0 grid gap-[8px] max-[901px]:min-w-0 max-[901px]:max-w-full">
                <li className="flex gap-[12px] items-center py-[10px] px-[14px] rounded-[14px] max-[901px]:min-w-0 max-[901px]:max-w-full">
                  <i className="flex-none w-[32px] h-[32px] rounded-[12px] grid place-items-center text-[var(--purple)]">
                    <svg
                      className="w-[19px] h-[19px]"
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
                  </i>
                  <div className="text-[13px] text-[var(--copy)] leading-[1.45] max-[901px]:min-w-0">
                    <small className="block text-[10px] tracking-[.12em] uppercase text-[#d9891a] font-bold mb-[2px]">
                      Address
                    </small>
                    Boggulakunta, King Koti, Abids, Hyderabad 500001.
                  </div>
                </li>
                <li className="flex gap-[12px] items-center py-[10px] px-[14px] rounded-[14px] max-[901px]:min-w-0 max-[901px]:max-w-full">
                  <i className="flex-none w-[32px] h-[32px] rounded-[12px] grid place-items-center text-[var(--purple)]">
                    <svg
                      className="w-[19px] h-[19px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </svg>
                  </i>
                  <div className="text-[13px] text-[var(--copy)] leading-[1.45] max-[901px]:min-w-0">
                    <small className="block text-[10px] tracking-[.12em] uppercase text-[#d9891a] font-bold mb-[2px]">
                      Contact No
                    </small>
                    <a
                      className="no-underline font-semibold"
                      href="tel:+917815978159"
                    >
                      +91 78159 78159
                    </a>
                  </div>
                </li>
                <li className="flex gap-[12px] items-center py-[10px] px-[14px] rounded-[14px] max-[901px]:min-w-0 max-[901px]:max-w-full">
                  <i className="flex-none w-[32px] h-[32px] rounded-[12px] grid place-items-center text-[var(--purple)]">
                    <svg
                      className="w-[19px] h-[19px]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="m3 7 9 6 9-6" />
                    </svg>
                  </i>
                  <div className="text-[13px] text-[var(--copy)] leading-[1.45] max-[901px]:min-w-0">
                    <small className="block text-[10px] tracking-[.12em] uppercase text-[#d9891a] font-bold mb-[2px]">
                      Email
                    </small>
                    <a
                      className="no-underline font-semibold"
                      href="mailto:mbrace@kaminenihospitals.com"
                    >
                      mbrace@kaminenihospitals.com
                    </a>
                  </div>
                </li>
              </ul>
              <div className="ctas flex max-[641px]:grid gap-[10px] flex-wrap mt-0 max-[641px]:grid-cols-[1fr_1fr]">
                <a
                  className="btn js-book no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[44px] max-[641px]:w-full"
                  href="#contact-us"
                >
                  Book An Appointment
                </a>
                <a
                  className="btn ghost no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[44px] max-[641px]:w-full"
                  href="https://www.google.com/maps/search/?api=1&amp;query=Kamineni%20Hospitals%20King%20Koti%20Hyderabad"
                  target="_blank"
                  rel="noreferrer"
                >
                  View On Map
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
