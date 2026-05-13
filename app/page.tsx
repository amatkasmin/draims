import Link from "next/link";
import { Banknote, LayoutGrid, Leaf, Percent } from "lucide-react";
import { SiteChrome } from "@/components/SiteChrome";
import { ThemeLineNavLink } from "@/components/ThemeLineNavLink";
import { ThemeMinimalCard } from "@/components/ThemeMinimalCard";
import { HOME_FEATURED_PROVINCE_SLUGS } from "@/lib/home-featured-provinces";
import { PROVINCES } from "@/lib/province-pages";
import { UITJES_THEME_CARDS } from "@/lib/uitjes-hub-cards";

export default function Home() {
  const budgetItems = [
    {
      title: "Onder €25",
      text: "Goedkope en verrassend leuke uitjes.",
      image: "/images/home/budget-onder-25.jpg",
      link: "/uitjes/onder-25",
    },
    {
      title: "Onder €75",
      text: "Betaalbare luxe, wellness en complete ervaringen.",
      image: "/images/home/budget-onder-75.jpg",
      link: "/uitjes/onder-75",
    },
    {
      title: "Onder €100",
      text: "Wellness, luxe en exclusieve ervaringen.",
      image: "/images/home/budget-onder-100.jpg",
      link: "/uitjes/onder-100",
    },
  ];

  const featuredProvinces = HOME_FEATURED_PROVINCE_SLUGS.map((slug) => PROVINCES[slug]);

  const hondAtmosphereCards = [
    {
      title: "Wandelroutes",
      text: "Mooie routes door natuurgebieden en kustplaatsen.",
      image: "/images/home/hond-wandelroutes.jpg",
      href: "/hondvriendelijk/wandelroutes",
    },
    {
      title: "Restaurants",
      text: "Terrassen en horeca waar honden welkom zijn.",
      image: "/images/home/hond-restaurants.jpg",
      href: "/hondvriendelijk/restaurants",
    },
    {
      title: "Weekendjes weg",
      text: "Hotels, B&B's en verblijven voor een nachtje of langer met je hond.",
      image: "/images/home/hond-weekend.jpg",
      href: "/weekendjes-weg",
    },
  ];

  return (
    <SiteChrome>

      {/* HERO */}
      <section className="max-w-7xl mx-auto px-page py-8 md:py-10">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] items-center">
          <div className="space-y-4">
            <h1 className="text-[1.75rem] sm:text-[2rem] md:text-[2.125rem] font-semibold leading-snug tracking-tight max-w-3xl">
              Ontdek leuke activiteiten door heel Nederland
            </h1>

            <p className="text-[0.9375rem] md:text-base text-[#55665a] max-w-2xl leading-relaxed">
              Van leuke uitjes en wellness tot weekendjes weg en hondvriendelijke hotspots.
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

      {/* TRENDING — direct onder hero */}
      <section className="max-w-7xl mx-auto px-page border-b border-[#e6e1d8]/90 pb-8 md:pb-9" aria-labelledby="home-trending-heading">

        <div className="inline-block bg-[#dbe6d1] text-[#355233] px-3 py-1.5 rounded-full text-xs font-medium tracking-wide">
          Trending nu
        </div>

        <h2 id="home-trending-heading" className="mt-2 text-3xl font-semibold tracking-tight text-[#203223] max-w-5xl">
          Nu populair
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
          <ThemeLineNavLink href="/wellness" label="Wellness & spa" Icon={Leaf} accent="wellness" trendDot density="compact" />
          <ThemeLineNavLink href="/uitjes" label={"Budget & thema's"} Icon={LayoutGrid} accent="budget" trendDot density="compact" />
          <ThemeLineNavLink href="/uitjes/onder-100" label="Onder €100" Icon={Banknote} accent="premium" trendDot density="compact" />
          <ThemeLineNavLink href="/deals" label="Deals" Icon={Percent} accent="deals" trendDot density="compact" />
        </div>

        <Link
          href="/uitjes#uitjes-themas"
          className="mt-4 inline-flex text-sm font-medium text-[#55665a] transition hover:text-[#355233]"
        >
          Bekijk alle thema&apos;s →
        </Link>

      </section>

      {/* BUDGET */}
      <section className="max-w-7xl mx-auto px-page py-12">

        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          Uitjes per budget
        </h2>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">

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

      {/* THEMA'S — zelfde kaarten als op /uitjes */}
      <section className="max-w-7xl mx-auto px-page py-10 md:py-12" aria-labelledby="home-themas-heading">
        <h2 id="home-themas-heading" className="text-xl md:text-2xl font-semibold tracking-tight text-[#203223]">
          Thema&apos;s
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:items-stretch lg:grid-cols-4">
          {UITJES_THEME_CARDS.map((card) => (
            <ThemeMinimalCard key={card.href} {...card} />
          ))}
        </div>
      </section>

      {/* PROVINCIES */}
      <section className="max-w-7xl mx-auto px-page py-12">

        <h2 className="text-xl md:text-2xl font-semibold tracking-tight">
          Ontdek per provincie
        </h2>

        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-5">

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
                  Uitjes & hotspots
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-white">
                  <span>Bekijk →</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-6 flex justify-center sm:justify-start">
          <Link
            href="/provincies"
            className="inline-flex items-center justify-center rounded-2xl border border-[#d5d0c6] bg-white px-6 py-3 text-sm font-semibold text-[#203223] shadow-sm transition hover:border-[#355233]/40 hover:bg-[#f7f5ef]"
          >
            Alle provincies →
          </Link>
        </div>

      </section>

      {/* HONDVRIENDELIJK */}
      <section className="max-w-7xl mx-auto px-page py-10 md:py-12">

        <div className="inline-block bg-[#dbe6d1] text-[#355233] px-4 py-2.5 rounded-full text-sm font-medium">
          Hondvriendelijke lifestyle
        </div>

        <h2 className="text-[1.625rem] sm:text-[1.75rem] md:text-[2rem] font-semibold leading-snug tracking-tight mt-5 max-w-5xl">
          Leuke dingen doen samen met je hond
        </h2>

        <Link
          href="/hondvriendelijk"
          className="mt-3 inline-flex text-sm font-medium text-[#55665a] transition hover:text-[#355233]"
        >
          Ontdek hondvriendelijke uitjes →
        </Link>

        <div className="mt-6 grid w-full grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {hondAtmosphereCards.map((card) => (
            <a
              key={card.href + card.title}
              href={card.href}
              className="group grid aspect-[3/2] w-full grid-rows-[minmax(0,1fr)_minmax(0,0.55fr)] overflow-hidden rounded-2xl border border-[#e6e1d8] bg-white shadow-sm transition hover:border-[#cfd4c9] hover:shadow-md active:scale-[0.99]"
            >
              <div className="relative min-h-0 overflow-hidden">
                <img
                  src={card.image}
                  alt=""
                  aria-hidden
                  className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex h-full min-h-0 flex-col justify-start overflow-hidden border-t border-[#e6e1d8]/70 bg-white px-3 py-1.5 leading-tight">
                <h3 className="text-base font-semibold leading-tight tracking-tight text-[#203223]">{card.title}</h3>
                <p className="mt-1.5 min-h-0 text-sm leading-snug text-[#55665a] line-clamp-2">{card.text}</p>
              </div>
            </a>
          ))}
        </div>

      </section>

    </SiteChrome>
  );
}