"use client";

import { useState, useEffect } from "react";
import { Upload, Ruler, CheckCircle2, Image as ImageIcon } from "lucide-react";

export interface RoomData {
  length: string;
  width: string;
  height: string;
  roomType: string;
  previewUrl: string | null;
}

export function RoomMeasurementsBox({ onSave }: { onSave?: (data: RoomData) => void }) {
  const [roomData, setRoomData] = useState<RoomData>({
    length: "",
    width: "",
    height: "300",
    roomType: "غرفة نوم ماستر",
    previewUrl: null,
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("tamco_room_measurements");
    if (stored) {
      try {
        setRoomData(JSON.parse(stored));
      } catch {}
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setRoomData((prev) => ({ ...prev, previewUrl: url }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem("tamco_room_measurements", JSON.stringify(roomData));
    setSaved(true);
    if (onSave) onSave(roomData);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="bg-[#FAF7F4] border border-[#E6DCD3] rounded-xl p-3.5 mb-4">
      <div className="flex items-center justify-between mb-3">
        <span className="flex items-center gap-1.5 text-sm font-bold text-[#3D2414]">
          <Ruler className="w-4 h-4 text-[#C88A4B]" />
          أبعاد الغرفة ومخطط الأرضية
        </span>
        <select
          value={roomData.roomType}
          onChange={(e) => setRoomData({ ...roomData, roomType: e.target.value })}
          className="text-xs bg-white border border-[#E6DCD3] rounded-lg px-2 py-1 text-[#3D2414]"
        >
          <option value="غرفة نوم ماستر">غرفة نوم ماستر</option>
          <option value="سفرة وصالون">سفرة وصالون</option>
          <option value="غرفة معيشة">غرفة معيشة</option>
          <option value="غرفة أطفال">غرفة أطفال</option>
        </select>
      </div>

      <div className="grid grid-cols-3 gap-2 mb-3">
        <div>
          <label className="block text-[11px] text-[#6B5344] mb-1">الطول (سم)</label>
          <input
            type="number"
            dir="ltr"
            placeholder="450"
            value={roomData.length}
            onChange={(e) => setRoomData({ ...roomData, length: e.target.value })}
            className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#6B5344] mb-1">العرض (سم)</label>
          <input
            type="number"
            dir="ltr"
            placeholder="400"
            value={roomData.width}
            onChange={(e) => setRoomData({ ...roomData, width: e.target.value })}
            className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]"
          />
        </div>
        <div>
          <label className="block text-[11px] text-[#6B5344] mb-1">الارتفاع (سم)</label>
          <input
            type="text"
            inputMode="numeric"
            dir="ltr"
            lang="en"
            style={{ fontFamily: "Arial, sans-serif" }}
            placeholder="300"
            value={roomData.height}
            onChange={(e) => setRoomData({ ...roomData, height: e.target.value })}
            className="w-full bg-white border border-[#E6DCD3] rounded-lg px-2.5 py-1.5 text-xs text-[#3D2414]"
          />
        </div>
      </div>

      <div className="relative rounded-xl overflow-hidden bg-[#2C1810] aspect-video max-h-64 flex items-center justify-center mb-3">
        {roomData.previewUrl ? (
          <img
            src={roomData.previewUrl}
            alt="معاينة مخطط الغرفة"
            className="w-full h-full object-contain"
          />
        ) : (
          <div className="text-center text-white/80 p-3">
            <ImageIcon className="w-6 h-6 mx-auto mb-1 text-[#C88A4B]" />
            <p className="text-xs font-medium">ارفع صورة الغرفة أو مخطط الأرضية</p>
          </div>
        )}

        <label className="absolute bottom-2.5 right-2.5 cursor-pointer bg-[#C88A4B] hover:bg-[#b5783a] text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow">
          <Upload className="w-3.5 h-3.5" />
          <span>{roomData.previewUrl ? "تغيير الصورة" : "رفع صورة / مخطط"}</span>
          <input
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
        </label>
      </div>

      <button
        type="button"
        onClick={handleSave}
        disabled={!roomData.length || !roomData.width}
        className="w-full py-2 rounded-lg text-xs font-bold bg-[#3D2414] text-white hover:bg-[#2C1810] disabled:opacity-40 flex items-center justify-center gap-1.5 transition"
      >
        {saved ? (
          <>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>تم حفظ الأبعاد وربطها بالمساعد الذكي</span>
          </>
        ) : (
          <span>حفظ أبعاد الغرفة وتوليد التوزيع</span>
        )}
      </button>
    </div>
  );
}
