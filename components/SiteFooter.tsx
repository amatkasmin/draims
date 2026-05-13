import Link from "next/link";
import { DraimsLogo } from "@/components/DraimsLogo";

export function SiteFooter() {
  return (
    <footer className="bg-white border-t border-[#ddd8cf] mt-auto">
      <div className="max-w-7xl mx-auto px-page py-7 md:py-8 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
        <div className="md:pr-4">
          <DraimsLogo size="footer" className="items-start" />
        </div>

        <div>
          <h4 className="text-lg font-bold text-[#203223] mb-3">Uitjes</h4>
          <ul className="space-y-2 text-sm text-[#55665a] leading-snug">
            <li>
              <Link href="/uitjes" className="hover:text-[#203223]">
                Alle uitjes
              </Link>
            </li>
            <li>
              <Link href="/uitjes/onder-25" className="hover:text-[#203223]">
                Onder €25
              </Link>
            </li>
            <li>
              <Link href="/uitjes/onder-75" className="hover:text-[#203223]">
                Onder €75
              </Link>
            </li>
            <li>
              <Link href="/uitjes/onder-100" className="hover:text-[#203223]">
                Onder €100
              </Link>
            </li>
            <li>
              <Link href="/wellness" className="hover:text-[#203223]">
                Wellness
              </Link>
            </li>
            <li>
              <Link href="/weekendjes-weg" className="hover:text-[#203223]">
                Weekend weg
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-[#203223] mb-3">Hondvriendelijk</h4>
          <ul className="space-y-2 text-sm text-[#55665a] leading-snug">
            <li>
              <Link href="/hondvriendelijk" className="hover:text-[#203223]">
                Overzicht & tips
              </Link>
            </li>
            <li>
              <Link href="/hondvriendelijk/wandelroutes" className="hover:text-[#203223]">
                Wandelroutes
              </Link>
            </li>
            <li>
              <Link href="/hondvriendelijk/restaurants" className="hover:text-[#203223]">
                Restaurants
              </Link>
            </li>
            <li>
              <Link href="/hondvriendelijk/hotels" className="hover:text-[#203223]">
                Hotels
              </Link>
            </li>
            <li>
              <Link href="/hondvriendelijk/pensions" className="hover:text-[#203223]">
                Pensions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold text-[#203223] mb-3">Info</h4>
          <ul className="space-y-2 text-sm text-[#55665a] leading-snug">
            <li>
              <Link href="/provincies" className="hover:text-[#203223]">
                Provincies
              </Link>
            </li>
            <li>
              <Link href="/over-draims" className="hover:text-[#203223]">
                Over Draims
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#203223]">
                Contact
              </Link>
            </li>
            <li>
              <Link href="/privacybeleid" className="hover:text-[#203223]">
                Privacybeleid
              </Link>
            </li>
            <li>
              <Link href="/affiliate-disclaimer" className="hover:text-[#203223]">
                Affiliate disclaimer
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
