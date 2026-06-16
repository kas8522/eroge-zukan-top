import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import FanzaExternalLink from "@/components/FanzaExternalLink";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteNotice from "@/components/SiteNotice";
import { catalogRanking } from "@/lib/fanzaOverlay";
import { Link } from "wouter";

export default function Ranking() {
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
            注目作品
          </h1>
          <p className="text-sm mb-2" style={{ color: "oklch(0.52 0.04 310)" }}>
            FANZA掲載順をもとにした注目作品です。掲載順は更新タイミングにより変わる場合があります。
          </p>
          <SiteNotice compact />
          <p className="text-xs mt-3">
            <Link href="/games">
              <a className="font-medium" style={{ color: "oklch(0.62 0.22 355)" }}>
                すべての掲載作品（100件）を見る →
              </a>
            </Link>
          </p>
        </div>

        <div className="container pb-12 space-y-3">
          {catalogRanking.map((item, index) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border p-3 sm:p-4 flex gap-3 sm:gap-4"
              style={{ borderColor: "oklch(0.92 0.02 355)" }}
            >
              <div
                className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center font-bold"
                style={{ background: "oklch(0.95 0.02 355)", color: "oklch(0.18 0.03 310)" }}
              >
                {index + 1}
              </div>
              <Link href={`/game/${item.id}`}>
                <a className="shrink-0 w-16 h-24 rounded-lg overflow-hidden">
                  <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                </a>
              </Link>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold line-clamp-2 mb-1" style={{ color: "oklch(0.18 0.03 310)" }}>
                  {item.title}
                </p>
                <p className="text-xs mb-1" style={{ color: "oklch(0.55 0.04 310)" }}>
                  {item.maker}
                </p>
                <p className="text-sm font-bold mb-2" style={{ color: "oklch(0.62 0.22 355)" }}>
                  {item.price}
                </p>
                <div className="flex flex-wrap gap-1 mb-3">
                  {item.genres.slice(0, 3).map((genre) => (
                    <span key={genre} className="tag-chip" style={{ fontSize: "10px" }}>
                      {genre}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link href={`/game/${item.id}`}>
                    <a
                      className="inline-block px-3 py-1.5 rounded-lg text-xs font-semibold border"
                      style={{ borderColor: "oklch(0.62 0.22 355)", color: "oklch(0.62 0.22 355)" }}
                    >
                      詳細を見る
                    </a>
                  </Link>
                  <FanzaExternalLink href={item.affiliateUrl} compact />
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
