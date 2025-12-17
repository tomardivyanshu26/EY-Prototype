import React from "react";

export default function ProductPreviewCarousel({ products=[], onView }){
  return (
    <div style={{marginTop:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div className="title">Trending picks</div>
      </div>
      <div style={{display:"flex",gap:12,overflowX:"auto",paddingTop:8}}>
        {products.slice(0,8).map(p=>(
          <div key={p.id} className="product-card" style={{minWidth:220}}>
            <img src={p.images?.[0]} alt={p.name} className="product-img" />
            <div style={{marginTop:8,fontWeight:600}}>{p.name}</div>
            <div className="small">₹{p.price}</div>
            <div style={{marginTop:8,display:"flex",gap:8}}>
              <button className="btn" onClick={()=>onView(p)}>View</button>
              <button className="btn-primary" onClick={()=>alert("Added to cart (from preview)")}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
