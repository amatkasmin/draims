import type { ReactNode } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

type SiteChromeProps = {
  children: ReactNode;
};

export function SiteChrome({ children }: SiteChromeProps) {
  return (
    <div className="bg-[#f5f3ee] text-[#203223] min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1 w-full">{children}</main>

      <SiteFooter />
    </div>
  );
}
