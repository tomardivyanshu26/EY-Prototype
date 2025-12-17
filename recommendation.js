export function recommendProducts(cartItems = [], catalog = [], limit = 6) {
  if (!catalog || catalog.length === 0) return [];
  const categories = new Set((cartItems || []).map(i=> i.category));
  let recommended = catalog.filter(p => !cartItems.find(c=>c.id===p.id) && categories.has(p.category));
  recommended = recommended.sort((a,b)=> (b.popularity||0) - (a.popularity||0));
  if(recommended.length < limit){
    const others = catalog.filter(p => !cartItems.find(c=>c.id===p.id) && !categories.has(p.category))
      .sort((a,b)=> (b.popularity||0) - (a.popularity||0));
    recommended = recommended.concat(others.slice(0,limit - recommended.length));
  }
  return recommended.slice(0,limit);
}
