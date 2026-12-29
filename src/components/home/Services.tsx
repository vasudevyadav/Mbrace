import Link from "next/link";
import Image from "next/image";

export default function Services() {
  return (
    <section className="sp8 relative m-0" id="services">
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1">
        <div className="center-head text-center max-w-[720px] min-w-0">
          <h2 className="h2 font-normal text-[#6a3a96] tracking-[-.01em] max-w-[820px] ml-auto mr-auto">
            Our{" "}
            <em className="not-italic text-[#f5a12a] no-underline font-normal text-[.92em] tracking-[0]">
              Specialities
            </em>
          </h2>
          <p className="lead text-[var(--copy)]">
            Four specialities, one connected team, from your first check-up to
            your child&apos;s growing years.
          </p>
        </div>
        <div className="sp-grid min-w-0 grid grid-cols-[repeat(4,minmax(0,1fr))] max-[1101px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[561px]:grid-cols-[1fr] gap-[24px] items-stretch">
          <article className="sp-card s-fc flex flex-col rounded-[24px] overflow-hidden relative">
            <Link
              className="sp-img no-underline block overflow-hidden"
              href="/fertility-care"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                unoptimized
                width={1100}
                height={1135}
                className="block max-w-full w-full h-full object-cover"
                src="/home-v9/11.webp"
                alt="A happy couple looks at a positive pregnancy test"
              />
            </Link>
            <div className="sp-body flex flex-col flex-1 relative text-left">
              <span className="sp-ic w-[56px] h-[56px] grid place-items-center text-[var(--p8d)]">
                <svg
                  className="w-[26px] h-[26px] relative z-1"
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
              <h3 className="text-[var(--navy8)]">
                <Link className="no-underline" href="/fertility-care">
                  Fertility Care
                </Link>
              </h3>
              <p className="sp-tl text-[#c98612] leading-[1.6] min-h-[2.9em] max-[561px]:min-h-0">
                Your Dream of Parenthood Starts Here
              </p>
              <ul className="sp-list list-none grid grid-cols-[1fr_1fr]">
                <li className="pl-[20px] text-[var(--navy8)]">
                  Fertility Evaluation
                </li>
                <li className="pl-[20px] text-[var(--navy8)]">IUI</li>
                <li className="pl-[20px] text-[var(--navy8)]">
                  IVF &amp; ICSI
                </li>
                <li className="pl-[20px] text-[var(--navy8)]">Egg Freezing</li>
              </ul>
              <div className="sp-acts mt-auto grid items-center justify-between gap-[10px] flex-wrap">
                <button
                  className="btn sm js-book flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[42px] m-0 w-full min-w-0"
                  type="button"
                >
                  Book Consultation
                </button>
                <Link
                  className="sp-more no-underline whitespace-nowrap flex items-center justify-center h-[42px] m-0 w-full min-w-0 gap-[6px]"
                  href="/fertility-care"
                  aria-label="Know more about Fertility Care"
                >
                  Know More <span>→</span>
                </Link>
              </div>
            </div>
          </article>
          <article className="sp-card s-pb flex flex-col rounded-[24px] overflow-hidden relative">
            <Link
              className="sp-img no-underline block overflow-hidden"
              href="/pregnancy-birth-support"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                unoptimized
                width={1100}
                height={1084}
                className="block max-w-full w-full h-full object-cover"
                src="/home-v9/12.webp"
                alt="A new mother cradles her newborn in a hospital bed"
              />
            </Link>
            <div className="sp-body flex flex-col flex-1 relative text-left">
              <span className="sp-ic w-[56px] h-[56px] grid place-items-center text-[var(--p8d)]">
                <svg
                  className="w-[26px] h-[26px] relative z-1"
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
              <h3 className="text-[var(--navy8)]">
                <Link className="no-underline" href="/pregnancy-birth-support">
                  Pregnancy &amp; Birth
                </Link>
              </h3>
              <p className="sp-tl text-[#c98612] leading-[1.6] min-h-[2.9em] max-[561px]:min-h-0">
                Your Journey to Motherhood, Our Priority
              </p>
              <ul className="sp-list list-none grid grid-cols-[1fr_1fr]">
                <li className="pl-[20px] text-[var(--navy8)]">
                  Antenatal Care
                </li>
                <li className="pl-[20px] text-[var(--navy8)]">
                  High-Risk Pregnancy
                </li>
                <li className="pl-[20px] text-[var(--navy8)]">
                  Normal &amp; C-Section
                </li>
                <li className="pl-[20px] text-[var(--navy8)]">
                  Postnatal Care
                </li>
              </ul>
              <div className="sp-acts mt-auto grid items-center justify-between gap-[10px] flex-wrap">
                <button
                  className="btn sm js-book flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[42px] m-0 w-full min-w-0"
                  type="button"
                >
                  Book Consultation
                </button>
                <Link
                  className="sp-more no-underline whitespace-nowrap flex items-center justify-center h-[42px] m-0 w-full min-w-0 gap-[6px]"
                  href="/pregnancy-birth-support"
                  aria-label="Know more about Pregnancy &amp; Birth"
                >
                  Know More <span>→</span>
                </Link>
              </div>
            </div>
          </article>
          <article className="sp-card s-wc flex flex-col rounded-[24px] overflow-hidden relative">
            <Link
              className="sp-img no-underline block overflow-hidden"
              href="/womens-care"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                unoptimized
                width={1100}
                height={1117}
                className="block max-w-full w-full h-full object-cover"
                src="/home-v9/13.webp"
                alt="A smiling expectant mother seated in the M'Brace lounge"
              />
            </Link>
            <div className="sp-body flex flex-col flex-1 relative text-left">
              <span className="sp-ic w-[56px] h-[56px] grid place-items-center text-[var(--p8d)]">
                <svg
                  className="w-[26px] h-[26px] relative z-1"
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
              <h3 className="text-[var(--navy8)]">
                <Link className="no-underline" href="/womens-care">
                  Women&apos;s Care
                </Link>
              </h3>
              <p className="sp-tl text-[#c98612] leading-[1.6] min-h-[2.9em] max-[561px]:min-h-0">
                Expert Care for Every Stage of Womanhood
              </p>
              <ul className="sp-list list-none grid grid-cols-[1fr_1fr]">
                <li className="pl-[20px] text-[var(--navy8)]">Gynaecology</li>
                <li className="pl-[20px] text-[var(--navy8)]">
                  Menopause Care
                </li>
                <li className="pl-[20px] text-[var(--navy8)]">
                  Preventive Health
                </li>
                <li className="pl-[20px] text-[var(--navy8)]">Laparoscopy</li>
              </ul>
              <div className="sp-acts mt-auto grid items-center justify-between gap-[10px] flex-wrap">
                <button
                  className="btn sm js-book flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[42px] m-0 w-full min-w-0"
                  type="button"
                >
                  Book Consultation
                </button>
                <Link
                  className="sp-more no-underline whitespace-nowrap flex items-center justify-center h-[42px] m-0 w-full min-w-0 gap-[6px]"
                  href="/womens-care"
                  aria-label="Know more about Women's Care"
                >
                  Know More <span>→</span>
                </Link>
              </div>
            </div>
          </article>
          <article className="sp-card s-cc flex flex-col rounded-[24px] overflow-hidden relative">
            <Link
              className="sp-img no-underline block overflow-hidden"
              href="/child-care"
              tabIndex={-1}
              aria-hidden="true"
            >
              <Image
                unoptimized
                width={1100}
                height={1084}
                className="block max-w-full w-full h-full object-cover"
                src="/home-v9/14.webp"
                alt="A paediatrician talks with a mother holding her little daughter"
              />
            </Link>
            <div className="sp-body flex flex-col flex-1 relative text-left">
              <span className="sp-ic w-[56px] h-[56px] grid place-items-center text-[var(--p8d)]">
                <svg
                  className="w-[26px] h-[26px] relative z-1"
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
              <h3 className="text-[var(--navy8)]">
                <Link className="no-underline" href="/child-care">
                  Child Care
                </Link>
              </h3>
              <p className="sp-tl text-[#c98612] leading-[1.6] min-h-[2.9em] max-[561px]:min-h-0">
                Little Lives Deserve Extraordinary Care
              </p>
              <ul className="sp-list list-none grid grid-cols-[1fr_1fr]">
                <li className="pl-[20px] text-[var(--navy8)]">Paediatrics</li>
                <li className="pl-[20px] text-[var(--navy8)]">Newborn Care</li>
                <li className="pl-[20px] text-[var(--navy8)]">
                  NICU &amp; PICU
                </li>
                <li className="pl-[20px] text-[var(--navy8)]">Vaccinations</li>
              </ul>
              <div className="sp-acts mt-auto grid items-center justify-between gap-[10px] flex-wrap">
                <button
                  className="btn sm js-book flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap h-[42px] m-0 w-full min-w-0"
                  type="button"
                >
                  Book Consultation
                </button>
                <Link
                  className="sp-more no-underline whitespace-nowrap flex items-center justify-center h-[42px] m-0 w-full min-w-0 gap-[6px]"
                  href="/child-care"
                  aria-label="Know more about Child Care"
                >
                  Know More <span>→</span>
                </Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
