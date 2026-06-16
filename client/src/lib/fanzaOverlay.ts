import { fanzaProducts, type FanzaProduct } from "@/data/fanzaProducts";
import type { GameCard, HeroSlide, RankingItem, SaleItem } from "@/data/mockData";

const FALLBACK_THUMBNAIL =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'%3E%3Crect fill='%23f3e8f5' width='300' height='400'/%3E%3C/svg%3E";

export type WithAffiliateUrl<T> = T & { affiliateUrl: string };

export interface FanzaCatalogItem {
  id: number;
  title: string;
  maker: string;
  thumbnail: string;
  price: string;
  genres: string[];
  affiliateUrl: string;
  releaseDate: string;
}

export function fanzaProductAt(gameId: number) {
  if (!Number.isFinite(gameId) || gameId < 1) return undefined;
  return fanzaProducts[gameId - 1];
}

export function parsePriceNum(price?: string): number {
  const match = price?.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

export function formatYen(price?: string): string {
  const amount = parsePriceNum(price);
  if (amount > 0) return `¥${amount.toLocaleString()}`;
  return "価格未定";
}

function formatReleaseDate(releaseDate?: string): string {
  if (!releaseDate) return "未定";
  return releaseDate.split(" ")[0].replace(/-/g, "/");
}

export function productThumbnail(product: FanzaProduct): string {
  const url = product.thumbnail?.trim();
  return url || FALLBACK_THUMBNAIL;
}

function displayGenres(genres: string[]): string[] {
  return genres.filter((genre) => genre.length <= 24).slice(0, 4);
}

export function toCatalogItem(product: FanzaProduct, index: number): FanzaCatalogItem {
  return {
    id: index + 1,
    title: product.title,
    maker: product.maker ?? "—",
    thumbnail: productThumbnail(product),
    price: formatYen(product.price),
    genres: displayGenres(product.genres),
    affiliateUrl: product.affiliateUrl,
    releaseDate: formatReleaseDate(product.releaseDate),
  };
}

function isDoujinLike(product: FanzaProduct): boolean {
  const hay = `${product.title} ${product.maker ?? ""} ${product.genres.join(" ")}`;
  return /同人|doujin|インディ|indie|サークル/i.test(hay);
}

const allCatalogItems = fanzaProducts.map(toCatalogItem);

export const catalogAll = allCatalogItems;
export const catalogFeatured = allCatalogItems.slice(0, 12);
export const catalogRanking = allCatalogItems.slice(0, 20);
export const catalogLowPrice = [...allCatalogItems]
  .filter((item) => parsePriceNum(fanzaProducts[item.id - 1]?.price) > 0)
  .sort(
    (a, b) =>
      parsePriceNum(fanzaProducts[a.id - 1]?.price) - parsePriceNum(fanzaProducts[b.id - 1]?.price)
  )
  .slice(0, 24);

const doujinMatches = fanzaProducts
  .map((product, index) => ({ product, index }))
  .filter(({ product }) => isDoujinLike(product));

export const catalogDoujin =
  doujinMatches.length >= 6
    ? doujinMatches.map(({ product, index }) => toCatalogItem(product, index))
    : allCatalogItems.slice(0, 12);

function toRankingItem(product: FanzaProduct, index: number): WithAffiliateUrl<RankingItem> {
  const id = index + 1;
  const genres = displayGenres(product.genres);

  return {
    rank: id,
    id,
    title: product.title,
    maker: product.maker ?? "—",
    thumbnail: productThumbnail(product),
    tags: genres.length > 0 ? genres : ["PCゲーム"],
    price: formatYen(product.price),
    rating: 0,
    likes: 0,
    views: 0,
    comment: genres.length > 0 ? `【${genres[0]}】FANZA掲載のPCゲームです。` : "FANZA掲載のPCゲームです。",
    releaseDate: formatReleaseDate(product.releaseDate),
    affiliateUrl: product.affiliateUrl,
  };
}

function toSaleItem(product: FanzaProduct, index: number): WithAffiliateUrl<SaleItem> {
  const id = index + 1;
  const saleNum = parsePriceNum(product.price);
  const listNum = parsePriceNum(product.listPrice);
  const salePrice = formatYen(product.price);
  let originalPrice = salePrice;
  let discountPercent = 0;

  if (listNum > saleNum && saleNum > 0) {
    originalPrice = formatYen(product.listPrice);
    discountPercent = Math.round((1 - saleNum / listNum) * 100);
  }

  return {
    id,
    title: product.title,
    maker: product.maker ?? "—",
    thumbnail: productThumbnail(product),
    tags: displayGenres(product.genres),
    originalPrice,
    salePrice,
    discountPercent,
    rating: 0,
    likes: 0,
    views: 0,
    saleEndDate: "",
    comment: product.maker ? `${product.maker}のPCゲーム` : "FANZA掲載のPCゲーム",
    affiliateUrl: product.affiliateUrl,
  };
}

function toGameCard(
  product: FanzaProduct,
  index: number,
  label: string,
  labelType: GameCard["labelType"]
): WithAffiliateUrl<GameCard> {
  const item = toCatalogItem(product, index);
  return {
    id: item.id,
    title: item.title,
    maker: item.maker,
    thumbnail: item.thumbnail,
    tags: item.genres.slice(0, 3),
    description: `${item.maker}のPCゲーム。最新情報はFANZAの商品ページでご確認ください。`,
    label,
    labelType,
    href: `/game/${item.id}`,
    affiliateUrl: item.affiliateUrl,
  };
}

function toHeroSlide(product: FanzaProduct, index: number): WithAffiliateUrl<HeroSlide> {
  const item = toCatalogItem(product, index);
  const genres = item.genres;

  return {
    id: item.id,
    title: item.title,
    catchcopy: item.title,
    subcopy: `${item.maker} / 発売日 ${item.releaseDate}`,
    tags: genres.slice(0, 4),
    releaseDate: item.releaseDate,
    label: index === 0 ? "注目作品" : "掲載作品",
    labelType: index === 0 ? "pickup" : "new",
    thumbnail: item.thumbnail,
    href: `/game/${item.id}`,
    affiliateUrl: item.affiliateUrl,
  };
}

const pricedSaleItems = fanzaProducts
  .map(toSaleItem)
  .filter((_, index) => parsePriceNum(fanzaProducts[index]?.price) > 0);

export const rankingItemsWithFanza = catalogRanking.map((item) =>
  toRankingItem(fanzaProducts[item.id - 1], item.id - 1)
);
export const rankingItemsFeaturedWithFanza = rankingItemsWithFanza;
export const saleItemsWithFanza = pricedSaleItems.length > 0 ? pricedSaleItems : fanzaProducts.map(toSaleItem);
export const saleItemsFeaturedWithFanza = saleItemsWithFanza.slice(0, 6);
export const newReleasesWithFanza = fanzaProducts.slice(0, 12).map((product, index) =>
  toGameCard(product, index, index === 0 ? "注目" : "掲載", index === 0 ? "pickup" : "new")
);
export const heroSlidesWithFanza = fanzaProducts.slice(0, 3).map(toHeroSlide);
