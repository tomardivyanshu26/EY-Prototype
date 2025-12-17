import React from "react";

export default function ProductDetail({ product, onAdd, onBack, onCheckInventory }){
  if(!product) return null;
  return (
    <div className="app-card">
      <button className="btn" onClick={onBack}>← Back</button>
      <div style={{display:"flex",gap:16,marginTop:12}}>
        <div style={{width:420}}><img src={product.images[0]} style={{width:"100%",borderRadius:12}} /></div>
        <div style={{flex:1}}>
          <div style={{fontSize:22,fontWeight:700}}>{product.name}</div>
          <div className="small" style={{marginTop:8}}>{product.description}</div>
          <div style={{marginTop:12,fontWeight:700}}>₹{product.price}</div>
          <div style={{marginTop:16,display:"flex",gap:8}}>
            <button className="btn-primary" onClick={()=>onAdd(product)}>Add to cart</button>
            <button className="btn" onClick={onCheckInventory}>Check inventory</button>
          </div>
        </div>
      </div>
    </div>
  );
}
