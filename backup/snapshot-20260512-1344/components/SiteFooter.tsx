import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-white border-t border-[#ddd8cf] mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-4 gap-14">
        <div>
            <Link href="/" className="text-3xl font-semibold text-[#355233] tracking-tight">
            DRAIMS
          </Link>
          <p className="mt-6 text-base leading-relaxed text-[#55665a] max-w-xs">
            Slim genieten met meer over voor leuke dingen.
          </p>
        </div>

        <div>
          <h4 className="text-xl font-bold mb-6">Uitjes</h4>
          <ul className="space-y-4 text-base text-[#55665a]">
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
          <h4 className="text-xl font-bold mb-6">Hondvriendelijk</h4>
          <ul className="space-y-4 text-base text-[#55665a]">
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
          <h4 className="text-xl font-bold mb-6">Info</h4>
          <ul className="space-y-4 text-base text-[#55665a]">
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
