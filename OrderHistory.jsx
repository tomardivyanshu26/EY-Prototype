import React from "react";

export default function OrderHistory({ orders=[] }){
  return (
    <div>
      <div className="title">Order History</div>
      {orders.length===0 && <div className="app-card small">No past orders</div>}
      <div style={{display:"grid",gap:12,marginTop:12}}>
        {orders.map(o=>(
          <div key={o.orderId} className="app-card">
            <div style={{fontWeight:700}}>Order #{o.orderId}</div>
            <div className="small">{o.createdAt}</div>
            <div style={{marginTop:8}}>
              {o.items.map(it=> <div key={it.id} className="small">{it.qty}× {it.name} — ₹{it.price*it.qty}</div>)}
            </div>
            <div style={{fontWeight:700,marginTop:8}}>Total: ₹{o.total}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
