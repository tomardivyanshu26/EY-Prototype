import React from "react";

export default function KioskView({ onSelect, onReserve }){
  const cats = ["All Products","Electronics","Fashion","Home"];
  return (
    <div className="app-card">
      <div style={{fontWeight:700}}>In-store Kiosk</div>
      <div style={{marginTop:12,display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12}}>
        {cats.map(c=> <button key={c} className="kiosk-btn" onClick={()=>onSelect(c)}>{c}</button>)}
      </div>
      <div style={{marginTop:12}}>
        <div className="small">Tip: Kiosk can reserve items for 30 minutes.</div>
        <div style={{marginTop:8}}><button className="btn" onClick={()=>onReserve && onReserve("SKU-RUN-001")}>Reserve sample (Velocity Pro)</button></div>
      </div>
    </div>
  );
}
