"use client";

import { useState, useEffect } from "react";
import { SupportedCurrency } from "../../lib/exchange-engine";
import { getPiClient } from "../../lib/pi-mock";
import { RoomData } from "./room-measurements-box";
import { STUDIO_PLANS } from "./studio-plans-grid";
import { Interactive3DCanvas } from "../studio-3d/interactive-3d-canvas";
import { StudioHeader } from "./studio-header";
import { StudioRightTools } from "./studio-right-tools";
import { StudioLeftPlans } from "./studio-left-plans";

export function DesignStudioSection() {
  const [selected, setSelected] = useState(0);
  const [isProActive, setIsProActive] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [localCurrency, setLocalCurrency] = useState<SupportedCurrency>("EGP");
  const [isDecoratorMode, setIsDecoratorMode] = useState(false);
  const [isCanvasOpen, setIsCanvasOpen] = useState(true);
  const [cameraSnapshot, setCameraSnapshot] = useState<string | null>(null);
  const [savedRoom, setSavedRoom] = useState<RoomData | null>(null);
  const [showRightSidebar, setShowRightSidebar] = useState(true);
  const [showLeftSidebar, setShowLeftSidebar] = useState(true);

  useEffect(() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    if (tz.includes("Riyadh")) setLocalCurrency("SAR");
    else if (tz.includes("Dubai")) setLocalCurrency("AED");
    if (localStorage.getItem("tamco_3d_pro") === "true") setIsProActive(true);
  }, []);

  const handleLaunch = async () => {
    if (STUDIO_PLANS[selected].type === "subscription") {
      setIsProcessing(true);
      try {
        const piClient = getPiClient();
        await piClient.authenticate(["payments"], () => {});
        localStorage.setItem("tamco_3d_pro", "true");
        setIsProActive(true);
        setStatusMessage("Monthly 3D Studio Pro Activated.");
      } catch (e: any) {
        setStatusMessage(e?.message || "Subscription failed.");
      } finally {
        setIsProcessing(false);
      }
      return;
    }
    setIsCanvasOpen(true);
    setStatusMessage(`3D Workspace Ready (${savedRoom?.length || 460}x${savedRoom?.width || 380} cm)`);
  };

  const centerCols =
    showRightSidebar && showLeftSidebar
      ? "lg:col-span-6"
      : showRightSidebar || showLeftSidebar
      ? "lg:col-span-9"
      : "lg:col-span-12";

  return (
    <section id="studio" className="mb-5 w-full">
      <StudioHeader
        isProActive={isProActive}
        isCanvasOpen={isCanvasOpen}
        setIsCanvasOpen={setIsCanvasOpen}
        isDecoratorMode={isDecoratorMode}
        setIsDecoratorMode={setIsDecoratorMode}
        showRightSidebar={showRightSidebar}
        setShowRightSidebar={setShowRightSidebar}
        showLeftSidebar={showLeftSidebar}
        setShowLeftSidebar={setShowLeftSidebar}
      />

      <div className="bg-[#FAF7F4] rounded-b-2xl p-2 border border-t-0 border-[#E6DCD3] grid grid-cols-1 lg:grid-cols-12 gap-2 min-h-[650px]">
        {showRightSidebar && (
          <StudioRightTools
            isDecoratorMode={isDecoratorMode}
            onSaveRoom={setSavedRoom}
            onCameraCapture={(dims) => {
              setSavedRoom((prev) => ({ ...prev, ...dims }));
              setCameraSnapshot(dims.snapshot);
              setIsCanvasOpen(true);
            }}
          />
        )}

        <main className={`${centerCols} bg-white rounded-xl border border-[#E6DCD3] overflow-hidden flex flex-col min-h-[550px]`}>
          {isCanvasOpen ? (
            <Interactive3DCanvas
              roomLengthCm={Number(savedRoom?.length) || 460}
              roomWidthCm={Number(savedRoom?.width) || 380}
              roomHeightCm={Number(savedRoom?.height) || 300}
              roomType={savedRoom?.roomType || "Living Room"}
              backgroundImage={cameraSnapshot}
              isDecoratorMode={isDecoratorMode}
              onExportDesign={(items, price) =>
                setStatusMessage(`Approved ${items.length} pieces (${price} Pi).`)
              }
            />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
              <p className="text-sm font-bold text-[#3D2414]">شاشة العرض مخفية</p>
              <button
                type="button"
                onClick={() => setIsCanvasOpen(true)}
                className="mt-3 px-4 py-2 rounded-lg bg-[#C88A4B] text-white text-xs font-bold"
              >
                إظهار شاشة العرض 3D
              </button>
            </div>
          )}
          {statusMessage && (
            <div className="bg-[#FAF7F4] border-t border-[#E6DCD3] px-3 py-1.5 text-center text-xs font-bold text-[#3D2414]">
              {statusMessage}
            </div>
          )}
        </main>

        {showLeftSidebar && (
          <StudioLeftPlans
            selected={selected}
            onSelect={setSelected}
            localCurrency={localCurrency}
            isProcessing={isProcessing}
            onLaunch={handleLaunch}
          />
        )}
      </div>
    </section>
  );
}