// FeatureReviewGenreSection.tsx
import { features, genres } from "@/data/mockData";
import { Link } from "wouter";

export default function FeatureReviewGenreSection() {
  return (
    <section className="py-6" style={{ background: "oklch(0.992 0.006 355)" }}>
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="section-title text-sm">
                <span>🐾</span> 特集まとめ
              </h2>
              <Link href="/features">
                <a className="text-xs" style={{ color: "oklch(0.62 0.22 355)" }}>
                  もっと見る →
                </a>
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {features.slice(0, 4).map((f) => (
                <Link key={f.id} href={f.href.startsWith("/") ? f.href : "/features"}>
                  <a
                    className="game-card rounded-xl overflow-hidden border text-left block"
                    style={{ borderColor: "oklch(0.92 0.02 355)" }}
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <img src={f.thumbnail} alt={f.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="p-2 bg-white">
                      <p
                        className="text-[11px] font-bold line-clamp-2 leading-snug"
                        style={{ color: "oklch(0.18 0.03 310)" }}
                      >
                        {f.title}
                      </p>
                      <p className="text-[9px] mt-0.5" style={{ color: "oklch(0.52 0.04 310)" }}>
                        {f.description}
                      </p>
                    </div>
                  </a>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="section-title text-sm">
                <span>📚</span> 作品を探す
              </h2>
            </div>
            <div className="flex flex-col gap-2">
              {[
                { label: "注目作品", href: "/ranking" },
                { label: "FANZA掲載作品一覧", href: "/games" },
                { label: "低価格・注目作品", href: "/sale" },
                { label: "同人ゲーム", href: "/genres/doujin" },
              ].map((link) => (
                <Link key={link.href} href={link.href}>
                  <a
                    className="game-card bg-white rounded-xl border p-3 text-sm font-semibold"
                    style={{ borderColor: "oklch(0.92 0.02 355)", color: "oklch(0.62 0.22 355)" }}
                  >
                    {link.label} →
                  </a>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="section-title text-sm">
                <span>🏷️</span> ジャンルから探す
              </h2>
              <Link href="/games">
                <a className="text-xs" style={{ color: "oklch(0.62 0.22 355)" }}>
                  一覧へ →
                </a>
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {genres.slice(0, 5).map((g) => (
                <Link key={g.id} href="/games">
                  <a className="tag-chip hover:bg-pink-100 transition-colors btn-press">{g.name}</a>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
