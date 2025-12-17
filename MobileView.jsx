import React from "react";

export default function MobileView(){
  return (
    <div className="app-card">
      <div style={{fontWeight:700}}>Mobile App Preview</div>
      <div style={{marginTop:12,display:"flex",gap:12}}>
        <div style={{width:140,background:"#000",borderRadius:20,overflow:"hidden"}}>
          <video src="/mobile-ui.mp4" autoPlay loop muted playsInline style={{width:"100%",height:280,objectFit:"cover"}} />
        </div>
        <div style={{flex:1}}>
          <div className="small">Live sync across devices. Add items on mobile — see them on website.</div>
          <div style={{marginTop:12}}>
            <button className="btn-primary">Download App</button>
            <button className="btn" style={{marginLeft:8}}>Learn more</button>
          </div>
        </div>
      </div>
    </div>
  );
}
