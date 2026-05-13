import Link from "next/link";

export type RelatedLink = { href: string; label: string; description: string };

type RelatedPagesProps = {
  title?: string;
  links: RelatedLink[];
};

export function RelatedPages({
  title = "Gerelateerde pagina’s",
  links,
}: RelatedPagesProps) {
  return (
    <nav className="rounded-2xl border border-[#dbe6d1] bg-[#f0f4ea] p-6 md:p-8" aria-label={title}>
      <h2 className="text-lg font-semibold text-[#203223] mb-4 tracking-tight">{title}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="block rounded-xl bg-white border border-[#e6e1d8] px-4 py-3 hover:border-[#355233]/40 hover:bg-[#f9f9f5] transition shadow-sm"
            >
              <span className="font-semibold text-[#355233]">{link.label}</span>
              <span className="block text-sm text-[#55665a] mt-1">{link.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
