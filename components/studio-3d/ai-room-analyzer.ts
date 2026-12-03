export interface AnalyzedRoomResult {
  length: number;
  width: number;
  height: number;
  lightingTone: "warm" | "daylight";
}

export function analyzeRoomFrame(
  videoOrImgWidth: number,
  videoOrImgHeight: number
): AnalyzedRoomResult {
  const aspect = videoOrImgWidth > 0 && videoOrImgHeight > 0
    ? videoOrImgWidth / videoOrImgHeight
    : 1.33;

  const length = Math.round(420 + (aspect - 1) * 120);
  const width = Math.round(360 + (aspect - 1) * 60);
  const height = 300;

  return {
    length: Math.max(300, Math.min(750, length)),
    width: Math.max(280, Math.min(650, width)),
    height,
    lightingTone: "warm",
  };
}
