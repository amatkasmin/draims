"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SiteSearchModal } from "@/components/SiteSearchModal";
import { PROVINCES } from "@/lib/province-pages";

const provinciesItems = [
  { href: "/provincies", label: "Alle provincies" },
  ...Object.values(PROVINCES)
    .sort((a, b) => a.name.localeCompare(b.name, "nl"))
    .map((p) => ({ href: `/provincie/${p.slug}`, label: p.name })),
];

function Chevron({ className }: { className?: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="currentColor" className={className} aria-hidden>
      <path d="M6 8L2 4h8L6 8z" />
    </svg>
  );
}

type NavDropProps = {
  label: string;
  active: boolean;
  items: { href: string; label: string }[];
};

function NavDropdown({ label, active, items }: NavDropProps) {
  return (
    <details className="relative group/nav [&_summary::-webkit-details-marker]:hidden">
      <summary
        className={`flex cursor-pointer list-none items-center gap-1 rounded-lg px-2.5 py-2 text-sm font-medium outline-none ring-[#203223]/20 focus-visible:ring-2 ${
          active ? "text-[#203223] font-semibold" : "text-[#203223]/85 hover:text-[#203223]"
        }`}
      >
        {label}
        <Chevron className="opacity-60" />
      </summary>
      <div className="absolute left-0 top-full z-50 pt-2">
        <div className="min-w-[13.5rem] max-h-[min(70vh,22rem)] overflow-y-auto overscroll-contain rounded-xl border border-[#e6e1d8] bg-white py-2 shadow-lg">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-4 py-2 text-sm text-[#55665a] hover:bg-[#f7f5ef] hover:text-[#203223]"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </details>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const path = pathname ?? "/";

  const homeActive = path === "/";
  const uitjesActive =
    path.startsWith("/uitjes") || path === "/wellness" || path === "/weekendjes-weg";
  const provinciesActive = path.startsWith("/provincie") || path === "/provincies";
  const hondActive = path.startsWith("/hondvriendelijk");
  const dealsActive = path.startsWith("/deals");
  const blogActive = path.startsWith("/blog");
  const overActive = path.startsWith("/over-draims");

  const uitjesItems = [
    { href: "/uitjes", label: "Alle uitjes" },
    { href: "/uitjes/onder-25", label: "Onder €25" },
    { href: "/uitjes/onder-75", label: "Onder €75" },
    { href: "/uitjes/onder-100", label: "Onder €100" },
    { href: "/wellness", label: "Wellness" },
    { href: "/weekendjes-weg", label: "Weekend weg" },
  ];

  const hondItems = [
    { href: "/hondvriendelijk", label: "Overzicht & tips" },
    { href: "/hondvriendelijk/wandelroutes", label: "Wandelroutes" },
    { href: "/hondvriendelijk/restaurants", label: "Restaurants" },
    { href: "/hondvriendelijk/hotels", label: "Hotels" },
    { href: "/hondvriendelijk/pensions", label: "Pensions" },
  ];

  return (
    <header className="bg-white border-b border-[#ddd8cf] shrink-0">
      <div className="max-w-7xl mx-auto px-6 py-3 lg:py-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center justify-between gap-4 lg:justify-start">
          <Link
            href="/"
            className="text-xl md:text-2xl font-semibold text-[#203223] tracking-tight leading-none"
          >
            DRAIMS
          </Link>

          <div className="flex items-center gap-2 lg:hidden">
            <SiteSearchModal />
            <details className="relative [&_summary::-webkit-details-marker]:hidden">
              <summary className="list-none inline-flex h-10 items-center justify-center rounded-full border border-[#d0cbc2] bg-white px-4 text-sm font-semibold text-[#203223] shadow-sm hover:bg-[#f7f5ef] cursor-pointer">
                Menu
                <Chevron className="ml-2 opacity-70" />
              </summary>
              <div className="absolute right-0 mt-2 z-50 w-[min(100vw-3rem,320px)] overflow-hidden rounded-2xl border border-[#e6e1d8] bg-white shadow-xl">
                <div className="max-h-[70vh] overflow-y-auto p-3 space-y-4">
                  <div className="space-y-1">
                    <p className="px-2 text-xs font-semibold uppercase tracking-wider text-[#8a958e]">Navigatie</p>
                    <Link href="/" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#f7f5ef]">
                      Home
                    </Link>
                    <Link href="/deals" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#f7f5ef]">
                      Deals
                    </Link>
                    <Link href="/blog" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#f7f5ef]">
                      Blog
                    </Link>
                    <Link href="/over-draims" className="block rounded-xl px-3 py-2.5 text-sm font-medium hover:bg-[#f7f5ef]">
                      Over
                    </Link>
                  </div>
                  <div className="space-y-1">
                    <p className="px-2 text-xs font-semibold uppercase tracking-wider text-[#8a958e]">Uitjes</p>
                    {uitjesItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-xl px-3 py-2 text-sm text-[#55665a] hover:bg-[#f7f5ef] hover:text-[#203223]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  <div className="space-y-1">
                    <p className="px-2 text-xs font-semibold uppercase tracking-wider text-[#8a958e]">Provincies</p>
                    {provinciesItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-xl px-3 py-2 text-sm text-[#55665a] hover:bg-[#f7f5ef] hover:text-[#203223]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                  <div className="space-y-1 pb-1">
                    <p className="px-2 text-xs font-semibold uppercase tracking-wider text-[#8a958e]">Hondvriendelijk</p>
                    {hondItems.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block rounded-xl px-3 py-2 text-sm text-[#55665a] hover:bg-[#f7f5ef] hover:text-[#203223]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </details>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-1 xl:gap-2">
          <nav className="flex flex-wrap items-center gap-1 xl:gap-2" aria-label="Hoofdmenu">
            <Link
              href="/"
              className={`rounded-lg px-2.5 py-2 text-sm font-medium transition ${
                homeActive
                  ? "text-[#203223] font-semibold border-b-2 border-[#203223] pb-[calc(0.5rem-2px)]"
                  : "text-[#203223]/85 hover:text-[#203223]"
              }`}
            >
              Home
            </Link>

            <NavDropdown label="Uitjes" active={uitjesActive} items={uitjesItems} />
            <NavDropdown label="Provincies" active={provinciesActive} items={provinciesItems} />
            <NavDropdown label="Hondvriendelijk" active={hondActive} items={hondItems} />

            <Link
              href="/deals"
              className={`rounded-lg px-2.5 py-2 text-sm font-medium ${
                dealsActive ? "text-[#203223] font-semibold" : "text-[#203223]/85 hover:text-[#203223]"
              }`}
            >
              Deals
            </Link>
            <Link
              href="/blog"
              className={`rounded-lg px-2.5 py-2 text-sm font-medium ${
                blogActive ? "text-[#203223] font-semibold" : "text-[#203223]/85 hover:text-[#203223]"
              }`}
            >
              Blog
            </Link>
            <Link
              href="/over-draims"
              className={`rounded-lg px-2.5 py-2 text-sm font-medium ${
                overActive ? "text-[#203223] font-semibold" : "text-[#203223]/85 hover:text-[#203223]"
              }`}
            >
              Over
            </Link>
          </nav>

          <div className="hidden lg:block h-7 w-px bg-[#ddd8cf] mx-2 xl:mx-3" aria-hidden />

          <SiteSearchModal />
        </div>
      </div>
    </header>
  );
}
