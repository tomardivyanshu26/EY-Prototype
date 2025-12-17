import React, { useState } from "react";

export default function WhatsAppView({ onOpenProduct, onSend }){
  const [msg, setMsg] = useState("");
  const send = ()=>{
    if(!msg) return;
    onSend && onSend(msg);
    // simulate product card response when user asks for shoes
    if(msg.toLowerCase().includes("shoe") || msg.toLowerCase().includes("running")){
      setTimeout(()=> onOpenProduct && onOpenProduct("SKU-RUN-001"), 600);
    }
    setMsg("");
  };
  return (
    <div className="app-card">
      <div style={{fontWeight:700}}>WhatsApp Assistant</div>
      <div className="chat-box" style={{marginTop:12}}>
        <div style={{marginBottom:8}}><strong>AI</strong>: Hi! Ask me about products.</div>
        <div className="small">You can type: "show running shoes"</div>
      </div>
      <div style={{marginTop:12,display:"flex",gap:8}}>
        <input className="input" value={msg} onChange={(e)=>setMsg(e.target.value)} placeholder="Message..." />
        <button className="btn-primary" onClick={send}>Send</button>
      </div>
    </div>
  );
}
