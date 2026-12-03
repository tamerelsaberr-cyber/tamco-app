export function TamcoGalleryBanner({ title = "", subtitle }: { title?: string; subtitle?: string }) {
  return (
    <div style={{ background: "#1a1a1a", border: "3px solid #c9a24b", borderRadius: 16, padding: "8px 16px 4px 16px", position: "relative", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", width: "100%" }}>
        <img src="/logo.png" alt="TAMCO" style={{ width: 75, height: 75, borderRadius: "50%", background: "#fff", padding: 5, border: "3px solid #c9a24b" }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", transform: "translate(-50%, -50%)", textAlign: "center" }}>
          <div style={{ color: "#fff", fontWeight: 900, fontSize: 38, lineHeight: 1 }}>تامكو للأثاث</div>
          <div style={{ color: "#c9a24b", fontSize: 18, fontWeight: 700, textAlign: "center" }}>TAMCO FURNITURE</div>
        </div>
        <div dir="ltr" style={{ color: "#fff", fontSize: 15, fontWeight: 600, lineHeight: 1.6, textAlign: "left" }}>
          <span>📞 00201002983878</span><br />
          <span>✉️ tamerelsaberr@gmail.com</span><br />
          <span style={{ color: "#ffe9a8" }}>مصر - دمياط - طريق بورسعيد</span>
        </div>
      </div>
      <div style={{ textAlign: "center", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginTop: 4 }}>
        <div style={{ color: "#fff", fontSize: 28, fontWeight: 900 }}>{title}</div>
        
        <div style={{ color: "#ffe9a8", fontSize: 11, fontWeight: 600 }}>{subtitle}</div>
      </div>
    </div>
  );
}
