export default function SiteNotice({ compact = false }: { compact?: boolean }) {
  return (
    <p
      className={`leading-relaxed text-gray-600 ${compact ? "text-[11px]" : "text-xs sm:text-sm"}`}
    >
      当サイトは18歳以上向けPCゲームの紹介サイトです。商品リンクにはアフィリエイト広告を含みます。
    </p>
  );
}
