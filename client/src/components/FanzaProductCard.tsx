import FanzaExternalLink from "@/components/FanzaExternalLink";
import type { FanzaCatalogItem } from "@/lib/fanzaOverlay";
import { Link } from "wouter";

export default function FanzaProductCard({ item }: { item: FanzaCatalogItem }) {
  return (
    <div
      className="game-card bg-white rounded-xl border overflow-hidden flex flex-col h-full"
      style={{ borderColor: "oklch(0.92 0.02 355)" }}
    >
      <Link href={`/game/${item.id}`}>
        <a className="block relative w-full overflow-hidden" style={{ paddingTop: "75%" }}>
          <img
            src={item.thumbnail}
            alt={item.title}
            className="absolute inset-0 w-full h-full object-cover"
            loading="lazy"
          />
        </a>
      </Link>

      <div className="p-2.5 flex flex-col flex-1 gap-1.5">
        <p className="text-[11px] sm:text-xs font-bold line-clamp-2 leading-snug" style={{ color: "oklch(0.18 0.03 310)" }}>
          {item.title}
        </p>
        <p className="text-[10px]" style={{ color: "oklch(0.55 0.04 310)" }}>
          {item.maker}
        </p>
        <p className="text-xs font-bold" style={{ color: "oklch(0.62 0.22 355)" }}>
          {item.price}
        </p>
        <div className="flex flex-wrap gap-1">
          {item.genres.slice(0, 3).map((genre) => (
            <span key={genre} className="tag-chip" style={{ fontSize: "9px" }}>
              {genre}
            </span>
          ))}
        </div>
        <div className="mt-auto flex flex-col gap-1.5 pt-1">
          <Link href={`/game/${item.id}`}>
            <a
              className="block w-full py-1.5 rounded-lg text-[10px] sm:text-xs font-semibold border text-center transition-colors hover:bg-pink-50 btn-press"
              style={{ borderColor: "oklch(0.62 0.22 355)", color: "oklch(0.62 0.22 355)" }}
            >
              詳細を見る
            </a>
          </Link>
          <FanzaExternalLink href={item.affiliateUrl} compact />
        </div>
      </div>
    </div>
  );
}
