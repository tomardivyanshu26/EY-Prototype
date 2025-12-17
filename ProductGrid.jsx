import React from "react";

export default function ProductGrid({ products=[], onSelect, onAdd }){
  return (
    <div className="grid" style={{gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))", gap:16}}>
      {products.map(p=>(
        <div key={p.id} className="app-card product-card">
          <img src={p.images[0]} alt={p.name} className="product-img" />
          <div style={{marginTop:8,fontWeight:700}}>{p.name}</div>
          <div className="small">₹{p.price}</div>
          <div style={{marginTop:8,display:"flex",gap:8}}>
            <button className="btn" onClick={()=>onSelect(p)}>View</button>
            <button className="btn-primary" onClick={()=>onAdd(p)}>Add</button>
          </div>
        </div>
      ))}
    </div>
  );
}
