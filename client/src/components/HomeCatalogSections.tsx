import FanzaProductCard from "@/components/FanzaProductCard";
import SectionHeader from "@/components/SectionHeader";
import {
  catalogDoujin,
  catalogFeatured,
  catalogLowPrice,
} from "@/lib/fanzaOverlay";
import { Link } from "wouter";

function BeginnerArticleCard() {
  return (
    <div
      className="bg-white rounded-2xl border p-5 flex flex-col justify-between h-full"
      style={{ borderColor: "oklch(0.92 0.02 355)" }}
    >
      <div>
        <p className="text-xs font-bold mb-2" style={{ color: "oklch(0.62 0.22 355)" }}>
          初めての方へ
        </p>
        <h3 className="text-sm font-bold mb-2" style={{ color: "oklch(0.18 0.03 310)" }}>
          初心者向けエロゲの選び方
        </h3>
        <p className="text-xs leading-relaxed" style={{ color: "oklch(0.52 0.04 310)" }}>
          ジャンルの違いや購入前の確認ポイントを、はじめての方にもわかりやすくまとめました。
        </p>
      </div>
      <Link href="/features/beginner">
        <a
          className="mt-4 inline-block w-full py-2 rounded-lg text-xs font-bold text-white text-center"
          style={{ background: "oklch(0.62 0.22 355)" }}
        >
          記事を読む
        </a>
      </Link>
    </div>
  );
}

function CatalogGridSection({
  icon,
  title,
  moreHref,
  items,
}: {
  icon: string;
  title: string;
  moreHref: string;
  items: typeof catalogFeatured;
}) {
  return (
    <section className="py-5 lg:py-6" style={{ background: "oklch(1 0 0)" }}>
      <div className="container">
        <SectionHeader icon={icon} title={title} moreHref={moreHref} />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
          {items.map((item) => (
            <FanzaProductCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HomeCatalogSections() {
  return (
    <>
      <CatalogGridSection icon="✨" title="注目作品" moreHref="/ranking" items={catalogFeatured} />
      <CatalogGridSection
        icon="💴"
        title="低価格・注目作品"
        moreHref="/sale"
        items={catalogLowPrice.slice(0, 6)}
      />
      <section className="py-5 lg:py-6" style={{ background: "oklch(0.992 0.006 355)" }}>
        <div className="container">
          <SectionHeader icon="💎" title="同人ゲーム" moreHref="/genres/doujin" />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {catalogDoujin.slice(0, 6).map((item) => (
              <FanzaProductCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
      <section className="py-5 lg:py-6" style={{ background: "oklch(1 0 0)" }}>
        <div className="container grid grid-cols-1 md:grid-cols-2 gap-4">
          <BeginnerArticleCard />
          <div
            className="bg-white rounded-2xl border p-5 flex flex-col justify-between h-full"
            style={{ borderColor: "oklch(0.92 0.02 355)" }}
          >
            <div>
              <p className="text-xs font-bold mb-2" style={{ color: "oklch(0.62 0.22 355)" }}>
                掲載作品
              </p>
              <h3 className="text-sm font-bold mb-2" style={{ color: "oklch(0.18 0.03 310)" }}>
                FANZA掲載作品一覧
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: "oklch(0.52 0.04 310)" }}>
                現在掲載中のPCゲームをまとめて確認できます。気になる作品から詳細ページへ進めます。
              </p>
            </div>
            <Link href="/games">
              <a
                className="mt-4 inline-block w-full py-2 rounded-lg text-xs font-bold text-white text-center"
                style={{ background: "oklch(0.62 0.22 355)" }}
              >
                一覧を見る
              </a>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
