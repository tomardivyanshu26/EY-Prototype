import React from "react";
export default function CategoryTiles(){
  const cats = ["Electronics","Fashion","Home","Accessories"];
  return (
    <div style={{marginTop:16}} className="grid grid-3">
      {cats.map(c=> <div key={c} className="app-card"><div style={{fontWeight:700}}>{c}</div><div className="small">Explore {c}</div></div>)}
    </div>
  );
}
