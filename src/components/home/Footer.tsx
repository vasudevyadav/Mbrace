"use client";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="relative text-[#d9cdea]">
      <svg
        className="wave cloud top absolute left-0 w-full h-[56px] hidden z-0 top-[-63px] max-[761px]:top-[-33px]"
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="#ffffff"
          d="M0 90V58a75.5 34 0 0 1 151.0 0a55.4 24 0 0 1 110.8 0a85.6 40 0 0 1 171.2 0a47.85 20 0 0 1 95.7 0a70.5 30 0 0 1 141.0 0a60.4 26 0 0 1 120.8 0a90.65 42 0 0 1 181.3 0a50.35 22 0 0 1 100.7 0a75.5 36 0 0 1 151.0 0a62.95 28 0 0 1 125.9 0a45.3 20 0 0 1 90.6 0V90z"
        />
      </svg>
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1">
        <div className="f-grid grid grid-cols-[1.3fr_.9fr_1fr_1fr_1.3fr] max-[1101px]:grid-cols-[1fr_1fr] max-[761px]:grid-cols-[1fr] gap-[34px] min-w-0">
          <div className="min-w-0">
            <a
              className="f-logos no-underline flex items-center gap-[12px] rounded-[18px] py-[10px] px-[16px] w-[max-content] max-w-full"
              href="#home"
            >
              <Image
                unoptimized
                width={118}
                height={48}
                loading="eager"
                className="block max-w-[42%] h-[40px] max-[561px]:h-[30px] w-auto object-contain"
                src="/home-v9/5.webp"
                alt="Kamineni Hospitals"
              />
              <i className="w-[1px] h-[36px]" />
              <Image
                unoptimized
                width={132}
                height={62}
                loading="eager"
                className="block max-w-[42%] h-[40px] max-[561px]:h-[30px] w-auto object-contain"
                src="/home-v9/6.webp"
                alt="M’Brace by Kamineni Hospitals"
              />
            </a>
            <p className="mt-[18px] text-[13.3px] max-w-[300px]">
              Compassionate fertility care, advanced technology and trusted
              guidance for every family.
            </p>
            <p className="mt-[18px] text-[13.3px] max-w-[300px]">
              <a className="gold no-underline" href="tel:+919390634074">
                +91 93906 34074
              </a>
            </p>
          </div>
          <div className="min-w-0">
            <h4 className="text-[#fff] text-[14.72px] mb-[16px]">
              Quick Links
            </h4>
            <ul className="list-none grid gap-[10px] text-[13.3px]">
              <li>
                <a className="no-underline" href="#home">
                  Home
                </a>
              </li>
              <li>
                <Link className="no-underline" href="/about-us">
                  About Us
                </Link>
              </li>
              <li>
                <a className="no-underline" href="#doctors">
                  Our Doctors
                </a>
              </li>
              <li>
                <a className="no-underline" href="#locations">
                  LB Nagar
                </a>
              </li>
              <li>
                <a className="no-underline" href="#locations">
                  King Koti
                </a>
              </li>
              <li>
                <a className="no-underline" href="#contact-us">
                  Contact Us
                </a>
              </li>
              <li>
                <a className="no-underline" href="#blog-list">
                  Blog
                </a>
              </li>
            </ul>
          </div>
          <div className="min-w-0">
            <h4 className="text-[#fff] text-[14.72px] mb-[16px]">Services</h4>
            <ul className="list-none grid gap-[10px] text-[13.3px]">
              <li>
                <Link className="no-underline" href="/fertility-care">
                  Fertility +
                </Link>
              </li>
              <li>
                <Link className="no-underline" href="/pregnancy-birth-support">
                  Pregnancy &amp; Birth Support +
                </Link>
              </li>
              <li>
                <Link className="no-underline" href="/womens-care">
                  Women Care +
                </Link>
              </li>
              <li>
                <Link className="no-underline" href="/child-care">
                  Child Care +
                </Link>
              </li>
            </ul>
          </div>
          <div className="min-w-0">
            <h4 className="text-[#fff] text-[14.72px] mb-[16px]">Location</h4>
            <p className="mt-[18px] text-[13.3px] max-w-[300px] mt-0!">
              <a className="gold no-underline" href="#locations">
                LB Nagar
              </a>{" "}
              |{" "}
              <a className="no-underline" href="#locations">
                King Koti
              </a>
            </p>
            <a
              className="f-map no-underline block rounded-[22px] overflow-hidden h-[130px] mt-[14px] relative"
              href="https://www.google.com/maps/search/?api=1&amp;query=Mbrace%20Kamineni%20Hospitals%20Inner%20Ring%20Rd%2C%20Suryodaya%20Colony%2C%20Central%20Bank%20Colony%2C%20Bahadurguda%2C%20Hyderabad%2C%20Telangana%20500068."
              target="_blank"
              rel="noreferrer"
            >
              <Image
                unoptimized
                width={607}
                height={451}
                className="block max-w-full w-full h-full object-cover"
                src="/home-v9/22.webp"
                alt="Hospital location map"
              />
              <span className="absolute left-[50%] bottom-[10px] text-[#333] text-[11px] py-[4px] px-[10px] rounded-full">
                View on Map
              </span>
            </a>
          </div>
          <div className="f-news min-w-0">
            <h4 className="text-[#fff] text-[14.72px] mb-[16px]">Newsletter</h4>
            <p className="mt-[18px] text-[13.3px] max-w-[300px] mt-0!">
              Health tips on pregnancy, child care and women&apos;s health,
              straight to your inbox.
            </p>
            <form
              className="flex rounded-full p-[5px] mt-[14px]"
              onSubmit={(event) => event.preventDefault()}
            >
              <input
                className="flex-1 min-w-0 py-0 px-[14px] text-[var(--navy)]"
                type="email"
                placeholder="Your email address"
                aria-label="Email address"
              />
              <button
                className="btn gold inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap"
                type="submit"
              >
                Subscribe
              </button>
            </form>
            <div className="f-social flex gap-[10px] mt-[16px]">
              <a
                className="no-underline w-[40px] h-[40px] rounded-[50%] grid place-items-center"
                href="https://www.instagram.com/mbrace.care/"
                aria-label="Instagram"
              >
                <svg
                  className="w-[18px] h-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
                </svg>
              </a>
              <a
                className="no-underline w-[40px] h-[40px] rounded-[50%] grid place-items-center"
                href="https://wa.me/919390634074"
                aria-label="WhatsApp"
              >
                <svg
                  className="w-[18px] h-[18px]"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="f-bottom mt-[50px] pt-[24px] flex justify-between gap-[20px] flex-wrap text-[12.35px] min-w-0">
          <span>© 2026 M’Brace. All rights reserved.</span>
          <div className="flex gap-[22px] items-center flex-wrap">
            <Link className="no-underline" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="no-underline" href="/terms">
              Terms &amp; Conditions
            </Link>
            <a
              className="no-underline"
              href="mailto:mbrace@kaminenihospitals.com"
            >
              mbrace@kaminenihospitals.com
            </a>
            <a
              className="no-underline"
              href="https://www.instagram.com/mbrace.care/"
              aria-label="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
