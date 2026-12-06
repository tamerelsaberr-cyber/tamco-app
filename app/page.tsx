"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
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
import Link from "next/link";
import { PaymentMethodsSection } from "../components/tamco/payment-methods-section";
import { ManufacturingSection } from "../components/tamco/manufacturing-section";
import { OrdersTracking } from "../components/tamco/orders-tracking";
import { ProfileOrdersSection } from "../components/tamco/profile-orders-section";
import { TamcoAssistant } from "../components/tamco/tamco-assistant";
import { SocialShare } from "../components/tamco/social-share";
import { useTamcoCart } from "../hooks/useTamcoCart";
import { useTamcoPi } from "../hooks/useTamcoPi";

export default function HomePage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const cart = useTamcoCart();
  const pi = useTamcoPi();

  const openStudioPage = () => router.push("/studio");

  const handleTabChange = (tab: string) => {
    if (tab === "studio") {
      router.push("/studio");
      return;
    }
    setActiveTab(tab);
  };

  const handleCartPiCheckout = () => {
    if (cart.totalAmount <= 0) return;
    pi.executePiPayment(
      Number(cart.totalAmount.toFixed(2)),
      `Tamco Store Order (${cart.totalCount} items)`,
      { type: "cart_checkout", items: cart.cartItems.map((i) => i.product.name) },
      () => {
        pi.addNewOrder(cart.cartItems.map((i) => i.product.name).join(", "), "ORD");
        cart.clearCart();
        cart.setIsCartOpen(false);
        setActiveTab("profile");
      }
    );
  };

  const handleUpgradePro = () => {
    pi.executePiPayment(10, "Tamco 3D Studio Pro Subscription", { type: "pro_subscription" }, pi.activatePro);
  };

  const featuredProps: any = {
    selectedCategory,
    searchQuery,
    onAddToCart: cart.addToCart,
    onProductClick: (product: Product) => setSelectedProduct(product),
  };

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#5C3A21] pb-24">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cart.totalCount}
        onOpenCart={() => cart.setIsCartOpen(true)}
        onCartClick={() => cart.setIsCartOpen(true)}
        onSearchClick={() => setActiveTab("catalog")}
        onSelectTab={handleTabChange}
      />

      {pi.piStatus && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 text-center text-sm font-medium text-[#5C3A21]">
          {pi.piStatus}
        </div>
      )}

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 space-y-6">
        {activeTab === "home" && (
          <>
            <PromoBanner />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              <HeroSection onStartStudio={openStudioPage} onOpenStudio={openStudioPage} />
              <PaidAdsBoard />
            </div>
            <div id="products" className="space-y-6">
              <FeaturedProducts {...featuredProps} />
            </div>
            <div id="contracts" className="space-y-6">
              <div className="my-4 flex justify-center">
                <Link
                  href="/smart-contract"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#5C3A21] px-6 py-3 text-sm font-bold text-white shadow-sm hover:opacity-90"
                >
                  <span>فتح عقد التصنيع الذكي</span>
                </Link>
              </div>
              <div id="contacts">
                <PaymentMethodsSection />
                <ManufacturingSection />
                <OrdersTracking />
                <TrustBar />
                <div id="contact" className="space-y-4">
                  <ContactComplaints />
                  <SocialShare />
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === "catalog" && (
          <div className="pt-2 space-y-6">
            <FeaturedProducts {...featuredProps} />
          </div>
        )}

        {activeTab === "favorites" && (
          <div className="max-w-5xl mx-auto py-4">
            <FeaturedProducts {...featuredProps} />
          </div>
        )}

        {activeTab === "profile" && (
          <ProfileOrdersSection
            orders={pi.orders}
            cartCount={cart.totalCount}
            totalCartAmount={cart.totalAmount}
            onCheckoutCart={handleCartPiCheckout}
          />
        )}
      </main>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={cart.addToCart}
      />
      <CartModal
        isOpen={cart.isCartOpen}
        items={cart.cartItems.map((i) => ({ ...i.product, qty: i.quantity }))}
        onClose={() => cart.setIsCartOpen(false)}
        onUpdateQty={cart.updateQty}
        onRemove={cart.removeFromCart}
      />
      <TamcoAssistant />
      <BottomNav active={activeTab} onTabChange={handleTabChange} />
    </div>
  );
}