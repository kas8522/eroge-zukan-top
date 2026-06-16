import FanzaProductCard from "@/components/FanzaProductCard";
import CatalogPageLayout from "@/components/CatalogPageLayout";
import { catalogLowPrice } from "@/lib/fanzaOverlay";

export default function Sale() {
  return (
    <CatalogPageLayout
      title="低価格・注目作品"
      description="価格情報があるFANZA掲載作品のうち、価格の低い順に並べています。最新の価格・販売状況はFANZAの商品ページでご確認ください。"
      note="割引やセール情報は掲載時点のデータに基づきます。"
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {catalogLowPrice.map((item) => (
          <FanzaProductCard key={item.id} item={item} />
        ))}
      </div>
    </CatalogPageLayout>
  );
}
