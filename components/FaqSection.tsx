import { FaqJsonLd } from "@/components/FaqJsonLd";

export type FaqItem = { question: string; answer: string };

type FaqSectionProps = {
  heading?: string;
  items: FaqItem[];
};

export function FaqSection({ heading = "Veelgestelde vragen", items }: FaqSectionProps) {
  return (
    <section className="rounded-2xl border border-[#e6e1d8] bg-white p-6 md:p-8 space-y-4" aria-labelledby="faq-heading">
      <FaqJsonLd items={items} />
      <h2 id="faq-heading" className="text-lg md:text-xl font-semibold text-[#203223] tracking-tight">
        {heading}
      </h2>
      <div className="divide-y divide-[#e6e1d8]">
        {items.map((item, index) => (
          <details key={index} className="group py-4 first:pt-0">
            <summary className="cursor-pointer list-none font-semibold text-[#203223] flex items-center justify-between gap-4">
              <span>{item.question}</span>
              <span className="text-[#55665a] text-sm shrink-0 transition group-open:rotate-180">▼</span>
            </summary>
            <p className="mt-3 text-[#55665a] leading-relaxed">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
