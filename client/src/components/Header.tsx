// Header.tsx
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import Logo from "./Logo";

const navItems = [
  { label: "ホーム", href: "/" },
  { label: "注目作品", href: "/ranking" },
  { label: "作品一覧", href: "/games" },
  { label: "低価格・注目", href: "/sale" },
  { label: "同人ゲーム", href: "/genres/doujin" },
  { label: "初心者向け", href: "/features/beginner" },
];

export default function Header() {
  const [, setLocation] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const goSearch = () => {
    if (!searchQuery.trim()) return;
    setLocation(`/search?q=${encodeURIComponent(searchQuery)}`);
    setSearchQuery("");
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className="bg-white border-b sticky top-0 z-50"
      style={{
        borderColor: "oklch(0.92 0.02 355)",
        boxShadow: "0 1px 6px oklch(0.62 0.22 355 / 0.07)",
      }}
    >
      <div className="container">
        <div className="flex items-center gap-3 py-2.5 md:py-3 lg:py-3.5">
          <div className="shrink-0">
            <div className="hidden lg:block">
              <Logo size="lg" showSubcopy={true} />
            </div>
            <div className="hidden md:block lg:hidden">
              <Logo size="md" showSubcopy={true} />
            </div>
            <div className="md:hidden">
              <Logo size="sm" showSubcopy={false} />
            </div>
          </div>

          <div
            className="hidden md:flex flex-1 max-w-[320px] ml-auto items-center gap-2 px-4 py-2 rounded-full border"
            style={{ borderColor: "oklch(0.88 0.03 355)", background: "oklch(0.996 0.003 355)" }}
          >
            <Search className="w-3.5 h-3.5 shrink-0" style={{ color: "oklch(0.62 0.22 355)" }} />
            <input
              type="text"
              placeholder="作品名・メーカー名で検索"
              className="flex-1 text-sm bg-transparent outline-none placeholder:text-gray-400"
              style={{ color: "oklch(0.18 0.03 310)" }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") goSearch();
              }}
            />
          </div>

          <div className="flex items-center gap-1 ml-auto md:ml-3">
            <button
              className="md:hidden p-2 rounded-full hover:bg-pink-50 transition-colors"
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="検索"
            >
              <Search className="w-5 h-5" style={{ color: "oklch(0.62 0.22 355)" }} />
            </button>
            <button
              className="flex flex-col items-center px-2.5 py-1 rounded-xl hover:bg-pink-50 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" style={{ color: "oklch(0.45 0.04 310)" }} />
              ) : (
                <Menu className="w-5 h-5" style={{ color: "oklch(0.45 0.04 310)" }} />
              )}
              <span className="text-[10px] mt-0.5" style={{ color: "oklch(0.45 0.04 310)" }}>
                メニュー
              </span>
            </button>
          </div>
        </div>

        {searchOpen && (
          <div className="md:hidden pb-2">
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-full border"
              style={{ borderColor: "oklch(0.88 0.03 355)", background: "oklch(0.996 0.003 355)" }}
            >
              <Search className="w-3.5 h-3.5 shrink-0" style={{ color: "oklch(0.62 0.22 355)" }} />
              <input
                type="text"
                placeholder="作品名・メーカー名で検索"
                className="flex-1 text-sm bg-transparent outline-none placeholder:text-gray-400"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") goSearch();
                }}
              />
            </div>
          </div>
        )}
      </div>

      <nav className="border-t hidden md:block" style={{ borderColor: "oklch(0.94 0.02 355)" }}>
        <div className="container">
          <div className="scroll-x flex items-center gap-0.5" style={{ paddingRight: "2.5rem" }}>
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="shrink-0 px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap rounded-lg hover:bg-pink-50"
                style={{ color: "oklch(0.38 0.03 310)" }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="md:hidden border-t bg-white" style={{ borderColor: "oklch(0.94 0.02 355)" }}>
          <div className="container py-3 grid grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.label}
                className="px-3 py-2.5 text-sm rounded-xl hover:bg-pink-50 transition-colors text-left"
                style={{ color: "oklch(0.35 0.03 310)" }}
                onClick={() => {
                  setLocation(item.href);
                  setMobileMenuOpen(false);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
