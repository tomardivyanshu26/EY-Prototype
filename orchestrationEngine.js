import { SAMPLE_PRODUCTS } from "../data/products";

/**
 * Very small orchestration logic for prototype.
 * - detectIntent(text) -> { intent, entities }
 * - searchProducts(query)
 * - checkInventory(sku) -> { NYC, DEL }
 * - reserveItem(context, sku, store)
 * - checkout(context, payment)
 */

export function detectIntent(text="") {
  const q = (text||"").toLowerCase();
  if(q.includes("reserve") || q.includes("hold")) return { intent: "reserve", query: q };
  if(q.includes("buy") || q.includes("checkout") || q.includes("pay")) return { intent: "checkout", query: q };
  if(q.includes("inventory") || q.includes("available") || q.includes("stock")) return { intent: "inventory", query: q };
  if(q.includes("recommend") || q.includes("suggest")) return { intent: "recommend", query: q };
  return { intent: "search", query: q || text };
}

export function searchProducts(query) {
  if(!query) return SAMPLE_PRODUCTS;
  const q = query.toLowerCase();
  return SAMPLE_PRODUCTS.filter(p=> p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
}

export function findBySKU(sku) {
  return SAMPLE_PRODUCTS.find(p=> p.id === sku || p.id.toLowerCase() === sku.toLowerCase());
}

export function checkInventory(sku) {
  const p = findBySKU(sku);
  if(!p) return null;
  return { inventory: p.inventory };
}

export function reserveItem(context, sku, store="NYC") {
  // simulate reservation: reduce local inventory in memory representation not persisted
  const p = findBySKU(sku);
  if(!p) return { success:false, message:"SKU not found" };
  // simulate success if inventory >0
  const available = p.inventory?.[store] || 0;
  if(available <= 0) return { success:false, message:"Out of stock at "+store };
  // return reservation object
  const reservation = { sku, store, reservedAt: Date.now(), holdUntil: Date.now() + 1000*60*30 };
  return { success:true, reservation };
}

export function placeOrder(context, payment={method:"card"}) {
  // very small order creation
  const subtotal = (context.cart||[]).reduce((s,i)=> s + (i.price * (i.qty||1)), 0);
  const order = {
    orderId: "ORD" + Date.now(),
    items: context.cart || [],
    total: subtotal,
    payment,
    createdAt: new Date().toISOString()
  };
  return { success:true, order };
}
