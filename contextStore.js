import React, { createContext, useContext, useState, useEffect } from "react";

const Context = createContext();

export function ContextProvider({ children }) {
  const [session, setSession] = useState(() => {
    try {
      const raw = localStorage.getItem("omni_context");
      return raw ? JSON.parse(raw) : {
        user: { id: "user-1", name: "Divyanshu" },
        lastIntent: null,
        lastViewed: null,
        cart: [],
        reservation: null,
        orders: [],
        aiTrace: []
      };
    } catch (e) {
      return { user: { id: "user-1", name: "Divyanshu" }, lastIntent: null, lastViewed: null, cart: [], reservation: null, orders: [], aiTrace: []};
    }
  });

  useEffect(() => {
    localStorage.setItem("omni_context", JSON.stringify(session));
  }, [session]);

  const update = (payload) => setSession((s) => ({ ...s, ...payload }));
  const pushTrace = (t) => setSession((s) => ({ ...s, aiTrace: [t, ...s.aiTrace].slice(0,50) }));

  const addToCart = (product, qty=1) => {
    setSession((s) => {
      const found = s.cart.find(i=>i.id===product.id);
      let cart;
      if(found) cart = s.cart.map(i=> i.id===product.id ? {...i, qty: i.qty + qty} : i);
      else cart = [...s.cart, {...product, qty}];
      return {...s, cart};
    });
  };

  const updateQty = (id, qty) => setSession((s)=> ({...s, cart: s.cart.map(i=>i.id===id?{...i, qty}:i)}));
  const removeFromCart = (id) => setSession((s)=> ({...s, cart: s.cart.filter(i=>i.id!==id)}));
  const clearCart = () => setSession((s)=> ({...s, cart: []}));

  const placeOrder = (order) => {
    setSession((s)=> ({...s, orders:[order, ...s.orders], reservation: null, cart: []}));
  };

  return <Context.Provider value={{ session, update, pushTrace, addToCart, updateQty, removeFromCart, clearCart, placeOrder }}>
    {children}
  </Context.Provider>
}

export function useOmni() { return useContext(Context); }
