"use client";
import { useState, useEffect, useRef } from "react";
import { useScrolled } from "./useScrolled";
import questions from "./questions.json";
function reply(question: string) {
  if (
    /emergenc|bleeding heavily|severe pain|unconscious|not breathing|labou?r pain/i.test(
      question,
    )
  )
    return "If this is an emergency, please call us right away on +91 93906 34074 or go to the nearest hospital emergency.";
  if (/book|appointment|consult|slot|visit/i.test(question))
    return "You can book a visit below. Our care team will call you to confirm.";
  if (
    /location|located|address|where|branch|lb nagar|king ?koti|direction|map/i.test(
      question,
    )
  )
    return "We have two centres in Hyderabad, LB Nagar and King Koti.";
  if (/phone|call|number|contact|whatsapp/i.test(question))
    return "You can reach our care team on +91 93906 34074.";
  const words = question
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(
      (w) =>
        w.length > 3 &&
        ![
          "what",
          "when",
          "where",
          "have",
          "should",
          "does",
          "that",
          "with",
          "about",
        ].includes(w),
    );
  const best = questions
    .flatMap((group) => group.items)
    .map((item) => ({
      ...item,
      score: words.filter((word) => item.question.toLowerCase().includes(word))
        .length,
    }))
    .sort((a, b) => b.score - a.score)[0];
  if (best.score > 0) return best.answer;
  if (/ivf|iui|fertil/i.test(question))
    return "Our fertility team offers evaluation, IUI, IVF, ICSI and egg freezing.";
  return "Our care team can help you directly. Please call us or book an appointment.";
}
export default function QuickActions() {
  const show = useScrolled(500);
  const [open, setOpen] = useState(false);
  const [history, setHistory] = useState<
    { question: string; answer: string }[]
  >([]);
  const messages = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const body = messages.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [history, open]);
  useEffect(() => {
    if (!open) return;
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open]);
  function ask(value: string) {
    const question = value.trim();
    if (question)
      setHistory((previous) => [
        ...previous,
        { question, answer: reply(question) },
      ]);
  }

  return (
    <>
      <nav
        className="mbar hidden max-[761px]:grid max-[761px]:grid-cols-[1fr_1fr] max-[761px]:fixed max-[761px]:left-0 max-[761px]:right-0 max-[761px]:bottom-0 max-[761px]:z-92 max-[761px]:rounded-[22px_22px_0_0] max-[761px]:pb-[env(safe-area-inset-bottom)]"
        aria-label="Quick actions"
      >
        <button
          className="mbar-b js-book max-[761px]:flex max-[761px]:flex-col max-[761px]:items-center max-[761px]:justify-center max-[761px]:gap-[6px] max-[761px]:h-[68px] max-[761px]:no-underline max-[761px]:cursor-pointer"
          type="button"
        >
          <svg
            className="max-[761px]:w-[24px] max-[761px]:h-[24px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
            <path d="M3.5 10h17M8 3v4M16 3v4M8 14h2M14 14h2M8 17h2" />
          </svg>
          <span>Book Appointment</span>
        </button>
        <a
          className="mbar-b no-underline max-[761px]:flex max-[761px]:flex-col max-[761px]:items-center max-[761px]:justify-center max-[761px]:gap-[6px] max-[761px]:h-[68px] max-[761px]:cursor-pointer"
          href="#download-app"
        >
          <svg
            className="max-[761px]:w-[24px] max-[761px]:h-[24px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />
          </svg>
          <span>Download App</span>
        </a>
      </nav>
      <div
        className={`fab fixed right-[22px] max-[761px]:right-[14px] bottom-[22px] max-[761px]:bottom-[calc(82px_+_env(safe-area-inset-bottom))] z-90 flex items-center gap-[10px] ${show ? "show" : ""}`}
      >
        <a
          className="fab-wa no-underline w-[54px] h-[54px] rounded-[50%] grid place-items-center"
          href="https://wa.me/919390634074"
          target="_blank"
          rel="noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <svg
            className="w-[26px] h-[26px]"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
          </svg>
        </a>
        <a
          className="fab-call no-underline w-[54px] h-[54px] rounded-[50%] grid place-items-center"
          href="tel:+919390634074"
          aria-label="Call +91 93906 34074"
        >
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
            <path d="M21 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 1.1 4.2 2 2 0 0 1 3.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L7 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
          </svg>
        </a>
        <button
          className={`fab-chat relative inline-flex items-center gap-[10px] h-[56px] max-[761px]:h-[54px] cursor-pointer ${open ? "on" : ""}`}
          type="button"
          aria-controls="mb-chat"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i className="grid place-items-center w-[42px] h-[42px] rounded-[50%]">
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
              <path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z" />
              <path d="M8.5 11h.01M12 11h.01M15.5 11h.01" />
            </svg>
          </i>
          <span className="max-[761px]:hidden">Ask M&apos;Brace</span>
          <em className="fab-dot w-[12px] h-[12px]" aria-hidden="true" />
        </button>
      </div>
      <section
        className="mb-chat fixed right-[22px] max-[761px]:right-[14px] bottom-[90px] max-[761px]:bottom-[calc(146px_+_env(safe-area-inset-bottom))] z-95 w-[min(380px,calc(100vw_-_28px))] h-[min(560px,calc(100vh_-_120px))] max-[761px]:h-[min(520px,calc(100vh_-_180px))] flex-col rounded-[24px] overflow-hidden m-0 min-h-0"
        id="mb-chat"
        role="dialog"
        aria-label="M'Brace assistant"
        hidden={!open}
      >
        <header className="mbc-head">
          <span className="mbc-av">
            <i>
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.1 0 3.6 1.2 4.3 2.4h2c.7-1.2 2.2-2.4 4.3-2.4 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" />
              </svg>
            </i>
          </span>
          <div>
            <b>M&apos;Brace Assistant</b>
            <small>
              <em />
              Online · replies instantly
            </small>
          </div>
          <button
            className="mbc-x"
            type="button"
            aria-label="Close chat"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
        </header>
        <div className="mbc-body" aria-live="polite" ref={messages}>
          <div className="mbc-msg bot">
            Hi! I am the M’Brace assistant 👋
            <br />
            Ask me about appointments, our services or locations.
          </div>
          {history.map(({ question, answer }, index) => (
            <div key={index} className="contents">
              <div className="mbc-msg me">{question}</div>
              <div className="mbc-msg bot">{answer}</div>
              <div className="mbc-acts">
                <button
                  type="button"
                  className="mbc-act js-book"
                  onClick={() => setOpen(false)}
                >
                  Book Appointment
                </button>
                <a className="mbc-act" href="tel:+919390634074">
                  Call +91 93906 34074
                </a>
              </div>
            </div>
          ))}
        </div>
        <div className="mbc-chips">
          {[
            "Book an appointment",
            "Where are you located?",
            "IVF & fertility care",
            "When should I see a gynaecologist?",
          ].map((question) => (
            <button type="button" key={question} onClick={() => ask(question)}>
              {question}
            </button>
          ))}
        </div>
        <form
          className="mbc-form"
          onSubmit={(event) => {
            event.preventDefault();
            const input = event.currentTarget.querySelector("input")!;
            ask(input.value);
            input.value = "";
          }}
        >
          <input
            type="text"
            placeholder="Type your question…"
            aria-label="Type your question"
            autoComplete="off"
          />
          <button type="submit" aria-label="Send">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m22 2-7 20-4-9-9-4z" />
              <path d="M22 2 11 13" />
            </svg>
          </button>
        </form>
        <p className="mbc-note">
          Automated assistant. For medical advice, please consult our doctors.
        </p>
      </section>
    </>
  );
}
