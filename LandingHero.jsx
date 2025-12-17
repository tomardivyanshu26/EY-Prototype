import React from "react";

export default function LandingHero({ onGuest }){
  return (
    <div className="app-card" style={{display:"flex",gap:16,alignItems:"center"}}>
      <div style={{flex:1}}>
        <div style={{fontSize:28,fontWeight:700}}>Shop smarter with OmniRetail AI</div>
        <div className="small" style={{marginTop:8}}>Seamless shopping across WhatsApp, Web, Mobile & In-store — one continuous conversation.</div>
        <div style={{marginTop:14}}>
          <button className="btn-primary" onClick={onGuest}>Continue as Guest</button>
          <button className="btn" style={{marginLeft:8}}>Login</button>
        </div>
      </div>
      <div style={{width:320}}>
        <img src="/products/running-shoes.png" alt="hero" style={{width:"100%",borderRadius:12}} />
      </div>
    </div>
  );
}
