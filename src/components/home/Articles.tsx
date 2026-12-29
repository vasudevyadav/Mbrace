import Link from "next/link";
import Image from "next/image";

const articles = [
  {
    tone: "b-pb",
    image: "/home-v9/24.webp",
    category: "Pregnancy & Birth",
    date: "May 24, 2026",
    title: "Preparing for Birth: A Practical Guide for Expecting Mothers",
  },
  {
    tone: "b-cc",
    image: "/home-v9/25.webp",
    category: "Child Care",
    date: "Jun 01, 2026",
    title: "Newborn Checkups: What to Expect in the First Year",
  },
  {
    tone: "b-wc",
    image: "/home-v9/26.webp",
    category: "Women's Care",
    date: "May 20, 2026",
    title: "Navigating Menopause: Comfort, Clarity & Care at Every Stage",
  },
  {
    tone: "b-fc",
    image: "/home-v9/11.webp",
    category: "Fertility Care",
    date: "Jun 08, 2026",
    title: "Planning Parenthood: When to See a Fertility Specialist",
  },
];

export default function Articles() {
  return (
    <section className="bl8-sec relative m-0" id="blog-list">
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1">
        <div className="center-head text-center max-w-[720px] min-w-0">
          <h2 className="h2 font-normal text-[#6a3a96] tracking-[-.01em] max-w-[820px] ml-auto mr-auto">
            Health Tips &amp;{" "}
            <em className="not-italic text-[#f5a12a] no-underline font-normal text-[.92em] tracking-[0]">
              Patient Education
            </em>
          </h2>
          <p className="lead text-[var(--copy)]">
            Practical guides on women&apos;s health, pregnancy, child care and
            fertility from our doctors.
          </p>
        </div>
        <div className="bl8-grid min-w-0 grid grid-cols-[repeat(4,minmax(0,1fr))] max-[1101px]:grid-cols-[repeat(2,minmax(0,1fr))] max-[561px]:grid-cols-[1fr] gap-[18px]">
          {articles.map((article) => (
            <article
              key={article.title}
              className={`bl8 ${article.tone} flex flex-col rounded-[18px] overflow-hidden h-full`}
            >
              <Link
                className="bl8-img no-underline block overflow-hidden relative"
                href="/blog"
                tabIndex={-1}
                aria-hidden="true"
              >
                <Image
                  unoptimized
                  width={361}
                  height={245}
                  className="block max-w-full w-full h-full object-cover"
                  src={article.image}
                  alt=""
                />
                <span className="bl8-cat absolute left-[12px] top-[12px] py-[5px] px-[10px] rounded-full text-[var(--p8d)] tracking-[.02em]">
                  {article.category}
                </span>
              </Link>
              <div className="bl8-b flex flex-col">
                <div className="bl8-m flex flex-wrap text-[11.5px] text-[var(--body8)]">
                  <span className="inline-flex items-center gap-[5px]">
                    <svg
                      className="w-[13px] h-[13px] text-[var(--p8)]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="5" width="18" height="16" rx="3" />
                      <path d="M8 3v4M16 3v4M3 10h18" />
                    </svg>
                    {article.date}
                  </span>
                  <span className="inline-flex items-center gap-[5px]">
                    <svg
                      className="w-[13px] h-[13px] text-[var(--p8)]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
                    </svg>
                    M&apos;Brace Care Team
                  </span>
                </div>
                <h3 className="overflow-hidden">
                  <Link className="no-underline" href="/blog">
                    {article.title}
                  </Link>
                </h3>
                <Link
                  className="bl8-more no-underline mt-auto inline-flex items-center gap-[6px] rounded-full leading-[1]"
                  href="/blog"
                >
                  Read More <span className="text-[inherit]">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
        <div className="dc8-more min-w-0 justify-center gap-[12px] flex-wrap mt-[28px]">
          <Link
            className="btn ghost no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap"
            href="/blog"
          >
            View All Articles{" "}
            <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
              →
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
