import React from "react";

const items = [
  {title:"AI Search", desc:"Natural language product discovery"},
  {title:"Real-time inventory", desc:"Know stock across stores"},
  {title:"Omnichannel continuity", desc:"WhatsApp → Web → Kiosk → POS"},
  {title:"Recommendations", desc:"Personalized ML-driven suggestions"}
];

export default function FeaturesGrid(){
  return (
    <div style={{marginTop:16}} className="grid grid-3">
      {items.map((it, idx)=>(
        <div key={idx} className="app-card">
          <div style={{fontWeight:700}}>{it.title}</div>
          <div className="small" style={{marginTop:8}}>{it.desc}</div>
        </div>
      ))}
    </div>
  );
}
