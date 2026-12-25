// Load the authoritative catalog before the shop app; fail closed for checkout.
(async()=>{
  const base=globalThis.EILORA_ORDER_API;
  globalThis.EILORA_CATALOG_READY=false;
  if(typeof base==='string'){
    try{
      const response=await fetch(base+'/api/catalog',{credentials:'omit',cache:'no-store',signal:AbortSignal.timeout(8000)});
      if(!response.ok)throw Error('Catalog unavailable');
      const data=await response.json();
      if(!Array.isArray(data)||!data.every(p=>typeof p.image==='string'&&Array.isArray(p.variants)&&p.variants.length===3))throw Error('Invalid catalog');
      products.splice(0,products.length,...data);
      globalThis.EILORA_CATALOG_READY=true;
    }catch(error){console.warn('EILORA catalog unavailable; checkout disabled.');}
  }
  const script=document.createElement('script');script.src='app.js?v=integration1';document.head.append(script);
})();
