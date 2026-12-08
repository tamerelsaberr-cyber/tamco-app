"use client";

import React, { useState } from "react";
import { Header } from "../components/tamco/header";
import { PromoBanner } from "../components/tamco/promo-banner";
import { HeroSection } from "../components/tamco/hero-section";
import { FeaturedProducts, Product } from "../components/tamco/featured-products";
import { ProductDetailModal } from "../components/tamco/product-detail-modal";
import { CartModal } from "../components/tamco/cart-modal";
import { BottomNav } from "../components/tamco/bottom-nav";
import { PaidAdsBoard } from "../components/tamco/paid-ads-board";
import { TrustBar } from "../components/tamco/trust-bar";
import { ContactComplaints } from "../components/tamco/contact-complaints";
import { ManufacturingSection } from "../components/tamco/manufacturing-section";
import { ProfileOrdersSection } from "../components/tamco/profile-orders-section";
import { TamcoAssistant } from "../components/tamco/tamco-assistant";
import { SocialShare } from "../components/tamco/social-share";
import { StudioPlansGrid, STUDIO_PLANS } from "../components/tamco/studio-plans-grid";
import { useTamcoCart } from "../hooks/useTamcoCart";
import { useTamcoPi } from "../hooks/useTamcoPi";
import { useTamcoNavigation } from "../hooks/use-tamco-navigation";
import { usePiAuth } from "../contexts/pi-auth-context";
import { CncHeroBanner } from "../components/cnc/cnc-hero-banner";
import { StudioPlansBanner } from "../components/tamco/studio-plans-banner";
export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<number>(1);

  const nav = useTamcoNavigation();
  const cart = useTamcoCart();
  const pi = useTamcoPi();
  const { isAuthenticated, username, verifyPiAccount, logoutPiAccount } = usePiAuth();

  const handleCartCheckout = () => {
    if (cart.totalAmount <= 0) return;
    const itemNames = cart.cartItems.map((i) => i.product.name);

    if (!isAuthenticated) {
      pi.addNewOrder(itemNames.join(", "), "CASH");
      cart.clearCart();
      cart.setIsCartOpen(false);
      nav.setActiveTab("profile");
      return;
    }

    pi.executePiPayment(
      Number(cart.totalAmount.toFixed(2)),
      `Tamco Store Order (${cart.totalCount} items)`,
      { type: "cart_checkout", items: itemNames },
      () => {
        pi.addNewOrder(itemNames.join(", "), "ORD");
        cart.clearCart();
        cart.setIsCartOpen(false);
        nav.setActiveTab("profile");
      }
    );
  };
const openSmartContractWithPlan = (planIndex: number) => {
    setSelectedPlan(planIndex);
    const plan = STUDIO_PLANS[planIndex] || STUDIO_PLANS[0];
    // الانتقال لصفحة العقد الذكي مع تمرير اسم الباقة والسعر
    window.location.href = `/smart-contract?plan=${encodeURIComponent(plan.id)}&price=${plan.pricePer}`;
  };
  const featuredProps: any = {
    selectedCategory: nav.selectedCategory,
    searchQuery,
    isPiMember: isAuthenticated,
    onAddToCart: cart.addToCart,
    onProductClick: (product: Product) => setSelectedProduct(product),
  };

  const activePlanObj = STUDIO_PLANS[selectedPlan] || STUDIO_PLANS[0];

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#5C3A21] pb-24">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cart.totalCount}
        onOpenCart={() => cart.setIsCartOpen(true)}
        onCartClick={() => cart.setIsCartOpen(true)}
        onSearchClick={() => nav.setActiveTab("catalog")}
        onSelectTab={nav.handleTabChange}
      />

      <div className="bg-[#FAF7F2] border-b border-[#D8C7B4] px-4 py-2 text-xs flex flex-wrap justify-between items-center max-w-7xl mx-auto">
        {isAuthenticated ? (
          <>
            <span className="font-bold text-[#065439]">
              🛡️ مرحباً {username} • أنت تتصفح الآن بنظام أعضاء شبكة Pi المعتمد
            </span>
            <button type="button" onClick={logoutPiAccount} className="text-red-700 font-bold hover:underline cursor-pointer">
              الخروج لوضع العميل الخارجي (كاش)
            </button>
          </>
        ) : (
          <>
            <span className="font-bold text-[#3D2414]">
              🏢 وضع التعاقد المباشر والمعارض (الأسعار النقدية بالجنيه والعملات اليومية)
            </span>
            <button type="button" onClick={() => verifyPiAccount()} className="px-3 py-1 bg-[#065439] text-white font-bold rounded hover:bg-[#086e4b] transition cursor-pointer">
              التحقق بحساب Pi للدخول لبوابة الأعضاء
            </button>
          </>
        )}
      </div>

      {isAuthenticated && pi.piStatus && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 text-center text-sm font-medium text-[#5C3A21]">
          {pi.piStatus}
        </div>
      )}

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 space-y-6">
        {nav.activeTab === "home" && (
          <>
            <PromoBanner />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              <HeroSection onStartStudio={nav.openStudioPage} onOpenStudio={nav.openStudioPage} />
              <PaidAdsBoard {...({ selected: nav.selectedCategory, onSelect: nav.setSelectedCategory, hasCurrency: isAuthenticated } as any)} />
            </div>

            <div id="products" className="space-y-6">
              <FeaturedProducts {...featuredProps} />
            </div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
  <StudioPlansBanner selectedPlan={selectedPlan} onSelectPlan={openSmartContractWithPlan} isAuthenticated={isAuthenticated} />
  <CncHeroBanner onOpenCncPage={nav.openCncPage} isPiMember={isAuthenticated} />
</div>
            
            
            <div id="contracts" className="space-y-6">
              <ManufacturingSection />
              <TrustBar />
              <div id="contact" className="space-y-4">
                <ContactComplaints />
                <SocialShare />
              </div>
            </div>
          </>
        )}

        {nav.activeTab === "catalog" && (
          <div className="pt-2 space-y-4">
            <div className="flex items-center justify-between bg-white px-4 py-2 rounded-xl border border-[#E6DCD3]">
              <span className="text-xs font-bold text-[#3D2414]">
                القسم المعروض: {nav.selectedCategory === "all" ? "جميع المنتجات" : nav.selectedCategory}
              </span>
              <button type="button" onClick={nav.resetToHome} className="text-xs font-bold text-[#05C3A2] hover:underline">
                العودة للرئيسية
              </button>
            </div>
            <FeaturedProducts {...featuredProps} />
          </div>
        )}

        {nav.activeTab === "favorites" && (
          <div className="max-w-5xl mx-auto py-4">
            <FeaturedProducts {...featuredProps} />
          </div>
        )}

        {nav.activeTab === "profile" && (
          <ProfileOrdersSection
            orders={pi.orders}
            cartCount={cart.totalCount}
            totalCartAmount={cart.totalAmount}
            onCheckoutCart={handleCartCheckout}
          />
        )}
      </main>

      <ProductDetailModal
        {...({
          product: selectedProduct,
          onClose: () => setSelectedProduct(null),
          onAddToCart: cart.addToCart,
          isPiMember: isAuthenticated,
        } as any)}
      />
      <CartModal
        {...({
          isOpen: cart.isCartOpen,
          items: cart.cartItems.map((i) => ({ ...i.product, qty: i.quantity })),
          onClose: () => cart.setIsCartOpen(false),
          onUpdateQty: cart.updateQty,
          onRemove: cart.removeFromCart,
          hasCurrency: isAuthenticated,
        } as any)}
      />
      <TamcoAssistant />
      <BottomNav active={nav.activeTab} onTabChange={nav.handleTabChange} />
    </div>
  );
}