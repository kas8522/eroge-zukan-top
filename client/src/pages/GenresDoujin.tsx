import FanzaProductCard from "@/components/FanzaProductCard";
import CatalogPageLayout from "@/components/CatalogPageLayout";
import { catalogDoujin } from "@/lib/fanzaOverlay";

export default function GenresDoujin() {
  return (
    <CatalogPageLayout
      title="同人ゲーム"
      description="ジャンル名・タイトル・メーカー情報から同人ゲーム系と思われる作品をピックアップしています。"
      note="該当作品が少ない場合は、掲載作品の中から同人ゲーム系の注目作品として表示しています。"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {catalogDoujin.map((item) => (
          <FanzaProductCard key={item.id} item={item} />
        ))}
      </div>
    </CatalogPageLayout>
  );
}
