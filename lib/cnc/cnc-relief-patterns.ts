export function computeDesignReliefHeight(params: {
  designId: string;
  category: string;
  nx: number;
  ny: number;
  aspect?: number;
  reliefScale: number;
}): number {
  const { designId, nx, ny, aspect = 1, reliefScale } = params;

  const ax = aspect >= 1 ? nx * aspect : nx;
  const ay = aspect < 1 ? ny / aspect : ny;
  const r = Math.sqrt(ax * ax + ay * ay);
  const angle = Math.atan2(ay, ax);
  const edgeX = Math.abs(nx);
  const edgeY = Math.abs(ny);

  // إطار خارجي نظيف لجميع الألواح
  if (edgeX > 0.95 || edgeY > 0.95) return 0.15 * reliefScale;
  if (edgeX > 0.90 || edgeY > 0.90) return 0.85 * reliefScale;
  if (edgeX > 0.87 || edgeY > 0.87) return 0.20 * reliefScale;

  switch (designId) {
    // 1. تاج سرير أويمة دمياطي ملكي (قوس علوي + زهرة مركزية)
    case "cnc-01": {
      const arch = Math.exp(-Math.pow(ax * 1.2, 2)) * Math.max(0, Math.cos(ay * 2.0)) * 0.8;
      const flower = Math.abs(Math.cos(angle * 6)) * Math.exp(-r * 2.8) * 1.2;
      return Math.max(0.05, (arch + flower) * reliefScale);
    }

    // 2. حشوة باب أرابيسك هندسي إسلامي (شبكة سداسية متداخلة)
    case "cnc-02": {
      const s = 8.5;
      const g1 = Math.abs(Math.cos(ax * s) * Math.cos(ay * s));
      const g2 = Math.abs(Math.cos((ax + ay) * s * 0.707) * Math.cos((ax - ay) * s * 0.707));
      return (Math.max(g1, g2) > 0.58 ? 0.95 : 0.08) * reliefScale;
    }

    // 3. برفان مودرن خطوط موجية 3D
    case "cnc-03": {
      const wave = Math.sin(ax * 11 + Math.sin(ay * 3.8) * 2.2) * 0.5 + 0.5;
      return Math.max(0.05, Math.pow(wave, 1.5) * 0.95 * reliefScale);
    }

    // 4. ضلفة باب شقة كلاسيك (حشوتان علوية وسفلية متدرجتان)
    case "cnc-04": {
      const topPanel = ny > 0.08 && ny < 0.78 && edgeX < 0.72;
      const botPanel = ny < -0.08 && ny > -0.78 && edgeX < 0.72;
      const innerTop = ny > 0.18 && ny < 0.68 && edgeX < 0.52;
      const innerBot = ny < -0.18 && ny > -0.68 && edgeX < 0.52;
      const h = (topPanel || botPanel ? 0.55 : 0.12) + (innerTop || innerBot ? 0.45 : 0);
      return h * reliefScale;
    }

    // 5. برواز مراية كلاسيك (حلية داخلية + وردات أركان)
    case "cnc-05": {
      const molding = (edgeX > 0.76 && edgeX < 0.82) || (edgeY > 0.76 && edgeY < 0.82) ? 0.85 : 0.1;
      const corner = Math.exp(-((edgeX - 0.81) ** 2 + (edgeY - 0.81) ** 2) * 160) * 1.1;
      return Math.max(molding, corner) * reliefScale;
    }

    // 6. ظهر سرير كابوتنيه مع إطار أويمة (تنجيد ماسي)
    case "cnc-06": {
      const d1 = Math.abs(Math.sin((ax + ay) * 6));
      const d2 = Math.abs(Math.sin((ax - ay) * 6));
      return Math.max(0.05, Math.pow(d1 * d2, 0.4) * 1.05 * reliefScale);
    }

    // 7. قرصة ترابيزة سفرة أويمة (إطار بيضاوي محفور + حلية أركان)
    case "cnc-07": {
      const ovalDist = Math.sqrt((nx * 1.15) ** 2 + (ny * 1.15) ** 2);
      const ovalRing = Math.abs(ovalDist - 0.65) < 0.06 ? 0.95 : 0.15;
      const cornerScroll = Math.sin(ax * 14) * Math.sin(ay * 14) * (ovalDist > 0.72 ? 0.65 : 0);
      return Math.max(0.08, (ovalRing + Math.abs(cornerScroll)) * reliefScale);
    }

    // 8. لوحة جدارية نجمة إسلامية مفرغة (نجمة ثمانية كبيرة في المنتصف)
    case "cnc-08": {
      const starRays = Math.abs(Math.cos(angle * 8)) * 0.45 + 0.55;
      const starShape = r < 0.78 * starRays ? 0.95 : 0.06;
      const innerStar = r < 0.35 * Math.abs(Math.sin(angle * 8) * 0.5 + 0.5) ? 0.12 : starShape;
      return innerStar * reliefScale;
    }

    // 9. تجليد حائط مودرن شرائح متداخلة
    case "cnc-09": {
      const slats = Math.abs(Math.sin(ax * 20)) > 0.35 ? 0.85 : 0.1;
      const wave = (Math.sin(ay * 3.5 + ax * 2.5) * 0.5 + 0.5) * 0.35;
      return (slats * 0.7 + wave) * reliefScale;
    }

    // 10. باب غرفة مودرن خطوط هندسية أفقية ومائلة
    case "cnc-10": {
      const stripes = Math.abs(Math.sin(ny * 16)) > 0.85 ? 0.8 : 0.12;
      const diag = Math.abs(ax - ny * 0.35) < 0.09 ? 0.9 : stripes;
      return diag * reliefScale;
    }

    // 11. كرنيشة سقف كلاسيك زخرفة فرنسية (أسنان متكررة وحليات)
    case "cnc-11": {
      const dentils = ny > 0.25 && ny < 0.65 && Math.sin(ax * 18) > 0 ? 0.9 : 0.15;
      const ridge = Math.abs(ny + 0.3) < 0.12 ? 0.85 : dentils;
      return ridge * reliefScale;
    }

    // 12. ظهر سرير مودرن إضاءة مخفية (شرائح عرضية مستمرة مع مجرى إضاءة)
    case "cnc-12": {
      const groove = Math.abs(Math.abs(ny) - 0.55) < 0.06 ? 0.05 : 0.85;
      const verticalRibs = Math.abs(Math.sin(ax * 15)) * 0.25;
      return Math.max(0.05, (groove - verticalRibs) * reliefScale);
    }

    default:
      return 0.2 * reliefScale;
  }
}