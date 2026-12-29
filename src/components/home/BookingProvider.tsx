"use client";
import {
  useState,
  useEffect,
  useRef,
  type ReactNode,
  type FormEvent,
  type MouseEvent,
} from "react";
import { useRouter } from "next/navigation";
import { submitAppointmentRequestAction } from "@/lib/publicActions";
export default function BookingProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [doctor, setDoctor] = useState("");
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.querySelector("input")?.focus();
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key !== "Tab") return;
      const fields = dialog.current?.querySelectorAll<HTMLElement>(
        "button,input,select",
      );
      if (!fields?.length) return;
      const first = fields[0],
        last = fields[fields.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = overflow;
      if (previous instanceof HTMLElement) previous.focus();
    };
  }, [open]);
  function handleClick(event: MouseEvent) {
    const trigger =
      event.target instanceof Element
        ? event.target.closest<HTMLElement>(".js-book")
        : null;
    if (!trigger) return;
    event.preventDefault();
    const radio =
      dialog.current?.querySelectorAll<HTMLInputElement>("input[type=radio]")[
        trigger.dataset.online ? 1 : 0
      ];
    if (radio) radio.checked = true;
    setDoctor(trigger.dataset.doctor ?? "");
    setOpen(true);
  }
  async function book(event: FormEvent) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement) || !form.matches(".fqf,.bkm-form"))
      return;
    event.preventDefault();
    const button = form.querySelector<HTMLButtonElement>(
      'button[type="submit"]',
    );
    if (!button || button.disabled) return;
    const data = new FormData(form);
    if (form.matches(".bkm-form") && doctor) data.set("doctor", doctor);
    data.set("source", form.matches(".fqf") ? "home" : "home-popup");
    button.disabled = true;
    try {
      const result = await submitAppointmentRequestAction(data);
      if (result.ok) {
        setOpen(false);
        router.push("/thank-you");
      } else window.alert(result.message);
    } catch {
      window.alert("Unable to submit your request. Please try again.");
    } finally {
      button.disabled = false;
    }
  }
  return (
    <div className="contents" onClick={handleClick} onSubmit={book}>
      {children}
      <div
        className={`bk-modal fixed inset-0 z-200 place-items-center p-[20px] ${open ? "open" : ""}`}
        id="book-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="bkm-t"
        hidden={!open}
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}
        ref={dialog}
      >
        <div className="bkm-card relative grid grid-cols-[.9fr_1.3fr] max-[761px]:grid-cols-[1fr] w-[min(900px,100%)] max-h-[calc(100vh_-_40px)] overflow-auto rounded-[34px]">
          <button
            className="bkm-x absolute right-[16px] top-[16px] w-[40px] h-[40px] cursor-pointer z-2"
            type="button"
            aria-label="Close"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
          <div className="bkm-side flex flex-col gap-[14px] text-[#fff]">
            <span className="eyebrow light inline-flex items-center gap-[8px] text-[#fff] font-semibold text-[11.88px] tracking-[.08em] uppercase rounded-full">
              <i className="w-[18px] h-[18px] text-[var(--gold)] grid">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
                </svg>
              </i>
              Book an Appointment
            </span>
            <h2 className="text-[22.36px] leading-[1.25]" id="bkm-t">
              We&apos;ll call you back to confirm.
            </h2>
            <p className="text-[13.3px] max-[761px]:hidden">
              Complete the form and our care team will contact you to schedule a
              confidential consultation.
            </p>
            <a
              className="bkm-call no-underline mt-auto flex max-[761px]:hidden items-center gap-[12px] rounded-[20px] py-[12px] px-[14px] font-bold"
              href="tel:+919390634074"
            >
              <i className="w-[42px] h-[42px] rounded-[50%] text-[var(--navy)] grid place-items-center">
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
                  <path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
                </svg>
              </i>
              <span>
                <small className="block font-medium text-[11.5px] opacity-[.8]">
                  Or call us 24x7
                </small>
                +91 93906 34074
              </span>
            </a>
          </div>
          <form className="book bkm-form grid grid-cols-[1fr_1fr] max-[561px]:grid-cols-[1fr] gap-[14px] mt-[26px]">
            <label className="full grid gap-[6px] text-[12.35px] font-semibold text-[var(--navy)]">
              Full Name
              <input
                className="py-[13px] px-[14px] text-[var(--navy)] w-full"
                type="text"
                required
                name="name"
                placeholder="Full Name"
              />
            </label>
            <label className="grid gap-[6px] text-[12.35px] font-semibold text-[var(--navy)]">
              Phone Number
              <input
                className="py-[13px] px-[14px] text-[var(--navy)] w-full"
                type="tel"
                required
                name="phone"
                placeholder="Phone Number"
              />
            </label>
            <label className="grid gap-[6px] text-[12.35px] font-semibold text-[var(--navy)]">
              Preferred Date
              <input
                className="py-[13px] px-[14px] text-[var(--navy)] w-full"
                type="date"
                required
                name="preferredDate"
              />
            </label>
            <label className="grid gap-[6px] text-[12.35px] font-semibold text-[var(--navy)]">
              Select Service
              <select
                className="py-[14px] px-[16px] text-[var(--navy)] w-full"
                required
                name="service"
              >
                <option value="">Select Service</option>
                <option>Fertility Care</option>
                <option>Pregnancy &amp; Birth Support</option>
                <option>Women&apos;s Care</option>
                <option>Child Care</option>
              </select>
            </label>
            <label className="grid gap-[6px] text-[12.35px] font-semibold text-[var(--navy)]">
              Select Location
              <select
                className="py-[14px] px-[16px] text-[var(--navy)] w-full"
                required
                name="location"
              >
                <option value="">Select Location</option>
                <option>LB Nagar</option>
                <option>King Koti</option>
              </select>
            </label>
            <fieldset className="full bkm-type flex flex-wrap gap-[10px]">
              <legend className="text-[12.35px] font-semibold text-[var(--navy)] mb-[6px]">
                Consultation Type
              </legend>
              <label className="grid gap-[6px] text-[12.35px] font-semibold text-[var(--navy)] cursor-pointer">
                <input
                  className="py-[14px] px-[16px] text-[var(--navy)] w-full absolute opacity-[0]"
                  type="radio"
                  name="appointmentType"
                  value="Visit Hospital"
                  defaultChecked
                />
                <span className="inline-block py-[10px] px-[18px] rounded-full font-semibold">
                  Visit Hospital
                </span>
              </label>
              <label className="grid gap-[6px] text-[12.35px] font-semibold text-[var(--navy)] cursor-pointer">
                <input
                  className="py-[14px] px-[16px] text-[var(--navy)] w-full absolute opacity-[0]"
                  type="radio"
                  name="appointmentType"
                  value="Online Consultation"
                />
                <span className="inline-block py-[10px] px-[18px] rounded-full font-semibold">
                  Online Consultation
                </span>
              </label>
            </fieldset>
            <button
              className="btn full inline-flex items-center justify-center gap-[10px] cursor-pointer whitespace-nowrap mt-[8px]"
              type="submit"
            >
              Book Appointment{" "}
              <span className="arr inline w-auto h-auto p-0 ml-[8px] rounded-[0] font-semibold">
                →
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
