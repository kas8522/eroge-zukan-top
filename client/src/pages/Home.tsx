// Home.tsx — エロゲ図鑑 TOPページ
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import HomeCatalogSections from "@/components/HomeCatalogSections";
import FeatureReviewGenreSection from "@/components/FeatureReviewGenreSection";
import Footer from "@/components/Footer";
import SiteNotice from "@/components/SiteNotice";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col" style={{ background: "oklch(0.992 0.006 355)" }}>
      <Header />
      <AffiliateDisclosure />
      <main className="flex-1">
        <div className="container pt-3 pb-1">
          <div className="rounded-2xl border bg-white px-4 py-4 sm:px-5" style={{ borderColor: "oklch(0.92 0.02 355)" }}>
            <p className="text-sm sm:text-base leading-relaxed mb-3" style={{ color: "oklch(0.25 0.03 310)" }}>
              エロゲ図鑑は、FANZA掲載の18歳以上向けPCゲームを初心者にも探しやすく整理した紹介サイトです。ジャンル・価格・メーカー別に、気になる作品を見つけられます。
            </p>
            <SiteNotice compact />
          </div>
        </div>
        <HeroSection />
        <HomeCatalogSections />
        <FeatureReviewGenreSection />
      </main>
      <Footer />
    </div>
  );
}
