"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { submitAppointmentRequestAction } from "@/lib/publicActions";

function scrollToSection(doc: Document) {
  const id = window.location.hash.slice(1);
  if (id) doc.getElementById(id)?.scrollIntoView();
}

async function submitBooking(form: HTMLFormElement, onSuccess: () => void) {
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  if (!button || button.disabled) return;
  const data = new FormData(form);
  data.set("source", form.matches(".fqf") ? "home" : "home-popup");
  button.disabled = true;
  try {
    const result = await submitAppointmentRequestAction(data);
    if (result.ok) onSuccess();
    else window.alert(result.message);
  } catch {
    window.alert("Unable to submit your request. Please try again.");
  } finally {
    button.disabled = false;
  }
}

// Keep the supplied design's global styles and carousel scripts isolated.
export default function HomeV9() {
  const router = useRouter();
  const frame = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    const element = frame.current!;
    function connect() {
      const doc = element.contentDocument;
      if (!doc) return;
      doc.querySelectorAll<HTMLFormElement>("form.fqf, form.bkm-form").forEach(form => {
        form.onsubmit = event => {
          event.preventDefault();
          void submitBooking(form, () => router.push("/thank-you"));
        };
      });
      scrollToSection(doc);
    }
    connect();
    element.addEventListener("load", connect);
    window.addEventListener("hashchange", connect);
    return () => {
      element.removeEventListener("load", connect);
      window.removeEventListener("hashchange", connect);
    };
  }, [router]);

  return <iframe ref={frame} src="/home-v9/index.html" title="M’Brace Hospital" className="block h-dvh w-full border-0" />;
}
