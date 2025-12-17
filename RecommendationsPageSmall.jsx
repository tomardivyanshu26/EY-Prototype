import React from "react";
import { recommendProducts } from "../utils/recommendation";

export default function RecommendationsPageSmall({ cart, catalog, onAdd, onView }){
  const recs = recommendProducts(cart, catalog, 4);
  if(!recs || recs.length===0) return null;
  return (
    <div style={{marginTop:20}}>
      <div style={{fontWeight:700,marginBottom:8}}>Recommended for you</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:8}}>
        {recs.map(p=>(
          <div key={p.id} className="product-card">
            <img src={p.images[0]} style={{width:"100%",height:80,objectFit:"cover"}} />
            <div style={{fontWeight:600,marginTop:6}}>{p.name}</div>
            <div className="small">₹{p.price}</div>
            <div style={{marginTop:6}}>
              <button className="btn" onClick={()=>onView && onView(p)}>View</button>
              <button className="btn-primary" style={{marginLeft:6}} onClick={()=>onAdd && onAdd(p)}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
