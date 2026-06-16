import { Link, useLocation } from "wouter";
import { useMemo, useState } from "react";
import AffiliateDisclosure from "@/components/AffiliateDisclosure";
import FanzaProductCard from "@/components/FanzaProductCard";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteNotice from "@/components/SiteNotice";
import { catalogAll } from "@/lib/fanzaOverlay";

export default function Search() {
  const [location, setLocation] = useLocation();
  const queryParams = new URLSearchParams(location.split("?")[1] || "");
  const initialQuery = queryParams.get("q") || "";

  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) {
      return catalogAll.slice(0, 24);
    }

    const query = searchQuery.toLowerCase();
    return catalogAll.filter((item) => {
      const titleMatch = item.title.toLowerCase().includes(query);
      const makerMatch = item.maker.toLowerCase().includes(query);
      const genreMatch = item.genres.some((genre) => genre.toLowerCase().includes(query));
      return titleMatch || makerMatch || genreMatch;
    });
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setLocation(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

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
            作品検索
          </h1>
          <p className="text-sm mb-3" style={{ color: "oklch(0.52 0.04 310)" }}>
            FANZA掲載作品から、作品名・メーカー・ジャンルで検索できます。
          </p>
          <SiteNotice compact />

          <form onSubmit={handleSearch} className="mt-4 max-w-xl">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="作品名・メーカー名・ジャンル"
              className="w-full rounded-xl border px-4 py-3 text-sm"
              style={{ borderColor: "oklch(0.92 0.02 355)" }}
            />
          </form>
        </div>

        <div className="container pb-12">
          <p className="text-sm mb-4" style={{ color: "oklch(0.52 0.04 310)" }}>
            {searchResults.length}件の作品が見つかりました
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {searchResults.map((item) => (
              <FanzaProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
