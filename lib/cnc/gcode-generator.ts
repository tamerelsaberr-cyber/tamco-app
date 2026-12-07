import { WoodType, RouterBitType, ROUTER_BITS } from "./cnc-types";

export function generateCncGCode(params: {
  title: string;
  widthMm: number;
  heightMm: number;
  depthMm: number;
  wood: WoodType;
  bit: RouterBitType;
}): string {
  const { title, widthMm, heightMm, depthMm, wood, bit } = params;
  const bitSpec = ROUTER_BITS[bit];
  const stepDown = 4;
  const passes = Math.max(1, Math.ceil(depthMm / stepDown));

  const lines: string[] = [
    `(TAMCO CNC STUDIO - GENERATED G-CODE)`,
    `(Design: ${title})`,
    `(Wood: ${wood.toUpperCase()} | Bit: ${bitSpec.id})`,
    `(Dimensions: ${widthMm}x${heightMm}x${depthMm} mm)`,
    `G21 ; Set units to millimeters`,
    `G90 ; Absolute positioning`,
    `G00 Z15.000 ; Safe Z height`,
    `M03 S18000 ; Start Spindle at 18000 RPM`,
    `G04 P2.0 ; Dwell 2 seconds`,
  ];

  for (let p = 1; p <= passes; p++) {
    const currentZ = -Math.min(depthMm, p * stepDown);
    lines.push(`(Pass ${p} of ${passes} - Depth ${currentZ}mm)`);
    lines.push(`G00 X10.000 Y10.000`);
    lines.push(`G01 Z${currentZ.toFixed(3)} F${Math.round(bitSpec.feedRateMmPerMin * 0.4)}`);
    lines.push(`G01 X${(widthMm - 10).toFixed(3)} Y10.000 F${bitSpec.feedRateMmPerMin}`);
    lines.push(`G01 X${(widthMm - 10).toFixed(3)} Y${(heightMm - 10).toFixed(3)}`);
    lines.push(`G01 X10.000 Y${(heightMm - 10).toFixed(3)}`);
    lines.push(`G01 X10.000 Y10.000`);
    lines.push(`G00 Z10.000`);
  }

  lines.push(`G00 Z25.000 ; Retract to safe height`);
  lines.push(`M05 ; Stop Spindle`);
  lines.push(`G00 X0.000 Y0.000 ; Return to Home`);
  lines.push(`M30 ; End of Program`);

  return lines.join("\n");
}