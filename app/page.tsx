"use client";

import React, { useState, useEffect } from "react";
import { Header } from "../components/tamco/header";
import { PromoBanner } from "../components/tamco/promo-banner";
import { HeroSection } from "../components/tamco/hero-section";

import { FeaturedProducts, Product } from "../components/tamco/featured-products";
import { DesignStudioSection } from "../components/tamco/design-studio-section";
import { ProductDetailModal } from "../components/tamco/product-detail-modal";
import { CartModal } from "../components/tamco/cart-modal";
import { BottomNav } from "../components/tamco/bottom-nav";
import { PaidAdsBoard } from "../components/tamco/paid-ads-board";
import { TrustBar } from "../components/tamco/trust-bar";
import { ContactComplaints } from "../components/tamco/contact-complaints";
import { SmartContractSection } from "../components/tamco/smart-contract-section";
import { PaymentMethodsSection } from "../components/tamco/payment-methods-section";
import { ManufacturingSection } from "../components/tamco/manufacturing-section";
import { OrdersTracking } from "../components/tamco/orders-tracking";
import { ProfileOrdersSection } from "../components/tamco/profile-orders-section";
import { TamcoAssistant } from "../components/tamco/tamco-assistant";
import { SocialShare } from "../components/tamco/social-share";
import { OrderTrackingItem, TRACKING_STAGES, INITIAL_ORDERS } from "./tamcoData";
import { getPiClient } from "../lib/pi-mock";

interface CartItem {
  product: Product;
  quantity: number;
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orders, setOrders] = useState<OrderTrackingItem[]>(INITIAL_ORDERS);
  const [isPro, setIsPro] = useState<boolean>(false);
  const [piStatus, setPiStatus] = useState<string>("");

  useEffect(() => {
    if (localStorage.getItem("tamco_pro") === "true") {
      setIsPro(true);
    }
    const savedOrders = localStorage.getItem("tamco_orders");
    if (savedOrders) {
      try {
        setOrders(JSON.parse(savedOrders));
      } catch {}
    }
  }, []);

  const openStudioFromTop = () => {
    setActiveTab("studio");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSelectCategory = (catId: string) => {
    setSelectedCategory(catId);
    setActiveTab("catalog");
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const addNewOrder = (productName: string, prefix = "ORD") => {
    const newOrder: any = {
      id: `${prefix}-${Date.now().toString().slice(-4)}`,
      productName,
      stageIndex: 0,
      status: TRACKING_STAGES.at ? TRACKING_STAGES.at(0) : "Design Review",
      updatedAt: new Date().toISOString().split("T").at(0),
    };
    const updatedOrders = [newOrder, ...orders];
    setOrders(updatedOrders);
    localStorage.setItem("tamco_orders", JSON.stringify(updatedOrders));
  };

  const executePiPayment = async (
    amount: number,
    memo: string,
    metadata: Record<string, any>,
    onSuccess: () => void
  ) => {
    const piClient = getPiClient();

    try {
      piClient.init({ version: "2.0", sandbox: true });
      setPiStatus("Connecting to Pi Wallet...");

      await piClient.authenticate(
        ["payments"],
        async (incompletePayment: any) => {
          await fetch("/api/pi/complete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              paymentId: incompletePayment.identifier,
              txid: incompletePayment.transaction?.txid || "",
            }),
          });
        }
      );

      piClient.createPayment(
        { amount, memo, metadata },
        {
          onReadyForServerApproval: async (paymentId: string) => {
            setPiStatus("Approving transaction...");
            await fetch("/api/pi/approve", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId }),
            });
          },
          onReadyForServerCompletion: async (
            paymentId: string,
            txid: string
          ) => {
            setPiStatus("Completing transaction...");
            await fetch("/api/pi/complete", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ paymentId, txid }),
            });
            setPiStatus("Transaction completed successfully!");
            onSuccess();
          },
          onCancel: () => setPiStatus("Transaction cancelled."),
          onError: (error: Error) =>
            setPiStatus(`Transaction error: ${error.message}`),
        }
      );
    } catch (err: any) {
      setPiStatus(`Authentication error: ${err?.message || "Unknown error"}`);
    }
  };
  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: number, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveFromCart = (productId: number) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  };

  const totalCartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);
  const totalCartAmount = cartItems.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );

  const handleCartPiCheckout = () => {
    if (totalCartAmount <= 0) return;
    executePiPayment(
      Number(totalCartAmount.toFixed(2)),
      `Tamco Store Order (${totalCartCount} items)`,
      { type: "cart_checkout", items: cartItems.map((i) => i.product.name) },
      () => {
        addNewOrder(
          cartItems.map((i) => i.product.name).join(", "),
          "ORD"
        );
        setCartItems([]);
        setIsCartOpen(false);
        setActiveTab("profile");
      }
    );
  };

  const handleUpgradePro = () => {
    executePiPayment(
      10,
      "Tamco 3D Studio Pro Subscription",
      { type: "pro_subscription" },
      () => {
        setIsPro(true);
        localStorage.setItem("tamco_pro", "true");
      }
    );
  };

  const heroProps: any = {
    onStartStudio: openStudioFromTop,
    onOpenStudio: openStudioFromTop,
  };

  const categoriesProps: any = {
    selectedCategory,
    onSelectCategory: handleSelectCategory,
  };

  const featuredProps: any = {
    selectedCategory,
    searchQuery,
    onAddToCart: handleAddToCart,
    onProductClick: (product: Product) => setSelectedProduct(product),
  };

  return (
    <div className="min-h-screen bg-[#F9F6F0] text-[#5C3A21] pb-24">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onCartClick={() => setIsCartOpen(true)}
        onSearchClick={() => setActiveTab("catalog")}
        onSelectTab={(tab) => setActiveTab(tab)}
      />

      {piStatus && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 text-center text-sm font-medium text-[#5C3A21]">
          {piStatus}
        </div>
      )}

      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-4 space-y-6">
        {activeTab === "home" && (
          <>
            <PromoBanner />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
              <HeroSection {...heroProps} />
              <PaidAdsBoard />
            </div>

            <div id="products" className="space-y-6">
              
              <FeaturedProducts {...featuredProps} />
            </div>

            <div id="studio" className="space-y-6">
              <DesignStudioSection />
              <SmartContractSection
                isPro={isPro}
                onUpgradePro={handleUpgradePro}
                onExecutePayment={executePiPayment}
                onOrderCreated={(name) => addNewOrder(name, "CNT")}
              />
            </div>

            <PaymentMethodsSection />
            <ManufacturingSection />
            <OrdersTracking />
            <TrustBar />

            <div id="contact" className="space-y-4">
              <ContactComplaints />
              <SocialShare />
            </div>
          </>
        )}

        {activeTab === "catalog" && (
          <div className="pt-2 space-y-6">
            
            <FeaturedProducts {...featuredProps} />
          </div>
        )}

        {activeTab === "studio" && (
          <div className="space-y-6">
            <DesignStudioSection />
            <SmartContractSection
              isPro={isPro}
              onUpgradePro={handleUpgradePro}
              onExecutePayment={executePiPayment}
              onOrderCreated={(name) => addNewOrder(name, "CNT")}
            />
          </div>
        )}

        {activeTab === "favorites" && (
          <div className="max-w-5xl mx-auto py-4">
            <FeaturedProducts {...featuredProps} />
          </div>
        )}

        {activeTab === "profile" && (
          <ProfileOrdersSection
            orders={orders}
            cartCount={totalCartCount}
            totalCartAmount={totalCartAmount}
            onCheckoutCart={handleCartPiCheckout}
          />
        )}
      </main>

      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />
      <CartModal
        isOpen={isCartOpen}
        items={cartItems.map((i) => ({ ...i.product, qty: i.quantity }))}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
      />

      <TamcoAssistant />
      <BottomNav active={activeTab} onTabChange={(tab) => setActiveTab(tab)} />
    </div>
  );
}

