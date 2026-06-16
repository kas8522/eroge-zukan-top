import FanzaProductCard from "@/components/FanzaProductCard";
import CatalogPageLayout from "@/components/CatalogPageLayout";
import { catalogAll } from "@/lib/fanzaOverlay";

export default function Games() {
  return (
    <CatalogPageLayout
      title="FANZA掲載作品一覧"
      description="FANZAで配信中の18歳以上向けPCゲームを掲載順で一覧表示しています。"
      note={`掲載件数: ${catalogAll.length}件`}
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {catalogAll.map((item) => (
          <FanzaProductCard key={item.id} item={item} />
        ))}
      </div>
    </CatalogPageLayout>
  );
}
