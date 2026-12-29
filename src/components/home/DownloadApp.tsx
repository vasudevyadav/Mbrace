import Image from "next/image";

export default function DownloadApp() {
  return (
    <section className="app-dl relative" id="download-app">
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1">
        <div className="app-box min-w-0 grid grid-cols-[1.05fr_.95fr] max-[761px]:grid-cols-[1fr] gap-[40px] max-[1101px]:gap-[20px] items-center rounded-[28px] max-[761px]:rounded-[22px] overflow-hidden relative">
          <div className="app-copy pb-[56px] max-[761px]:pb-0">
            <h2 className="h2 font-normal text-[#6a3a96] tracking-[-.01em]">
              Download the{" "}
              <em className="not-italic text-[#f5a12a] no-underline font-normal text-[.92em] tracking-[0]">
                M’Brace App
              </em>
            </h2>
            <p className="lead text-[var(--copy)]">
              Care for you and your little one, anytime, anywhere.
            </p>
            <ul className="app-list list-none p-0 grid gap-[12px]">
              <li className="flex gap-[12px] items-start text-[#4a4566] text-[14.5px] leading-[1.5]">
                <i className="flex-none w-[22px] h-[22px] text-[#f5a12a]">
                  <svg
                    className="w-[22px] h-[22px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.7l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8z" />
                  </svg>
                </i>
                Book doctor appointments and video consultations
              </li>
              <li className="flex gap-[12px] items-start text-[#4a4566] text-[14.5px] leading-[1.5]">
                <i className="flex-none w-[22px] h-[22px] text-[#f5a12a]">
                  <svg
                    className="w-[22px] h-[22px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.7l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8z" />
                  </svg>
                </i>
                View lab reports, scans and discharge summaries
              </li>
              <li className="flex gap-[12px] items-start text-[#4a4566] text-[14.5px] leading-[1.5]">
                <i className="flex-none w-[22px] h-[22px] text-[#f5a12a]">
                  <svg
                    className="w-[22px] h-[22px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.7l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8z" />
                  </svg>
                </i>
                Track your pregnancy week by week and your baby’s vaccines
              </li>
              <li className="flex gap-[12px] items-start text-[#4a4566] text-[14.5px] leading-[1.5]">
                <i className="flex-none w-[22px] h-[22px] text-[#f5a12a]">
                  <svg
                    className="w-[22px] h-[22px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6.1L12 16.7l-5.4 2.9 1.1-6.1-4.5-4.3 6.1-.8z" />
                  </svg>
                </i>
                Keep your whole family’s records safe in one place
              </li>
            </ul>
            <p className="app-note text-[#1f2b70] text-[14.5px] font-medium">
              Download the app now for faster, simpler, paperless care.
            </p>
            <div className="app-stores flex gap-[14px] max-[761px]:gap-[10px] mt-[20px] flex-wrap">
              <a
                className="store no-underline inline-flex items-center gap-[10px] h-[52px] max-[761px]:h-[46px] rounded-[12px]"
                href="#download-app"
                aria-label="Get it on Google Play"
              >
                <svg
                  className="w-[26px] h-[26px]"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    fill="#34a853"
                    d="M3.6 2.3 13.4 12l-9.8 9.7c-.4-.2-.6-.7-.6-1.2V3.5c0-.5.2-1 .6-1.2z"
                  />
                  <path
                    fill="#fbbc04"
                    d="m16.9 8.6-3.5 3.4 3.5 3.4 3.9-2.2c1.1-.6 1.1-1.8 0-2.4z"
                  />
                  <path
                    fill="#4285f4"
                    d="M3.6 21.7 13.4 12l3.5 3.4-11.4 6.5c-.7.4-1.4.3-1.9-.2z"
                  />
                  <path
                    fill="#ea4335"
                    d="M3.6 2.3c.5-.5 1.2-.6 1.9-.2l11.4 6.5-3.5 3.4z"
                  />
                </svg>
                <span className="flex flex-col">
                  <small className="text-[9.5px] font-normal tracking-[.04em] opacity-[.85]">
                    GET IT ON
                  </small>
                  Google Play
                </span>
              </a>
              <a
                className="store no-underline inline-flex items-center gap-[10px] h-[52px] max-[761px]:h-[46px] rounded-[12px]"
                href="#download-app"
                aria-label="Download on the App Store"
              >
                <svg
                  className="w-[26px] h-[26px]"
                  viewBox="0 0 24 24"
                  fill="#fff"
                  aria-hidden="true"
                >
                  <path d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-1.9-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9C6.1 7 4.6 8 3.7 9.5c-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9 0 0-2.8-1.1-2.9-4.3zM14 5.2c.7-.8 1.2-2 1-3.2-1 .1-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3.1 1.1.1 2.2-.6 2.9-1.4z" />
                </svg>
                <span className="flex flex-col">
                  <small className="text-[9.5px] font-normal tracking-[.04em] opacity-[.85]">
                    Download on the
                  </small>
                  App Store
                </span>
              </a>
            </div>
          </div>
          <div
            className="app-visual relative h-[440px] max-[761px]:h-[380px] max-[761px]:mt-0"
            aria-hidden="true"
          >
            <span className="app-chip c1 absolute z-3 inline-flex max-[761px]:hidden items-center gap-[8px] rounded-full text-[#1f2b70] whitespace-nowrap left-[2%] max-[761px]:left-0 top-[40px] max-[761px]:top-[20px]">
              <i className="w-[30px] h-[30px] rounded-[50%] grid place-items-center text-[#6f5498]">
                <svg
                  className="w-[17px] h-[17px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
                  <path d="M14 3v5h5M9 13h6M9 17h4" />
                </svg>
              </i>
              Health Records
            </span>
            <span className="app-chip c2 absolute z-3 inline-flex max-[761px]:hidden items-center gap-[8px] rounded-full text-[#1f2b70] whitespace-nowrap right-0 top-[110px] max-[761px]:top-[90px]">
              <i className="w-[30px] h-[30px] rounded-[50%] grid place-items-center text-[#6f5498]">
                <svg
                  className="w-[17px] h-[17px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
                  <path d="M3.5 10h17M8 3v4M16 3v4" />
                  <path d="m9 15 2 2 4-4" />
                </svg>
              </i>
              Easy Appointments
            </span>
            <span className="app-chip c3 absolute z-3 inline-flex max-[761px]:hidden items-center gap-[8px] rounded-full text-[#1f2b70] whitespace-nowrap left-[-2%] top-[210px] max-[761px]:top-[170px]">
              <i className="w-[30px] h-[30px] rounded-[50%] grid place-items-center text-[#6f5498]">
                <svg
                  className="w-[17px] h-[17px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="4" r="2" />
                  <path d="M10 22v-5.5L8.7 12c-.5-1.8.7-4 2.8-4 1.7 0 2.7 1.1 3 2.4" />
                  <path d="M14.5 10.4c2.6.5 4.3 2.2 4.3 4.2s-1.8 3.3-3.9 3.3H13V22" />
                </svg>
              </i>
              Pregnancy Tracker
            </span>
            <span className="app-chip c4 absolute z-3 inline-flex max-[761px]:hidden items-center gap-[8px] rounded-full text-[#1f2b70] whitespace-nowrap right-[4%] max-[761px]:right-0 top-[290px] max-[761px]:top-[240px]">
              <i className="w-[30px] h-[30px] rounded-[50%] grid place-items-center text-[#6f5498]">
                <svg
                  className="w-[17px] h-[17px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="8" cy="7" r="3" />
                  <circle cx="17" cy="9" r="2.3" />
                  <path d="M2.5 20c0-3.3 2.5-6 5.5-6s5.5 2.7 5.5 6M13.5 20c.3-2.6 1.7-4.5 3.5-4.5s3.2 1.9 3.5 4.5" />
                </svg>
              </i>
              Family Profiles
            </span>
            <div className="phone absolute left-[50%] bottom-[-40px] w-[236px] max-[761px]:w-[210px] h-[470px] max-[761px]:h-[410px] rounded-[38px] p-[10px]">
              <div className="ph-notch absolute top-[10px] left-[50%] w-[84px] h-[20px] rounded-[0_0_12px_12px] z-2" />
              <div className="ph-screen h-full rounded-[30px] overflow-hidden flex flex-col gap-[10px]">
                <div className="ph-top flex justify-between items-center">
                  <Image
                    unoptimized
                    width={132}
                    height={62}
                    loading="eager"
                    className="block max-w-full h-[22px] w-auto"
                    src="/home-v9/6.webp"
                    alt=""
                  />
                  <span className="ph-bell w-[22px] h-[22px] rounded-[50%]" />
                </div>
                <div className="ph-hi text-[#fff] rounded-[14px] p-[12px]">
                  <small className="block text-[9px] opacity-[.85]">
                    Hello, Priya
                  </small>
                  <b className="block mt-[2px]">Week 24 of your pregnancy</b>
                  <span className="ph-bar block h-[5px] rounded-[9px] mt-[8px]">
                    <span className="block w-[60%] h-full rounded-[9px]" />
                  </span>
                </div>
                <div className="ph-next rounded-[14px] py-[10px] px-[12px] text-[#1f2b70]">
                  <small className="block text-[9px] opacity-[1] text-[#8a86a0]">
                    Next visit
                  </small>
                  <b className="block">Dr K Vasundhara</b>
                  <span className="text-[9.5px] text-[#6f5498]">
                    Tue, 10:30 AM · LB Nagar
                  </span>
                </div>
                <div className="ph-grid grid grid-cols-[1fr_1fr] gap-[8px]">
                  <div className="ph-tile t1 rounded-[12px] p-[10px] flex flex-col gap-[6px] text-[#1f2b70]">
                    <i className="w-[24px] h-[24px] rounded-[8px] grid place-items-center text-[#8466ad]">
                      <svg
                        className="w-[15px] h-[15px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
                        <path d="M3.5 10h17M8 3v4M16 3v4" />
                        <path d="m9 15 2 2 4-4" />
                      </svg>
                    </i>
                    <b>Book Appointment</b>
                  </div>
                  <div className="ph-tile t2 rounded-[12px] p-[10px] flex flex-col gap-[6px] text-[#1f2b70]">
                    <i className="w-[24px] h-[24px] rounded-[8px] grid place-items-center text-[#8466ad]">
                      <svg
                        className="w-[15px] h-[15px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="2.5" y="6" width="13" height="12" rx="2.5" />
                        <path d="m15.5 10.5 6-3.5v10l-6-3.5" />
                      </svg>
                    </i>
                    <b>Video Consult</b>
                  </div>
                  <div className="ph-tile t3 rounded-[12px] p-[10px] flex flex-col gap-[6px] text-[#1f2b70]">
                    <i className="w-[24px] h-[24px] rounded-[8px] grid place-items-center text-[#8466ad]">
                      <svg
                        className="w-[15px] h-[15px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
                        <path d="M14 3v5h5M9 13h6M9 17h4" />
                      </svg>
                    </i>
                    <b>Lab Reports</b>
                  </div>
                  <div className="ph-tile t4 rounded-[12px] p-[10px] flex flex-col gap-[6px] text-[#1f2b70]">
                    <i className="w-[24px] h-[24px] rounded-[8px] grid place-items-center text-[#8466ad]">
                      <svg
                        className="w-[15px] h-[15px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m17 3 4 4M19 5l-2.5 2.5" />
                        <path d="M16.5 7.5 7.5 16.5l-2-2 9-9z" />
                        <path d="m5.5 14.5-2.5 2.5M7.5 16.5 5 19" />
                      </svg>
                    </i>
                    <b>Vaccine Tracker</b>
                  </div>
                </div>
                <div className="ph-nav mt-auto flex justify-around pt-[8px]">
                  <i className="w-[16px] h-[16px] rounded-[5px]" />
                  <i className="w-[16px] h-[16px] rounded-[5px]" />
                  <i className="w-[16px] h-[16px] rounded-[5px]" />
                  <i className="w-[16px] h-[16px] rounded-[5px]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
