"use client";

import { useState, useEffect } from "react";
import { Search, ShoppingCart, User, Menu, X } from "lucide-react";
import { AuthModal } from "./auth-modal";
import { HeaderTopBar } from "./header-top-bar";
import { HeaderNavMenu } from "./header-nav-menu";
import { useTamcoLang } from "../../app/TamcoLanguageprovider";

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  cartCount?: number;
  onOpenCart?: () => void;
  onCartClick?: () => void;
  onSearchClick?: () => void;
  onSelectTab?: (tab: string) => void;
}

export function Header({
  searchQuery = "",
  onSearchChange,
  cartCount = 0,
  onOpenCart,
  onCartClick,
  onSearchClick,
  onSelectTab,
}: HeaderProps) {
  const { lang } = useTamcoLang();
  const texts = {
    brandSubtitle: lang === "ar" ? "المتجر العربي" : "Arabian Store",
    logout: lang === "ar" ? "خروج" : "Logout",
  };
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<{ name: string; type: string } | null>(null);

  useEffect(() => {
    const syncUser = () => {
      try {
        const savedUser = localStorage.getItem("tamco_user");
        setCurrentUser(savedUser ? JSON.parse(savedUser) : null);
      } catch {}
    };
    syncUser();
    window.addEventListener("tamco_auth_change", syncUser);
    return () => window.removeEventListener("tamco_auth_change", syncUser);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchChange?.(localSearch);
    if (onSearchClick) {
      onSearchClick();
    } else {
      onSelectTab?.("home");
      setTimeout(() => {
        document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const navigateToSection = (sectionId: string) => {
    setIsMenuOpen(false);
    if (sectionId === "top") {
      onSelectTab?.("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    onSelectTab?.(sectionId);
  };

  return (
    <>
      <header
        id="top"
        className="sticky top-0 z-40 bg-[#3D2414] backdrop-blur-md border-b border-[#2C1810] shadow-xs"
      >
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 py-2 flex items-center justify-between gap-2">
          {/* القائمة والشعار */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
              className="shrink-0 p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-white"
            >
              {isMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>

            <button
              type="button"
              onClick={() => navigateToSection("top")}
              className="flex items-center gap-2 shrink-0"
            >
              <img
                src="/logo.png"
                alt="TAMCO Logo"
                className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white p-0.5 object-contain shrink-0"
              />
              <div className="text-start">
                <div translate="no" className="text-sm sm:text-base font-extrabold text-white leading-tight tracking-wide">
                  TAMCO
                </div>
                <span className="block text-[10px] sm:text-xs font-bold text-[#F5D77F] leading-tight">
                  {texts.brandSubtitle}
                </span>
              </div>
            </button>

            <div className="hidden lg:block ms-2">
              <HeaderTopBar />
            </div>
          </div>

          {/* شريط البحث للشاشات المتوسطة والكبيرة */}
          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md items-center gap-1.5 min-w-0">
            <input
              type="text"
              value={localSearch}
              onChange={(e) => {
                setLocalSearch(e.target.value);
                onSearchChange?.(e.target.value);
              }}
              placeholder="ابحث عن غرفة نوم، صالون، سفرة..."
              className="w-full bg-white border border-[#E6DCD3] focus:border-[#C88A4B] outline-none rounded-xl px-3.5 py-2 text-xs text-[#3D2414]"
            />
            <button
              type="submit"
              aria-label="Search"
              className="shrink-0 p-2 rounded-xl bg-[#C88A4B] hover:bg-[#B07A3E] text-white transition"
            >
              <Search className="w-4 h-4 text-white" />
            </button>
          </form>

          {/* السلة وأزرار الدخول */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (onOpenCart) onOpenCart();
                else if (onCartClick) onCartClick();
                else onSelectTab?.("cart");
              }}
              aria-label="Cart"
              className="relative shrink-0 p-1.5 sm:p-2 rounded-lg bg-white/10 hover:bg-white/20 border border-white/10 text-white"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span
                  translate="no"
                  className="absolute -top-1 -right-1 bg-[#05C3A2] text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsAuthOpen(true)}
              className="shrink-0 whitespace-nowrap flex items-center gap-1 bg-[#C88A4B] hover:bg-[#B07A3E] text-white text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg transition"
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 text-white" />
              <span dir="ltr" translate="no" className="max-w-20 sm:max-w-28 truncate">
                {currentUser && currentUser.name !== "دخول" ? currentUser.name : "دخول"}
              </span>
            </button>

            {currentUser && currentUser.name !== "دخول" && (
              <button
                type="button"
                onClick={() => {
                  try {
                    localStorage.removeItem("tamco_user");
                    window.dispatchEvent(new CustomEvent("tamco_auth_change", { detail: null }));
                  } catch {}
                  setCurrentUser(null);
                }}
                title="Logout"
                className="shrink-0 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-[10px] sm:text-xs font-bold px-2 py-1.5 sm:py-2 rounded-lg transition"
              >
                {texts.logout}
              </button>
            )}
          </div>
        </div>

        {/* شريط البحث للموبايل في صف مستقل أنيق */}
        <form onSubmit={handleSearchSubmit} className="md:hidden px-2.5 pb-2 flex items-center gap-1.5">
          <input
            type="text"
            value={localSearch}
            onChange={(e) => {
              setLocalSearch(e.target.value);
              onSearchChange?.(e.target.value);
            }}
            placeholder="ابحث عن غرفة نوم، صالون، سفرة..."
            className="w-full bg-white border border-[#E6DCD3] focus:border-[#C88A4B] outline-none rounded-lg px-3 py-1.5 text-xs text-[#3D2414]"
          />
          <button
            type="submit"
            aria-label="Search"
            className="shrink-0 p-1.5 rounded-lg bg-[#C88A4B] hover:bg-[#B07A3E] text-white transition"
          >
            <Search className="w-4 h-4 text-white" />
          </button>
        </form>

        <HeaderNavMenu isOpen={isMenuOpen} onNavigate={navigateToSection} />
      </header>

      {isAuthOpen && (
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
          onSuccess={(u) => {
            setCurrentUser(u);
            setIsAuthOpen(false);
          }}
        />
      )}
    </>
  );
}