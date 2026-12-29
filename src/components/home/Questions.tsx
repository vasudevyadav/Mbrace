"use client";
import { useState } from "react";
import questions from "./questions.json";
export default function Questions() {
  const [active, setActive] = useState("fc");
  const [expanded, setExpanded] = useState(0);
  return (
    <section className="fq8 relative m-0" id="faq">
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1 block gap-[56px] items-start">
        <div className="center-head text-center max-w-[720px] min-w-0">
          <h2 className="h2 font-normal text-[#6a3a96] tracking-[-.01em] max-w-[820px] ml-auto mr-auto">
            Your Queries,{" "}
            <em className="not-italic text-[#f5a12a] no-underline font-normal text-[.92em] tracking-[0]">
              Answered Simply!
            </em>
          </h2>
          <p className="lead text-[var(--copy)]">
            Choose a speciality to see the questions families ask us most.
          </p>
        </div>
        <div className="fq8-layout min-w-0 grid grid-cols-[minmax(0,1fr)_380px] max-[1101px]:grid-cols-[1fr] gap-[28px] items-start max-w-[1220px] max-[1101px]:max-w-[860px] my-0 mx-auto">
          <div className="fq8-main">
            <div
              className="fq8-tabs grid justify-center max-[641px]:justify-start flex-wrap max-[641px]:flex-nowrap gap-[6px] max-[761px]:gap-[5px] grid-cols-[repeat(4,minmax(0,1fr))] max-[761px]:grid-cols-[1fr_1fr] max-w-[none] rounded-[20px]"
              role="tablist"
              aria-label="FAQ specialities"
            >
              <button
                className={`fq8-t t-fc cursor-pointer py-[10px] px-[10px] max-[641px]:flex-none text-left flex items-center gap-[8px] min-w-0 ${active === "fc" ? "on" : ""}`}
                type="button"
                role="tab"
                data-fq="fc"
                aria-selected={active === "fc"}
                onClick={() => {
                  setActive("fc");
                  setExpanded(0);
                }}
              >
                <span className="fq8-i flex-none w-[32px] h-[32px] rounded-[50%] grid place-items-center">
                  <svg
                    className="w-[19px] h-[19px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 21v-8" />
                    <path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6z" />
                    <path d="M12 15c0-3-2.5-5-6-5 0 3 2.5 5 6 5z" />
                  </svg>
                </span>
                <span className="fq8-l flex flex-col gap-[3px] min-w-0">
                  <b className="whitespace-normal overflow-hidden leading-[1.2]">
                    Fertility Care
                  </b>
                  <small>4 questions</small>
                </span>
              </button>
              <button
                className={`fq8-t t-pb cursor-pointer py-[10px] px-[10px] max-[641px]:flex-none text-left flex items-center gap-[8px] min-w-0 ${active === "pb" ? "on" : ""}`}
                type="button"
                role="tab"
                data-fq="pb"
                aria-selected={active === "pb"}
                onClick={() => {
                  setActive("pb");
                  setExpanded(0);
                }}
              >
                <span className="fq8-i flex-none w-[32px] h-[32px] rounded-[50%] grid place-items-center">
                  <svg
                    className="w-[19px] h-[19px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />
                    <path d="M12 10v4M10 12h4" />
                  </svg>
                </span>
                <span className="fq8-l flex flex-col gap-[3px] min-w-0">
                  <b className="whitespace-normal overflow-hidden leading-[1.2]">
                    Pregnancy &amp; Birth
                  </b>
                  <small>4 questions</small>
                </span>
              </button>
              <button
                className={`fq8-t t-wc cursor-pointer py-[10px] px-[10px] max-[641px]:flex-none text-left flex items-center gap-[8px] min-w-0 ${active === "wc" ? "on" : ""}`}
                type="button"
                role="tab"
                data-fq="wc"
                aria-selected={active === "wc"}
                onClick={() => {
                  setActive("wc");
                  setExpanded(0);
                }}
              >
                <span className="fq8-i flex-none w-[32px] h-[32px] rounded-[50%] grid place-items-center">
                  <svg
                    className="w-[19px] h-[19px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="9" r="5" />
                    <path d="M12 14v7M9 18h6" />
                  </svg>
                </span>
                <span className="fq8-l flex flex-col gap-[3px] min-w-0">
                  <b className="whitespace-normal overflow-hidden leading-[1.2]">
                    Women&apos;s Care
                  </b>
                  <small>6 questions</small>
                </span>
              </button>
              <button
                className={`fq8-t t-cc cursor-pointer py-[10px] px-[10px] max-[641px]:flex-none text-left flex items-center gap-[8px] min-w-0 ${active === "cc" ? "on" : ""}`}
                type="button"
                role="tab"
                data-fq="cc"
                aria-selected={active === "cc"}
                onClick={() => {
                  setActive("cc");
                  setExpanded(0);
                }}
              >
                <span className="fq8-i flex-none w-[32px] h-[32px] rounded-[50%] grid place-items-center">
                  <svg
                    className="w-[19px] h-[19px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="8" />
                    <path d="M9 10h.01M15 10h.01M9.5 14.5a3.5 3.5 0 0 0 5 0" />
                    <path d="M12 4c0 1.5 1 2 2 2" />
                  </svg>
                </span>
                <span className="fq8-l flex flex-col gap-[3px] min-w-0">
                  <b className="whitespace-normal overflow-hidden leading-[1.2]">
                    Child Care
                  </b>
                  <small>4 questions</small>
                </span>
              </button>
            </div>
            <div className="fq8-box max-w-[none] my-0 mx-auto">
              <div className="fq8-g on flex-col gap-[10px]" role="tabpanel">
                {questions
                  .find((group) => group.id === active)
                  ?.items.map((item, index) => (
                    <div
                      className={`qa8 rounded-[16px] overflow-hidden ${expanded === index ? "open" : ""}`}
                      key={item.question}
                    >
                      <button
                        className="w-full flex justify-between items-center gap-[16px] py-[19px] px-[22px] max-[761px]:py-[16px] max-[761px]:px-[16px] text-left cursor-pointer"
                        type="button"
                        aria-expanded={expanded === index}
                        onClick={() =>
                          setExpanded(expanded === index ? -1 : index)
                        }
                      >
                        {item.question}
                        <span
                          className="flex-none w-[28px] h-[28px] rounded-[50%] grid place-items-center text-[var(--p8d)] text-[18px]"
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </button>
                      <div className="ans8 text-[var(--body8)] text-[14.5px] max-[761px]:text-[14px] leading-[1.75]">
                        <p className="m-0">{item.answer}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
          <aside
            className="fq8-form text-[#fff] overflow-hidden"
            id="contact-us"
            aria-labelledby="fqf-t"
          >
            <span className="fqf-badge relative inline-block py-[6px] px-[11px] rounded-full text-[#1f2b70]">
              Quick call-back
            </span>
            <h3 className="relative text-[#fff]" id="fqf-t">
              Book an Appointment
            </h3>
            <p className="fqf-sub relative text-[13.5px] leading-[1.55]">
              Share your details and our care team will call you to confirm a
              time.
            </p>
            <form className="fqf relative grid gap-[11px]">
              <label className="grid gap-[5px] min-w-0">
                <span>Full Name</span>
                <input
                  className="w-full box-border h-[44px] py-0 px-[14px] text-[#1f2b70] min-w-0"
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                />
              </label>
              <label className="grid gap-[5px] min-w-0">
                <span>Phone Number</span>
                <input
                  className="w-full box-border h-[44px] py-0 px-[14px] text-[#1f2b70] min-w-0"
                  type="tel"
                  name="phone"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  inputMode="tel"
                  required
                />
              </label>
              <div className="fqf-2 grid grid-cols-[1fr_1fr] gap-[10px]">
                <label className="grid gap-[5px] min-w-0">
                  <span>Speciality</span>
                  <select
                    className="w-full box-border h-[44px] py-0 px-[14px] text-[#1f2b70] min-w-0"
                    name="service"
                    required
                  >
                    <option value="">Select</option>
                    <option>Fertility Care</option>
                    <option>Pregnancy &amp; Birth</option>
                    <option>Women&apos;s Care</option>
                    <option>Child Care</option>
                  </select>
                </label>
                <label className="grid gap-[5px] min-w-0">
                  <span>Location</span>
                  <select
                    className="w-full box-border h-[44px] py-0 px-[14px] text-[#1f2b70] min-w-0"
                    name="location"
                    required
                  >
                    <option value="">Select</option>
                    <option>LB Nagar</option>
                    <option>King Koti</option>
                  </select>
                </label>
              </div>
              <label className="grid gap-[5px] min-w-0">
                <span>Preferred Date</span>
                <input
                  className="w-full box-border h-[44px] py-0 px-[14px] text-[#1f2b70] min-w-0"
                  type="date"
                  required
                  name="preferredDate"
                />
              </label>
              <button
                className="btn fqf-go inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap mt-[4px] w-full h-[48px]"
                type="submit"
              >
                Request Appointment{" "}
                <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
                  →
                </span>
              </button>
              <p
                className="fqf-ok py-[10px] px-[12px] rounded-[10px] text-[13px]"
                hidden
                role="status"
              >
                Thank you! Our care team will call you shortly.
              </p>
            </form>
            <a
              className="fqf-call no-underline relative flex items-center justify-center gap-[8px] mt-[14px] pt-[14px] text-[13.5px]"
              href="tel:+919390634074"
            >
              <svg
                className="w-[16px] h-[16px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
              </svg>{" "}
              Or call us: <b className="font-semibold">+91 93906 34074</b>
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}
