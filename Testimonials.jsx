import React from "react";
export default function Testimonials(){
  const reviews = [{name:"Ananya",text:"Great AI suggestions!",rating:5},{name:"Karan",text:"Saved time checking inventory.",rating:4}];
  return (
    <div style={{marginTop:16}}>
      <div className="title">Customer Reviews</div>
      <div style={{display:"flex",gap:12}}>
        {reviews.map((r,i)=> <div key={i} className="app-card"><div style={{fontWeight:700}}>{r.name}</div><div className="small">{r.text}</div></div>)}
      </div>
    </div>
  );
}
