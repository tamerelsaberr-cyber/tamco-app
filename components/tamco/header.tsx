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
 const { lang,setLang } = useTamcoLang();
 const texts = {
  brandSubtitle: lang === "ar" ? "المتجر العربي" : "Arabian Store",
  logout: lang === "ar" ? "تسجيل الخروج" : "Logout",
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
        className="sticky top-0 z-40 bg-[#3D2414] backdrop-blur-md border-b border-[#2C1810] shadow-2xs"
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2 flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Menu"
              className="shrink-0 p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            <button
              type="button"
              onClick={() => navigateToSection("top")}
              className="flex items-center gap-2 shrink-0"
            >
              <img
                src="/logo.png"
                alt="TAMCO Logo"
 className="w-28 h-28 rounded-full bg-white p-1.5 object-contain shrink-0"
              />
              <div className="text-start">
                <div translate="no" className="text-base font-extrabold text-white leading-none tracking-wide">
                  TAMCO
                </div>
                <span className="text-xs font-bold text-[#F5D77F]">
                  {texts.brandSubtitle}
                </span>
              </div>
            </button>

            <div className="hidden md:block ms-2">
              <HeaderTopBar />
            </div>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md flex items-center gap-1.5 min-w-0">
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

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (onOpenCart) onOpenCart();
                else if (onCartClick) onCartClick();
                else onSelectTab?.("cart");
              }}
              aria-label="Cart"
              className="relative shrink-0 p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white"
            >
              <ShoppingCart className="w-4 h-4" />
              {cartCount > 0 && (
                <span translate="no" className="absolute -top-1.5 -right-1.5 bg-[#05C3A2] text-white text-xs font-extrabold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsAuthOpen(true)}
              className="shrink-0 whitespace-nowrap flex items-center gap-1.5 bg-[#C88A4B] hover:bg-[#B07A3E] text-white text-xs font-bold px-3.5 py-2 rounded-xl transition"
            >
              <User className="w-4 h-4 shrink-0 text-white" />
              <span dir="ltr" translate="no" className="max-w-28 truncate">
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
                className="shrink-0 bg-red-50 hover:bg-red-100 text-red-700 border border-red-200 text-xs font-bold px-2.5 py-2 rounded-xl transition"
              >
           {texts.logout || "Logout"}
              </button>
            )}
            </div>
        </div>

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
