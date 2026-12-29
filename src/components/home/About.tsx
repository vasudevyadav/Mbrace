import Link from "next/link";
import Image from "next/image";

export default function About() {
  return (
    <section className="ab4 relative overflow-hidden" id="about">
      <div className="wrap w-[var(--wrap)] max-[561px]:w-[calc(100%_-_32px)] relative z-1 block items-center">
        <div className="ab4-grid min-w-0 grid grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] max-[1101px]:grid-cols-[1fr] items-center">
          <div className="ab4-media relative max-[1101px]:max-w-[620px] max-[1101px]:w-full m-0">
            <div className="ab4-photo rounded-[0] overflow-visible">
              <Image
                unoptimized
                width={1200}
                height={870}
                className="block max-w-[640px] w-full h-auto object-contain my-0 mx-auto"
                src="/home-v9/10.webp"
                alt="A mother lovingly holding her newborn baby"
              />
            </div>
          </div>
          <div className="ab4-copy max-[761px]:mt-0 max-[761px]:pt-0">
            <h2 className="h2 font-normal text-[#6a3a96] tracking-[-.01em] mb-[18px]">
              Connected Care for{" "}
              <em className="not-italic text-[#f5a12a] no-underline font-normal text-[.92em] tracking-[0]">
                Mothers, Newborns &amp; Children
              </em>
            </h2>
            <p className="lead text-[#56536a] max-w-[540px]">
              A pregnancy and child care hospital in Hyderabad, giving mothers
              and children complete, continuous care under one roof.
            </p>
            <p className="ab4-text text-[#56536a] max-w-[540px]">
              M’Brace is a unit of Kamineni Hospitals, accredited by NABH and
              NABL. Our specialist teams for mothers, newborns and children work
              together, so every step from pregnancy to paediatrics happens
              under one roof.
            </p>
            <div className="ab4-cta flex items-center flex-wrap gap-[24px] mt-[34px]">
              <Link
                className="btn no-underline inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap"
                href="/about-us"
              >
                Know More About Us{" "}
                <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
                  →
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
