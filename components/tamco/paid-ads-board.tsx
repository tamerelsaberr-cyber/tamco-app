"use client";

import { useState, useEffect } from "react";
import { RegionKey, PaidAd, INITIAL_SHOWROOMS } from "./showrooms-data";
import { ShowroomTourModal } from "./showroom-tour-modal";
import { ShowroomAdCard } from "./showroom-ad-card";
import { AdBookingModal } from "./ad-booking-modal";
import { AdsBoardHeader } from "./ads-board-header";
import { AdsBoardFooter } from "./ads-board-footer";
import { useTamcoLang } from "@/app/TamcoLanguageprovider";
import { translateText } from "@/lib/translate";
export function PaidAdsBoard({ lang: propLang }: { lang?: string }) {
const { lang: contextLang } = useTamcoLang();
const lang = propLang || contextLang;
const dir = lang === "ar" ? "rtl" : "ltr";
  const activeLang = propLang || contextLang || "ar";

  const [adsList, setAdsList] = useState<PaidAd[]>(INITIAL_SHOWROOMS);
  const [regionFilter, setRegionFilter] = useState<RegionKey>("all");
  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tourAd, setTourAd] = useState<PaidAd | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [statusMsg, setStatusMsg] = useState("");
  const [translatedAd, setTranslatedAd] = useState<PaidAd | null>(null);

  useEffect(() => {
    const savedAds = localStorage.getItem("tamco_paid_showrooms");
    if (savedAds) {
      try {
        const parsed = JSON.parse(savedAds);
        if (Array.isArray(parsed) && parsed.length > 0) setAdsList(parsed);
      } catch {}
    }
  }, []);

  const filteredAds = adsList.filter(
    (item) =>
      (regionFilter === "all" || item.region === regionFilter) &&
      (countryFilter === "all" || item.country === countryFilter)
  );
  const displayList = filteredAds.length > 0 ? filteredAds : adsList;

  useEffect(() => {
    setCurrentIndex(0);
  }, [regionFilter, countryFilter]);

  useEffect(() => {
    if (tourAd || bookingOpen || isPaused || displayList.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % displayList.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [displayList.length, tourAd, bookingOpen, isPaused]);

  const safeIndex = currentIndex >= displayList.length ? 0 : currentIndex;
  const currentAd = displayList[safeIndex] || displayList.at(0)!;

  useEffect(() => {
    let isMounted = true;
    if (!currentAd) return;

    if (activeLang === "ar") {
      setTranslatedAd(currentAd);
      return;
    }

    async function translateCurrentAd() {
      const cloned: Record<string, any> = { ...currentAd };
      for (const key of Object.keys(cloned)) {
        if (
          typeof cloned[key] === "string" &&
          key !== "id" &&
          key !== "region" &&
          key !== "country" &&
          !cloned[key].startsWith("http") &&
          !cloned[key].startsWith("/")
        ) {
          cloned[key] = await translateText(cloned[key]);
        }
      }

      if (isMounted) {
        setTranslatedAd(cloned as PaidAd);
      }
    }

    translateCurrentAd();
    return () => {
      isMounted = false;
    };
  }, [currentAd, activeLang, translateText]);
  const isRtl = dir === "rtl";
  const cardLang: "ar" | "en" = activeLang === "ar" ? "ar" : "en";
  const adToRender = translatedAd || currentAd;

  const handleStartLiveFromTour = async (ad: PaidAd) => {
    setStatusMsg("");
    try {
      const piSdk = typeof window !== "undefined" ? (window as any).Pi : null;
      if (piSdk) {
        await piSdk.authenticate(["payments"], () => {});
        await piSdk.createPayment(
          {
            amount: ad.liveFeePi,
            memo: `Tamco Live Tour: ${ad.showroomName}`,
            metadata: { type: "showroom_live_tour", showroomId: ad.id, smartCommission: "30%" },
          },
          {
            onReadyForServerApproval: () => {},
            onReadyForServerCompletion: async (_id: string, txid: string) => {
              const msg = await translateText(`${ad.showroomName} - عقد ذكي 30% (معرّف: ${txid.slice(0, 8)})`);
              setStatusMsg(msg);
              setTourAd(null);
            },
            onCancel: async () => {
              const msg = await translateText("تم إلغاء طلب الجولة المباشرة.");
              setStatusMsg(msg);
            },
            onError: async (err: any) => {
              const msg = await translateText(err?.message || "تعذر بدء الجلسة المباشرة.");
              setStatusMsg(msg);
            },
          }
        );
      } else {
        const msg = await translateText(`${ad.showroomName}: افتح التطبيق داخل Pi Browser لتفعيل الجولة المباشرة.`);
        setStatusMsg(msg);
        setTourAd(null);
      }
    } catch (err: any) {
      const msg = await translateText(err?.message || "تعذر بدء الجلسة المباشرة.");
      setStatusMsg(msg);
    }
  };

  return (
    <>
      <div
        dir={dir}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="h-full bg-gradient-to-br from-[#2C1A0E] via-[#3D2414] to-[#5C3A21] text-white rounded-2xl p-4 border border-[#C88A4B]/50 shadow-md flex flex-col justify-between gap-2"
      >
        <AdsBoardHeader
          count={filteredAds.length}
          countryFilter={countryFilter}
          onCountryChange={setCountryFilter}
          regionFilter={regionFilter}
          onRegionChange={(val) => {
            setRegionFilter(val);
            setCountryFilter("all");
          }}
          isRtl={isRtl}
          onPrev={() => setCurrentIndex((prev) => (prev - 1 + displayList.length) % displayList.length)}
          onNext={() => setCurrentIndex((prev) => (prev + 1) % displayList.length)}
        />

        {adToRender && (
          <ShowroomAdCard
            key={`${activeLang}-${adToRender.id}`}
            ad={adToRender}
            lang={cardLang}
            onSelect={(ad) => setTourAd(ad)}
          />
        )}

        <AdsBoardFooter
          onEnterShowroom={() => adToRender && setTourAd(adToRender)}
          onAddShowroom={() => setBookingOpen(true)}
          statusMsg={statusMsg}
        />
      </div>

      <ShowroomTourModal
        tourAd={tourAd}
        onClose={() => setTourAd(null)}
        onStartLive={handleStartLiveFromTour}
      />

      {bookingOpen && (
        <AdBookingModal
          onClose={() => setBookingOpen(false)}
          onSuccess={async (newAd) => {
            const updated = [newAd, ...adsList];
            setAdsList(updated);
            localStorage.setItem("tamco_paid_showrooms", JSON.stringify(updated));
            setRegionFilter("all");
            setCountryFilter("all");
            setCurrentIndex(0);
            setBookingOpen(false);
            const msg = await translateText("تم حجز إعلان المعرض بنجاح.");
            setStatusMsg(msg);
          }}
        />
      )}
    </>
  );
}
