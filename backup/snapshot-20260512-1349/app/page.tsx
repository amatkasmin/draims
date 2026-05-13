import Link from "next/link";
import { SiteChrome } from "@/components/SiteChrome";
import { HOME_FEATURED_PROVINCE_SLUGS } from "@/lib/home-featured-provinces";
import { PROVINCES } from "@/lib/province-pages";

export default function Home() {
  const budgetItems = [
    {
      title: "Onder €25",
      text: "Goedkope en verrassend leuke uitjes.",
      image:
        "https://images.unsplash.com/photo-1640525330110-131573ab5b9d?auto=format&fit=crop&w=1200&q=80",
      link: "/uitjes/onder-25",
    },
    {
      title: "Onder €75",
      text: "Betaalbare luxe, wellness en complete ervaringen.",
      image:
        "https://images.unsplash.com/photo-1676302144341-10563603f99a?auto=format&fit=crop&w=1200&q=80",
      link: "/uitjes/onder-75",
    },
    {
      title: "Onder €100",
      text: "Wellness, luxe en exclusieve ervaringen.",
      image:
        "https://images.unsplash.com/photo-1752301617011-ec02951d95f2?auto=format&fit=crop&w=1200&q=80",
      link: "/uitjes/onder-100",
    },
  ];

  const featuredProvinces = HOME_FEATURED_PROVINCE_SLUGS.map((slug) => PROVINCES[slug]);

  return (
    <SiteChrome>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-6 py-8 md:py-10">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-4">
            <div className="inline-block bg-[#dbe6d1] text-[#355233] px-4 py-2.5 rounded-full text-sm md:text-sm font-medium">
              Budget lifestyle & uitjes platform
            </div>

            <h1 className="text-[1.75rem] sm:text-[2rem] md:text-[2.125rem] font-semibold leading-snug tracking-tight max-w-3xl">
              Draims — slim genieten aan uitjes, wellness en weekends in Nederland
            </h1>

            <p className="text-[0.9375rem] md:text-base text-[#55665a] max-w-2xl leading-relaxed">
              Inspiratie die past bij een slim budget: van goedkope dagjes en spa-momenten tot hondvriendelijke routes — zonder gedoe.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mt-4">
              <a
                href="/uitjes/onder-25"
                className="inline-flex items-center justify-center rounded-2xl bg-[#203223] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#203223]/10 transition hover:bg-[#27533a]"
              >
                Uitjes onder €25 →
              </a>

              <a
                href="/hondvriendelijk"
                className="inline-flex items-center justify-center rounded-2xl border border-[#d5d0c6] bg-white px-5 py-2.5 text-sm font-medium text-[#203223] transition hover:border-[#b8b2a5] hover:bg-[#f7f5ef]"
              >
                Hondvriendelijke uitjes →
              </a>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[40px] bg-[#dbe6d1] shadow-lg shadow-[#203223]/10">
            <img
              src="/hero.jpg"
              alt="Blonde vrouw met hond op duinpad"
              className="h-72 w-full object-cover sm:h-[24rem]"
            />
          </div>
        </div>
      </section>

      {/* BUDGET */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          Uitjes per budget
        </h2>

        <p className="text-[0.9375rem] md:text-base text-[#55665a] mt-3 mb-8 leading-relaxed">
          Kies wat bij jouw budget past
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          {budgetItems.map((item) => (
            <a
              key={item.title}
              href={item.link}
              className="group grid overflow-hidden rounded-[30px] border border-[#e6e1d8] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md md:grid-cols-[180px_minmax(0,1fr)]"
            >
              <div className="relative h-48 overflow-hidden md:h-auto">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.22em] text-[#55665a]">
                    Budget
                  </p>
                  <h3 className="mt-3 text-lg sm:text-xl font-semibold text-[#203223]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#55665a] leading-relaxed">
                    {item.text}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#203223]">
                  Bekijk uitjes →
                </span>
              </div>
            </a>
          ))}

        </div>

      </section>

      {/* PROVINCIES */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          Ontdek per provincie
        </h2>

        <p className="text-[0.9375rem] md:text-base text-[#55665a] mt-3 mb-2 leading-relaxed max-w-2xl">
          Meest gezocht: Randstad, Brabant en Limburg — de overige provincies vind je op de overzichtspagina.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-5">

          {featuredProvinces.map((provincie) => (
            <a
              key={provincie.slug}
              href={`/provincie/${provincie.slug}`}
              className="group relative overflow-hidden rounded-[30px] border border-[#e6e1d8] shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <img
                src={provincie.imageSrc}
                alt={provincie.name}
                className="h-44 sm:h-52 w-full object-cover transition duration-500 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/45" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <h3 className="text-base sm:text-lg font-semibold text-white leading-snug">
                  {provincie.name}
                </h3>
                <p className="mt-1 text-sm text-white/80">
                  Budget uitjes & hotspots
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  <span>Bekijk →</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <Link
          href="/provincies"
          className="mt-6 flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-[28px] border border-[#e6e1d8] bg-white px-6 py-5 shadow-sm transition hover:border-[#355233]/35 hover:bg-[#f9f8f4]"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#55665a]">Overzicht</span>
            <p className="mt-1 text-lg font-semibold text-[#203223]">Alle twaalf provincies</p>
            <p className="mt-1 text-sm text-[#55665a] max-w-xl">
              Drenthe, Flevoland, Friesland, Zeeland, Overijssel, Groningen en meer — met dezelfde tips en beelden.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-[#355233] px-5 py-2.5 text-sm font-semibold text-white">
            Naar overzicht →
          </span>
        </Link>

      </section>

      {/* HONDVRIENDELIJK */}
      <section className="max-w-7xl mx-auto px-6 py-10 md:py-12">

        <div className="inline-block bg-[#dbe6d1] text-[#355233] px-4 py-2.5 rounded-full text-sm font-medium">
          Hondvriendelijke lifestyle
        </div>

        <h2 className="text-[1.625rem] sm:text-[1.75rem] md:text-[2rem] font-semibold leading-snug tracking-tight mt-5 max-w-5xl">
          Leuke dingen doen samen met je hond
        </h2>

        <p className="text-[0.9375rem] md:text-base text-[#55665a] mt-4 max-w-4xl leading-relaxed">
          Ontdek wandelroutes, restaurants en weekendjes weg waar jouw hond welkom is.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-8">

          <a
            href="/hondvriendelijk/wandelroutes"
            className="bg-white rounded-3xl px-6 py-4 border border-[#e6e1d8] text-base hover:bg-[#f0ece4]"
          >
            🐾 Wandelroutes
          </a>

          <a
            href="/hondvriendelijk/hotels"
            className="bg-white rounded-3xl px-6 py-4 border border-[#e6e1d8] text-base hover:bg-[#f0ece4]"
          >
            🐾 Hondvriendelijke hotels
          </a>

          <a
            href="/hondvriendelijk/restaurants"
            className="bg-white rounded-3xl px-6 py-4 border border-[#e6e1d8] text-base hover:bg-[#f0ece4]"
          >
            🐾 Restaurants
          </a>

          <a
            href="/weekendjes-weg"
            className="bg-white rounded-3xl px-6 py-4 border border-[#e6e1d8] text-base hover:bg-[#f0ece4]"
          >
            🐾 Weekendjes weg
          </a>

        </div>

        <a
          href="/hondvriendelijk"
          className="inline-block mt-8 bg-[#355233] text-white px-7 py-3 rounded-2xl text-sm md:text-base font-semibold hover:opacity-90 transition"
        >
          Bekijk alle hondvriendelijke uitjes
        </a>

      </section>

    </SiteChrome>
  );
}