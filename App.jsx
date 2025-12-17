import React, { useState } from "react";
import { ContextProvider, useOmni } from "./store/contextStore";
import { detectIntent, searchProducts, checkInventory, reserveItem, placeOrder } from "./utils/orchestrationEngine";
import { SAMPLE_PRODUCTS } from "./data/products";

/* components (we'll add implementations below) */
import LandingHero from "./components/LandingHero";
import FeaturesGrid from "./components/FeaturesGrid";
import ProductPreviewCarousel from "./components/ProductPreviewCarousel";
import WhatsAppView from "./components/WhatsAppView";
import MobileView from "./components/MobileView";
import KioskView from "./components/KioskView";
import ChatPage from "./components/ChatPage";
import ProductGrid from "./components/ProductGrid";
import ProductDetail from "./components/ProductDetail";
import CartView from "./components/CartView";
import CheckoutView from "./components/CheckoutView";
import RecommendationsPage from "./components/RecommendationsPage";
import OrderHistory from "./components/OrderHistory";
import RightRail from "./components/RightRail";
import SidebarFilters from "./components/SidebarFilters";
import CategoryTiles from "./components/CategoryTiles";
import Testimonials from "./components/Testimonials";

function AppInner(){
  const [page, setPage] = useState("landing"); // many pages supported
  const [products, setProducts] = useState(SAMPLE_PRODUCTS);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const { session, update, pushTrace, addToCart, clearCart, placeOrder: contextPlaceOrder } = useOmni();

  const go = (p, opts={}) => {
    if(opts.product) setSelectedProduct(opts.product);
    setPage(p);
    window.scrollTo({ top:0, behavior:"smooth" });
  };

  // quick orchestration hook
  const handleAIQuery = (text) => {
    const intent = detectIntent(text);
    pushTrace({ time: Date.now(), input:text, intent });
    if(intent.intent === "search"){
      const results = searchProducts(intent.query);
      setProducts(results);
      setPage("shop");
      update({ lastIntent:intent, lastQuery:text, lastViewed:null });
      return { channel:"web", results };
    }
    if(intent.intent === "inventory"){
      const sku = intent.query.split(" ").slice(-1)[0];
      const inv = checkInventory(sku);
      pushTrace({time:Date.now(), action:"inventory_check", sku, inv});
      return { action:"inventory", inv };
    }
    if(intent.intent === "recommend"){
      setPage("recommendations");
      return { action:"recommend" };
    }
    if(intent.intent === "reserve"){
      // try reserve the last viewed sku
      const sku = session.lastViewed?.id || (intent.query.split(" ").slice(-1)[0]);
      const res = reserveItem(session, sku, "NYC");
      if(res.success){
        update({ reservation: res.reservation });
        pushTrace({ time:Date.now(), action:"reserve", res:res.reservation });
      }
      return res;
    }
    if(intent.intent === "checkout"){
      setPage("checkout");
      return { action:"checkout" };
    }
    return { action:"noop" };
  };

  // simulate checkout
  const onConfirmOrder = (data) => {
    const res = placeOrder(session);
    if(res.success){
      contextPlaceOrder(res.order);
      pushTrace({ time:Date.now(), action:"place_order", order:res.order });
      setPage("order-history");
      return res.order;
    }
    return null;
  };

  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <div className="logo">AI</div>
          <div>
            <div style={{fontWeight:700}}>OmniRetail AI</div>
            <div className="small">Omnichannel orchestration prototype</div>
          </div>
        </div>

        <div className="nav">
          <button onClick={()=>go("landing")}>Home</button>
          <button onClick={()=>go("shop")}>Shop</button>
          <button onClick={()=>go("chat")}>AI Chat</button>
          <button onClick={()=>go("recommendations")}>Recommended</button>
          <button onClick={()=>go("order-history")}>Orders</button>
          <button onClick={()=>go("whatsapp-view")}>WhatsApp</button>
          <button onClick={()=>go("mobile-view")}>Mobile</button>
          <button onClick={()=>go("kiosk-view")}>Kiosk</button>
          <button onClick={()=>go("cart")}>Cart ({session.cart?.length || 0})</button>
          <button className="btn-primary" onClick={()=>go("checkout")}>Checkout</button>
        </div>
      </header>

      <main>
        {page === "landing" && (
          <>
            <LandingHero onGuest={()=>go("shop")} />
            <FeaturesGrid />
            <ProductPreviewCarousel products={SAMPLE_PRODUCTS} onView={(p)=>{ setSelectedProduct(p); update({ lastViewed:p }); go("products", {product:p}); }} />
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginTop:16}}>
              <WhatsAppView onOpenProduct={(sku)=>{const p=SAMPLE_PRODUCTS.find(x=>x.id===sku); if(p){ setSelectedProduct(p); update({ lastViewed:p }); go("products", {product:p}); }}} onSend={(q)=>handleAIQuery(q)} />
              <MobileView />
            </div>
            <CategoryTiles />
            <Testimonials />
          </>
        )}

        {page === "shop" && (
          <section style={{display:"grid", gridTemplateColumns:"240px 1fr 320px", gap:16}}>
            <aside><SidebarFilters count={products.length} onFilter={(c)=>{ setProducts(SAMPLE_PRODUCTS.filter(p=>p.category===c));}} /></aside>
            <div>
              <div className="row" style={{justifyContent:"space-between"}}>
                <div className="title">Discover Products</div>
                <div className="small">Showing {products.length} items</div>
              </div>
              <ProductGrid products={products} onSelect={(p)=>{ setSelectedProduct(p); update({lastViewed:p}); go("products", {product:p}); }} onAdd={(p)=>addToCart(p)} />
            </div>
            <aside><RightRail onQuick={(q)=>handleAIQuery(q)} cartCount={session.cart?.length||0} /></aside>
          </section>
        )}

        {page === "products" && selectedProduct && (
          <ProductDetail product={selectedProduct} onAdd={(p)=>{ addToCart(p); update({ lastViewed:p }); go("cart"); }} onBack={()=>go("shop")} onCheckInventory={()=>{ const inv = checkInventory(selectedProduct.id); alert(JSON.stringify(inv)); }} />
        )}

        {page === "cart" && <CartView cart={session.cart||[]} updateQty={(id,qty)=>{ /* use store */ }} remove={(id)=>{}} onCheckout={()=>go("checkout")} catalog={SAMPLE_PRODUCTS} onAdd={(p)=>addToCart(p)} onView={(p)=>{ setSelectedProduct(p); go("products", {product:p}); }} />}

        {page === "checkout" && <CheckoutView cart={session.cart||[]} onConfirm={(data)=>{ const order=onConfirmOrder(data); if(order) alert("Order placed: "+order.orderId); }} onBack={()=>go("cart")} />}

        {page === "chat" && <ChatPage onViewProduct={(p)=>{ setSelectedProduct(p); go("products", {product:p}); }} onAddToCart={(p)=>addToCart(p)} onSendAI={(txt)=>handleAIQuery(txt)} />}

        {page === "recommendations" && <RecommendationsPage cart={session.cart||[]} catalog={SAMPLE_PRODUCTS} onAdd={(p)=>addToCart(p)} onView={(p)=>{ setSelectedProduct(p); go("products",{product:p}); }} />}

        {page === "order-history" && <OrderHistory orders={session.orders || []} />}

        {page === "whatsapp-view" && <WhatsAppView onOpenProduct={(sku)=>{ const p=SAMPLE_PRODUCTS.find(x=>x.id===sku); if(p){ setSelectedProduct(p); update({ lastViewed:p }); go("products",{product:p}); } }} onSend={(q)=>handleAIQuery(q)} />}

        {page === "mobile-view" && <MobileView />}

        {page === "kiosk-view" && <KioskView onSelect={(cat)=>{ setProducts(SAMPLE_PRODUCTS.filter(p=> p.category.toLowerCase().includes(cat.toLowerCase()) || cat==="All Products")); go("shop");}} onReserve={(sku)=>{ const res = reserveItem(session, sku, "NYC"); if(res.success){ update({ reservation: res.reservation }); alert("Reserved: "+JSON.stringify(res.reservation)); } else alert(res.message); }} />}
      </main>

      <footer className="footer">© {new Date().getFullYear()} OmniRetail AI — Prototype</footer>
    </div>
  );
}

export default function App(){
  return <ContextProvider><AppInner /></ContextProvider>;
}
