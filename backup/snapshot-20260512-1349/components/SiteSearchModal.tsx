"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { SITE_SEARCH_DOCUMENTS } from "@/lib/site-search-documents";

function normalize(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function IconSearch({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path d="M16 16L20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SiteSearchModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = normalize(query.trim());
    if (q.length < 2) return [];

    return SITE_SEARCH_DOCUMENTS.filter((doc) => {
      const hay = normalize([doc.title, doc.excerpt, doc.tags.join(" ")].join(" "));
      return hay.includes(q);
    }).slice(0, 12);
  }, [query]);

  useEffect(() => {
    const dlg = dialogRef.current;
    if (!dlg) return;

    const onClose = () => setQuery("");

    dlg.addEventListener("close", onClose);
    return () => dlg.removeEventListener("close", onClose);
  }, []);

  const open = () => {
    dialogRef.current?.showModal();
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Open zoeken"
        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d0cbc2] bg-white text-[#203223] hover:bg-[#f7f5ef] hover:border-[#b8b2a5] transition shadow-sm"
      >
        <IconSearch className="translate-x-[0.5px]" />
      </button>

      <dialog
        ref={dialogRef}
        className="w-[min(100vw-2rem,520px)] max-h-[min(80vh,560px)] rounded-2xl border border-[#e6e1d8] bg-[#f5f3ee] p-0 text-[#203223] shadow-2xl open:flex open:flex-col"
      >
        <div className="flex items-center gap-3 border-b border-[#e6e1d8] bg-white px-4 py-3">
          <IconSearch className="text-[#55665a] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            autoComplete="off"
            placeholder="Zoek op Draims (min. 2 tekens)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[#8a958e]"
          />
          <button
            type="button"
            className="rounded-xl px-3 py-2 text-sm font-semibold text-[#55665a] hover:bg-[#f5f3ee]"
            onClick={() => dialogRef.current?.close()}
          >
            Sluiten
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-2 py-3">
          {query.trim().length < 2 ? (
            <p className="px-3 py-6 text-sm text-[#55665a] text-center">
              Typ bijvoorbeeld <strong className="text-[#203223]">wellness</strong>,{" "}
              <strong className="text-[#203223]">hond</strong> of{" "}
              <strong className="text-[#203223]">gelderland</strong>.
            </p>
          ) : results.length === 0 ? (
            <p className="px-3 py-6 text-sm text-[#55665a] text-center">Geen treffers — probeer andere woorden.</p>
          ) : (
            <ul className="space-y-1">
              {results.map((doc) => (
                <li key={doc.id}>
                  <Link
                    href={doc.href}
                    onClick={() => dialogRef.current?.close()}
                    className="block rounded-xl px-3 py-3 hover:bg-white border border-transparent hover:border-[#e6e1d8]"
                  >
                    <span className="font-semibold text-[#203223]">{doc.title}</span>
                    <span className="block text-sm text-[#55665a] mt-1 leading-snug">{doc.excerpt}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        <form method="dialog" className="border-t border-[#e6e1d8] bg-white px-4 py-2 text-xs text-[#55665a]">
          <button type="submit" className="sr-only">
            Sluit dialoog
          </button>
          <span>Escape om te sluiten · doorzoekt alle Draims-pagina’s en hond-tips.</span>
        </form>
      </dialog>
    </>
  );
}
