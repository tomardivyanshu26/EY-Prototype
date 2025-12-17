import React, { useState } from "react";
import { SAMPLE_PRODUCTS } from "../data/products";

export default function ChatPage({ onViewProduct, onAddToCart, onSendAI }){
  const [messages, setMessages] = useState([{ from:"ai", text:"Hello! I'm your AI assistant." }]);
  const [text, setText] = useState("");

  const send = ()=>{
    if(!text) return;
    setMessages(m=>[...m,{from:"user", text}]);
    onSendAI && onSendAI(text);
    // simulate immediate AI reply and product card if matches
    const match = SAMPLE_PRODUCTS.find(p=> text.toLowerCase().includes(p.name.split(" ")[0].toLowerCase()));
    setTimeout(()=>{
      if(match){
        setMessages(m=>[...m,{from:"ai", text:"Found this:"},{from:"product", product:match}]);
      }else{
        setMessages(m=>[...m,{from:"ai", text:"Here are some suggestions:"},{from:"product-list", list:SAMPLE_PRODUCTS.slice(0,3)}]);
      }
    },600);
    setText("");
  };

  return (
    <div className="app-card">
      <div style={{fontWeight:700}}>AI Chat Assistant</div>
      <div className="chat-box" style={{marginTop:12}}>
        {messages.map((m,idx)=> m.from==="user" ? <div key={idx} style={{textAlign:"right"}}><div className="badge">{m.text}</div></div> : m.from==="ai" ? <div key={idx}><div className="small">{m.text}</div></div> : m.from==="product" ? <div key={idx} className="product-card" style={{marginTop:8,display:"flex",gap:8}}><img src={m.product.images[0]} style={{width:80,height:80,objectFit:"cover",borderRadius:8}} /><div><div style={{fontWeight:700}}>{m.product.name}</div><div className="small">₹{m.product.price}</div><div style={{marginTop:8}}><button className="btn" onClick={()=>onViewProduct(m.product)}>View</button><button className="btn-primary" style={{marginLeft:8}} onClick={()=>onAddToCart(m.product)}>Add</button></div></div></div> : m.from==="product-list" ? <div key={idx} style={{display:"flex",gap:8}}>{m.list.map(p=> <div key={p.id} className="product-card"><img src={p.images[0]} style={{width:120,height:80,objectFit:"cover"}} /><div style={{marginTop:8,fontWeight:600}}>{p.name}</div></div>)}</div> : null)}
      </div>

      <div style={{display:"flex",gap:8,marginTop:12}}>
        <input className="input" value={text} onChange={(e)=>setText(e.target.value)} placeholder="Ask me e.g., 'Show running shoes'" />
        <button className="btn-primary" onClick={send}>Send</button>
      </div>
    </div>
  );
}
