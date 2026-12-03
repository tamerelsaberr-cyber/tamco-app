"use client";

import { useState, useEffect } from "react";
import { Box, Cpu, Timer, Crown, Briefcase, Eye } from "lucide-react";
import { SupportedCurrency } from "../../lib/exchange-engine";
import { getPiClient } from "../../lib/pi-mock";
import { RoomMeasurementsBox, RoomData } from "./room-measurements-box";
import { StudioPlansGrid, STUDIO_PLANS } from "./studio-plans-grid";
import { Interactive3DCanvas } from "../studio-3d/interactive-3d-canvas";
import { AiCameraScanner } from "../studio-3d/ai-camera-scanner";
import { WoodBuilderStudio } from "../studio-3d/wood-builder-studio";
import Link from "next/link";

function detectVisitorCurrency(): SupportedCurrency {
  if (typeof window === "undefined") return "EGP";
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
  const lang = navigator.language || "";
  if (tz.includes("Cairo") || lang.includes("EG")) return "EGP";
  if (tz.includes("Riyadh") || lang.includes("SA")) return "SAR";
  if (tz.includes("Dubai") || lang.includes("AE")) return "AED";
  if (tz.includes("Europe") || lang.includes("DE") || lang.includes("FR")) return "EUR";
  return "EGP";
}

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

  useEffect(() => {
    setLocalCurrency(detectVisitorCurrency());
    if (localStorage.getItem("tamco_3d_pro") === "true") {
      setIsProActive(true);
    }
  }, []);

  const subscribeToStudioPlan = async () => {
    const SERVICE_ID = 363;
    setIsProcessing(true);
    setStatusMessage("");
    try {
      const piClient = getPiClient();
      await piClient.authenticate(["payments"], (p: any) =>
        console.log("Incomplete:", p)
      );

      if (typeof piClient.createSubscription === "function") {
        const res = await piClient.createSubscription({
          serviceId: SERVICE_ID,
          memo: "TAMCO 3D Studio Monthly Subscription",
          metadata: { plan: "monthly_unlimited", app: "tamco" },
        });
        if (res && res.status === "active") {
          localStorage.setItem("tamco_3d_pro", "true");
          setIsProActive(true);
          setIsCanvasOpen(true);
          setStatusMessage("Monthly 3D Studio Pro Subscription Activated.");
        }
      } else {
        await piClient.createPayment(
          {
            amount: 10,
            memo: `TAMCO 3D Studio Monthly (Service #${SERVICE_ID})`,
            metadata: { serviceId: SERVICE_ID, plan: "monthly_unlimited" },
          },
          {
            onReadyForServerApproval: () => {},
            onReadyForServerCompletion: () => {
              localStorage.setItem("tamco_3d_pro", "true");
              setIsProActive(true);
              setIsCanvasOpen(true);
              setStatusMessage("Monthly 3D Studio Pro Subscription Activated.");
            },
            onCancel: () => setStatusMessage("Subscription cancelled."),
            onError: (err: Error) => setStatusMessage(err.message),
          }
        );
      }
    } catch (error: any) {
      setStatusMessage(error?.message || "Subscription failed. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleRequest = async () => {
    const chosenPlan = STUDIO_PLANS[selected];
    if (chosenPlan.type === "subscription") {
      await subscribeToStudioPlan();
      return;
    }
    setIsCanvasOpen(true);
    setStatusMessage(
      `3D Workspace Ready (${savedRoom.length}x${savedRoom.width} cm - ${savedRoom.roomType})`
    );
  };

  return (
    <section id="studio" className="mb-5">
      <div className="flex items-center gap-2 mb-3">
        <Box className="w-5 h-5 text-[#C88A4B]" />
        <h2 className="text-lg font-bold text-[#3D2414]">TAMCO 3D & CAD Design Studio</h2>
        {isProActive && (
          <span
            id="studio-status"
            data-plan="active"
            className="ms-auto flex items-center gap-1 text-xs font-bold bg-emerald-700 text-white px-2.5 py-0.5 rounded-full"
          >
            <Crown className="w-3.5 h-3.5" />
            PRO ACTIVE
          </span>
        )}
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-[#E6DCD3]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <p className="text-xs text-[#6B5344] leading-relaxed">
            Scan your room with AI Camera or enter dimensions to arrange TAMCO furniture in 3D & 2D CAD.
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsCanvasOpen(!isCanvasOpen)}
              className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-lg bg-[#C88A4B] text-white"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{isCanvasOpen ? "Hide 3D Stage" : "Open 3D Stage"}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsDecoratorMode(!isDecoratorMode)}
              className={`flex items-center gap-1 text-[11px] font-bold px-2.5 py-1.5 rounded-lg border transition ${
                isDecoratorMode
                  ? "bg-[#3D2414] text-white border-[#3D2414]"
                  : "bg-[#FAF7F4] text-[#3D2414] border-[#E6DCD3]"
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-[#C88A4B]" />
              <span>Interior Designer Portal</span>
            </button>
          </div>
        </div>

        {isDecoratorMode && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 mb-3 text-xs text-emerald-900">
            <p className="font-bold mb-1">Interior Designer & Architect Partner Mode Active:</p>
            <p className="text-[11px] leading-relaxed">
              • Instant <strong>10% Commission in Pi</strong> on every approved full-room package.<br />
              • Direct export of CAD dimensions & wood specs to Damietta manufacturing workshops.
            </p>
          </div>
        )}

        <div className="flex items-center gap-4 text-xs font-medium text-[#8C6D59] mb-3">
          <span className="flex items-center gap-1">
            <Cpu className="w-4 h-4 text-[#C88A4B]" />
            Smart AI Layout
          </span>
          <span className="flex items-center gap-1">
            <Timer className="w-4 h-4 text-[#C88A4B]" />
            Real-Time 3D/2D Render
          </span>
        </div>

        <AiCameraScanner
          onCaptureDimensions={(dims) => {
            setSavedRoom((prev) => ({
              ...prev,
              length: String(dims.length),
              width: String(dims.width),
              height: String(dims.height),
            }));
            setCameraSnapshot(dims.snapshot);
            setIsCanvasOpen(true);
            setStatusMessage(
              `AI Camera extracted room dimensions: ${dims.length}x${dims.width}x${dims.height} cm`
            );
          }}
        />

        <RoomMeasurementsBox onSave={(data) => setSavedRoom(data)} />

        {isCanvasOpen && (
          <Interactive3DCanvas
            roomLengthCm={Number(savedRoom?.length) || 460}
            roomWidthCm={Number(savedRoom?.width) || 380}
            roomHeightCm={Number(savedRoom?.height) || 300}
            roomType={savedRoom?.roomType || "Living Room"}
            backgroundImage={cameraSnapshot}
            isDecoratorMode={isDecoratorMode}
            onExportDesign={(items, totalPrice) => {
              setStatusMessage(
                `Approved ${items.length} pieces (${totalPrice} Pi). Specs sent to Damietta workshops.`
              );
            }}
          />
        )}
<Link
          href="/studio"
          className="mt-4 w-full py-3.5 px-5 rounded-2xl bg-gradient-to-l from-[#3D2414] to-[#5C3A21] hover:opacity-95 text-amber-100 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg border border-[#C88A4B]"
        >
          <span>افتح استوديو التصميم 3D وورشة التشكيل الخشبي بكامل الشاشة</span>
        </Link>
        <div className="mt-4">
          <StudioPlansGrid
            selected={selected}
            onSelect={setSelected}
            localCurrency={localCurrency}
          />
        </div>

        <button
          type="button"
          onClick={handleRequest}
          disabled={isProcessing}
          className="w-full py-3 rounded-xl bg-[#05C3A2] hover:bg-[#049E8A] disabled:opacity-50 text-white font-bold text-sm transition"
        >
          {isProcessing
            ? "Connecting to Pi Network..."
            : STUDIO_PLANS[selected].type === "subscription"
            ? "Activate Monthly Pro Plan (Service #363)"
            : "Launch 3D Room Planner"}
        </button>

        {statusMessage && (
          <p className="mt-2.5 text-center text-xs font-bold text-[#3D2414] bg-[#FAF7F4] py-2 px-3 rounded-lg border border-[#E6DCD3]">
            {statusMessage}
          </p>
        )}
      </div>
    </section>
  );
}
