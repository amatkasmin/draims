import type { Metadata } from "next";
import Link from "next/link";
import { ContentArticle } from "@/components/ContentArticle";
import { SiteChrome } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artikelen van Draims over budgetuitjes, wellness, weekendjes weg en hondvriendelijk reizen in Nederland.",
};

export default function BlogPage() {
  return (
    <SiteChrome>
      <ContentArticle
        layout="hub"
        title="Blog"
        intro="De blog is in aanbouw. Artikelen verschijnen hier zodra ze live gaan — met praktische routes, bespaartips en seizoensideeën."
      >
        <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 space-y-3">
          <h2 className="text-lg font-bold text-[#203223]">Lees nu alvast</h2>
          <ul className="list-disc pl-5 space-y-2 text-[#55665a]">
            <li>
              <Link href="/uitjes/onder-25" className="font-semibold text-[#355233] hover:underline">
                Uitjes onder €25
              </Link>
            </li>
            <li>
              <Link href="/wellness" className="font-semibold text-[#355233] hover:underline">
                Wellness checklist
              </Link>
            </li>
            <li>
              <Link href="/weekendjes-weg" className="font-semibold text-[#355233] hover:underline">
                Weekend weg tips
              </Link>
            </li>
          </ul>
        </section>
      </ContentArticle>
    </SiteChrome>
  );
}
