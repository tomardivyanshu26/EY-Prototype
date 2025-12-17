import React from "react";

export default function RightRail({ onQuick, cartCount }){
  return (
    <div className="app-card">
      <div style={{fontWeight:700}}>Assistant</div>
      <div className="small" style={{marginTop:8}}>Quick actions</div>
      <div style={{display:"flex",flexDirection:"column",gap:8,marginTop:8}}>
        <button className="btn" onClick={()=>onQuick && onQuick("show shoes")}>Show shoes</button>
        <button className="btn" onClick={()=>onQuick && onQuick("electronics")}>Show electronics</button>
        <button className="btn" onClick={()=>onQuick && onQuick("cart")}>Open cart ({cartCount})</button>
      </div>
    </div>
  );
}
