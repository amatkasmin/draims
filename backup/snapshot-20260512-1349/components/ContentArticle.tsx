import type { ReactNode } from "react";

type ContentArticleProps = {
  title: string;
  intro?: string;
  children: ReactNode;
};

export function ContentArticle({ title, intro, children }: ContentArticleProps) {
  return (
    <article className="max-w-3xl mx-auto px-6 py-12 md:py-16 pb-20">
      <header className="space-y-4 mb-10">
        <h1 className="text-[1.625rem] md:text-[1.875rem] font-semibold tracking-tight text-[#203223] leading-snug">
          {title}
        </h1>
        {intro ? (
          <p className="text-base md:text-[1.0625rem] text-[#55665a] leading-relaxed">{intro}</p>
        ) : null}
      </header>
      <div className="space-y-8 text-[#203223] leading-relaxed">{children}</div>
    </article>
  );
}
