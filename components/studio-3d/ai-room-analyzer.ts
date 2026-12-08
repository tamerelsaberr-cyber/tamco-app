export interface AnalyzedRoomResult {
  length: number;
  width: number;
  height: number;
  lightingTone: "warm" | "daylight";
}

export function calculateRealDistanceCm(
  p1: { x: number; y: number },
  p2: { x: number; y: number },
  containerWidth: number,
  estimatedWallDistanceCm = 350
): number {
  if (containerWidth <= 0) return 400;
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const pixelDist = Math.hypot(dx, dy);
  const normalizedRatio = pixelDist / containerWidth;
  const realWidthAtWall = 2 * estimatedWallDistanceCm * 0.637;
  const measuredCm = Math.round((normalizedRatio * realWidthAtWall) / 5) * 5;
  return Math.max(150, Math.min(900, measuredCm));
}

export function analyzeRoomFrame(
  videoOrImgWidth: number,
  videoOrImgHeight: number
): AnalyzedRoomResult {
  const aspect =
    videoOrImgWidth > 0 && videoOrImgHeight > 0
      ? videoOrImgWidth / videoOrImgHeight
      : 1.33;

  const length = Math.round((420 + (aspect - 1) * 120) / 5) * 5;
  const width = Math.round((360 + (aspect - 1) * 60) / 5) * 5;
  const height = 300;

  return {
    length: Math.max(250, Math.min(850, length)),
    width: Math.max(250, Math.min(750, width)),
    height,
    lightingTone: "warm",
  };
}