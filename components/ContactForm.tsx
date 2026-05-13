"use client";

import { useId, useState, type FormEvent } from "react";

const CONTACT_EMAIL = "info@draims.nl";

export function ContactForm() {
  const formId = useId();
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const honeypot = String(fd.get("company") ?? "").trim();
    if (honeypot) {
      setNotice(null);
      return;
    }

    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const subjectLine = String(fd.get("subject") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    if (!name || !email || !message) {
      setNotice("Vul naam, e-mail en bericht in.");
      return;
    }

    const body = [`Bericht via draims.nl/contact`, ``, `Naam: ${name}`, `E-mail: ${email}`, ``, message].join("\n");
    const subject = subjectLine ? `[Draims] ${subjectLine}` : `[Draims] Contact van ${name}`;

    const maxLen = 1800;
    const safeBody = body.length > maxLen ? `${body.slice(0, maxLen)}\n\n[… ingekort]` : body;

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(safeBody)}`;
    setNotice("Je e-mailprogramma opent zo meteen met dit bericht. Verstuur het daar om het naar ons te sturen.");
    window.location.href = mailto;
    setTimeout(() => setNotice(null), 8000);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="relative rounded-2xl border border-[#e6e1d8] bg-white p-6 shadow-sm space-y-5"
      noValidate
    >
      <h2 className="text-lg font-bold text-[#203223]">Stuur een bericht</h2>

      <div className="space-y-4">
        <div>
          <label htmlFor={`${formId}-name`} className="block text-sm font-semibold text-[#203223]">
            Naam <span className="text-red-700">*</span>
          </label>
          <input
            id={`${formId}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            className="mt-1.5 w-full rounded-xl border border-[#d5d0c6] bg-[#fdfcfa] px-3 py-2.5 text-sm text-[#203223] shadow-inner outline-none ring-[#355233]/25 focus:border-[#355233]/50 focus:ring-2"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-email`} className="block text-sm font-semibold text-[#203223]">
            E-mail <span className="text-red-700">*</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            required
            className="mt-1.5 w-full rounded-xl border border-[#d5d0c6] bg-[#fdfcfa] px-3 py-2.5 text-sm text-[#203223] shadow-inner outline-none ring-[#355233]/25 focus:border-[#355233]/50 focus:ring-2"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-subject`} className="block text-sm font-semibold text-[#203223]">
            Onderwerp
          </label>
          <input
            id={`${formId}-subject`}
            name="subject"
            type="text"
            className="mt-1.5 w-full rounded-xl border border-[#d5d0c6] bg-[#fdfcfa] px-3 py-2.5 text-sm text-[#203223] shadow-inner outline-none ring-[#355233]/25 focus:border-[#355233]/50 focus:ring-2"
          />
        </div>

        <div>
          <label htmlFor={`${formId}-message`} className="block text-sm font-semibold text-[#203223]">
            Bericht <span className="text-red-700">*</span>
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={6}
            required
            className="mt-1.5 w-full resize-y rounded-xl border border-[#d5d0c6] bg-[#fdfcfa] px-3 py-2.5 text-sm text-[#203223] shadow-inner outline-none ring-[#355233]/25 focus:border-[#355233]/50 focus:ring-2"
          />
        </div>
      </div>

      <div className="absolute left-0 top-0 h-px w-px overflow-hidden opacity-0" aria-hidden>
        <label htmlFor={`${formId}-company`}>Bedrijf</label>
        <input tabIndex={-1} id={`${formId}-company`} name="company" type="text" autoComplete="off" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-2xl bg-[#203223] px-6 py-2.5 text-sm font-semibold text-white shadow-md transition hover:bg-[#27533a]"
        >
          Versturen
        </button>
        <p className="text-xs text-[#55665a] sm:text-right sm:max-w-[14rem]">
          Liever zelf typen?{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#355233] hover:underline">
            Open een lege mail
          </a>
          .
        </p>
      </div>

      {notice ? (
        <p className="text-sm text-[#355233]" role="status" aria-live="polite">
          {notice}
        </p>
      ) : null}
    </form>
  );
}
