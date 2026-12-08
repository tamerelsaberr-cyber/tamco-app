"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function useTamcoNavigation() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<string>("home");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const openStudioPage = () => router.push("/studio");
  const openCncPage = () => router.push("/cnc");

  const scrollToSection = (sectionId: string) => {
    setActiveTab("home");
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleTabChange = (tab: string) => {
    if (tab === "studio") {
      router.push("/studio");
      return;
    }
    if (tab === "cnc") {
      router.push("/cnc");
      return;
    }
    if (tab === "products") {
      setSelectedCategory("all");
      scrollToSection("products");
      return;
    }
    if (tab === "contact" || tab === "contacts") {
      scrollToSection("contact");
      return;
    }
    if (tab === "contracts") {
      scrollToSection("contracts");
      return;
    }
    if (["home", "catalog", "favorites", "profile"].includes(tab)) {
      if (tab === "home") setSelectedCategory("all");
      setActiveTab(tab);
      return;
    }

    setSelectedCategory(tab);
    setActiveTab("catalog");
  };

  const resetToHome = () => {
    setSelectedCategory("all");
    setActiveTab("home");
  };

  return {
    activeTab,
    setActiveTab,
    selectedCategory,
    setSelectedCategory,
    openStudioPage,
    openCncPage,
    handleTabChange,
    resetToHome,
  };
}