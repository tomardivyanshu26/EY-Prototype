import React, { useState } from "react";

export default function CheckoutView({ cart=[], onConfirm, onBack }){
  const [name,setName] = useState("");
  const [address,setAddress] = useState("");
  const [payment,setPayment] = useState("Card");

  const submit = ()=>{
    const order = onConfirm && onConfirm({ name, address, payment });
    if(order) alert("Order placed: " + (order.orderId || "—"));
  };

  if(!cart || cart.length===0) return <div className="app-card">Your cart is empty</div>;

  const subtotal = cart.reduce((s,i)=> s + i.price*(i.qty||1), 0);
  return (
    <div className="app-card">
      <button className="btn" onClick={onBack}>← Back</button>
      <div style={{display:"flex",gap:16,marginTop:12}}>
        <div style={{flex:1}}>
          <div style={{fontWeight:700}}>Shipping details</div>
          <div style={{marginTop:8}}><input className="input" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} /></div>
          <div style={{marginTop:8}}><textarea className="input" rows={4} placeholder="Address" value={address} onChange={e=>setAddress(e.target.value)} /></div>
          <div style={{marginTop:8}}>
            <select className="input" value={payment} onChange={e=>setPayment(e.target.value)}>
              <option>Card</option><option>UPI</option><option>Cash on Delivery</option>
            </select>
          </div>
          <div style={{marginTop:12}}>
            <button className="btn-primary" onClick={submit}>Place Order • ₹{subtotal}</button>
          </div>
        </div>

        <aside style={{width:320}} className="app-card">
          <div className="small">Order summary</div>
          <div style={{fontWeight:700,fontSize:18,marginTop:8}}>₹{subtotal}</div>
        </aside>
      </div>
    </div>
  );
}
