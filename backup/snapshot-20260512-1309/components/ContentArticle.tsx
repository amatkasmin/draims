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
        <h1 className="text-3xl md:text-4xl font-black tracking-tight text-[#203223]">
          {title}
        </h1>
        {intro ? (
          <p className="text-lg text-[#55665a] leading-relaxed">{intro}</p>
        ) : null}
      </header>
      <div className="space-y-8 text-[#203223] leading-relaxed">{children}</div>
    </article>
  );
}
