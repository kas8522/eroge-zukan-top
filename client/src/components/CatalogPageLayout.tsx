import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteNotice from "@/components/SiteNotice";
import type { ReactNode } from "react";
import { Link } from "wouter";

export default function CatalogPageLayout({
  title,
  description,
  note,
  children,
}: {
  title: string;
  description: string;
  note?: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <AffiliateDisclosure />
      <main className="flex-1">
        <div className="container py-6 sm:py-8">
          <Link href="/">
            <a className="inline-flex text-sm mb-4" style={{ color: "oklch(0.62 0.22 355)" }}>
              ← トップへ戻る
            </a>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: "oklch(0.18 0.03 310)" }}>
            {title}
          </h1>
          <p className="text-sm mb-2" style={{ color: "oklch(0.52 0.04 310)" }}>
            {description}
          </p>
          {note && (
            <p className="text-xs mb-3" style={{ color: "oklch(0.55 0.04 310)" }}>
              {note}
            </p>
          )}
          <SiteNotice compact />
        </div>
        <div className="container pb-12">{children}</div>
      </main>
      <Footer />
    </div>
  );
}
