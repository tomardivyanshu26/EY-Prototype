import React from "react";
import RecommendationsPageSmall from "./RecommendationsPageSmall";

export default function CartView({ cart=[], updateQty, remove, onCheckout, catalog=[], onAdd, onView }){
  const subtotal = cart.reduce((s,i)=> s + i.price*(i.qty||1), 0);
  return (
    <div style={{display:"grid",gridTemplateColumns:"1fr 320px",gap:16}}>
      <div>
        <div className="title">Shopping Cart</div>
        {cart.length===0 && <div className="app-card">Your cart is empty.</div>}
        {cart.map(i=> (
          <div key={i.id} className="app-card" style={{display:"flex",gap:12,alignItems:"center",marginBottom:12}}>
            <img src={i.images[0]} style={{width:100,height:80,objectFit:"cover",borderRadius:8}} />
            <div style={{flex:1}}>
              <div style={{fontWeight:700}}>{i.name}</div>
              <div className="small">₹{i.price} • qty: {i.qty}</div>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:8,alignItems:"end"}}>
              <div style={{display:"flex",gap:8}}>
                <button className="btn" onClick={()=> updateQty && updateQty(i.id, (i.qty||1)-1)}>-</button>
                <div style={{padding:"8px 12px"}}>{i.qty}</div>
                <button className="btn" onClick={()=> updateQty && updateQty(i.id, (i.qty||1)+1)}>+</button>
              </div>
              <button className="small" onClick={()=> remove && remove(i.id)}>Remove</button>
            </div>
          </div>
        ))}
        <RecommendationsPageSmall cart={cart} catalog={catalog} onAdd={onAdd} onView={onView} />
      </div>

      <aside className="app-card">
        <div className="small">Order summary</div>
        <div style={{fontSize:20,fontWeight:700,marginTop:8}}>₹{subtotal}</div>
        <div style={{marginTop:12}}>
          <button className="btn-primary" style={{width:"100%"}} onClick={onCheckout}>Proceed to checkout</button>
        </div>
      </aside>
    </div>
  );
}
