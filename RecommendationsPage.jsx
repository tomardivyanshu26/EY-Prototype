import React from "react";
import { recommendProducts } from "../utils/recommendation";

export default function RecommendationsPage({ cart, catalog, onAdd, onView }){
  const recs = recommendProducts(cart, catalog, 12);
  return (
    <div>
      <div className="title">Recommended For You</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:12}}>
        {recs.map(p=>(
          <div key={p.id} className="app-card">
            <img src={p.images[0]} style={{width:"100%",height:140,objectFit:"cover",borderRadius:8}} />
            <div style={{fontWeight:700,marginTop:8}}>{p.name}</div>
            <div className="small">₹{p.price}</div>
            <div style={{marginTop:8}}>
              <button className="btn" onClick={()=>onView && onView(p)}>View</button>
              <button className="btn-primary" style={{marginLeft:8}} onClick={()=>onAdd && onAdd(p)}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
