import React from "react";

export default function SidebarFilters({ count=0, onFilter }){
  return (
    <div className="app-card">
      <div style={{fontWeight:700}}>Filters</div>
      <div className="small" style={{marginTop:8}}>{count} items</div>
      <div style={{marginTop:8,display:"flex",flexDirection:"column",gap:8}}>
        <button className="btn" onClick={()=>onFilter && onFilter("Fashion")}>Fashion</button>
        <button className="btn" onClick={()=>onFilter && onFilter("Electronics")}>Electronics</button>
        <button className="btn" onClick={()=>onFilter && onFilter("Home")}>Home</button>
        <button className="btn" onClick={()=>onFilter && onFilter("All Products")}>All</button>
      </div>
    </div>
  );
}
