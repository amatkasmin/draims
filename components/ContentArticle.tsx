import type { ReactNode } from "react";

type ContentArticleProps = {
  title: string;
  intro?: string;
  children: ReactNode;
  /**
   * `hub` = zelfde buitenste container als /uitjes en /hondvriendelijk (`max-w-7xl mx-auto px-page`).
   * Standaard blijft smalle kolom voor lange tekstpagina’s.
   */
  layout?: "default" | "hub";
  /**
   * Alleen bij `layout="hub"`: `prose` houdt bodytekst leesbaar smal; `full` gebruikt de volle 7xl-breedte (o.a. provincie-grids).
   */
  hubContentWidth?: "full" | "prose";
};

export function ContentArticle({
  title,
  intro,
  children,
  layout = "default",
  hubContentWidth = "prose",
}: ContentArticleProps) {
  const isHub = layout === "hub";

  const articleClass = isHub
    ? "max-w-7xl mx-auto px-page py-10 md:py-14 pb-20"
    : "max-w-3xl mx-auto px-page py-12 md:py-16 pb-20";

  const headerClass = isHub ? "max-w-3xl space-y-4 mb-10" : "space-y-4 mb-10";

  const bodyClass = [
    "space-y-8 text-[#203223] leading-relaxed",
    isHub && hubContentWidth === "prose" ? "max-w-3xl" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={articleClass}>
      <header className={headerClass}>
        <h1 className="text-[1.625rem] md:text-[1.875rem] font-semibold tracking-tight text-[#203223] leading-snug">
          {title}
        </h1>
        {intro ? (
          <p className="text-base md:text-[1.0625rem] text-[#55665a] leading-relaxed">{intro}</p>
        ) : null}
      </header>
      <div className={bodyClass}>{children}</div>
    </article>
  );
}
