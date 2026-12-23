const el = id => document.getElementById(id);
const money = n => n.toFixed(2)+' JD';
const path = product => 'images/clean-'+product.image+'.webp';
let current, quantity;
let basket = {};
try { basket = JSON.parse(localStorage.getItem('milora-v2')) || {}; } catch {}
const favorites=new Set();
try {for(const id of JSON.parse(localStorage.getItem('milora-likes')||'[]')) favorites.add(id)}catch{}
let savedOnly=false;
function filterCards(){
  const term=el('search').value.trim().toLowerCase();
  let matches=0;
  products.forEach((p,i)=>{
    const visible=(!savedOnly||favorites.has(p.image)) && (p.name+' '+p.text).toLowerCase().includes(term);
    el('grid').children[i].hidden=!visible;
    if(visible) matches++;
  });
  el('none').hidden=matches>0;
  el('saved').setAttribute('aria-pressed',String(savedOnly));
}
el('saved').onclick=()=>{savedOnly=!savedOnly;filterCards()};
el('search').oninput=filterCards;
el('reset').onclick=()=>{savedOnly=false;el('search').value='';filterCards()};
function toggleMenu(open){
  el('menu').setAttribute('aria-expanded',String(open));
  el('menu').textContent=open?'×':'☰';
}
el('menu').onclick=()=>toggleMenu(el('menu').getAttribute('aria-expanded')!=='true');
el('nav').onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
products.forEach((product,i)=>{
  const card = document.createElement('article');
  card.innerHTML = '<img><h3></h3><p></p><div class="line"><strong></strong><button>View Details</button></div>';
  card.querySelector('img').src = path(product);
  card.querySelector('img').alt = product.name;
  card.querySelector('h3').textContent = product.name;
  card.querySelector('p').textContent = product.text;
  card.querySelector('strong').textContent = money(product.price);
  card.querySelector('button').onclick = ()=>showDetails(i);
  const heart=document.createElement('button');
  heart.className='heart';
  heart.setAttribute('aria-label','Favorite '+product.name);
  function updateHeart(){
    const liked=favorites.has(product.image);
    heart.textContent=liked?'♥':'♡';
    heart.setAttribute('aria-pressed',String(liked));
  }
  heart.onclick=()=>{
    if(favorites.has(product.image)) favorites.delete(product.image);
    else favorites.add(product.image);
    try{localStorage.setItem('milora-likes',JSON.stringify([...favorites]))}catch{}
    updateHeart();
    filterCards();
  };
  updateHeart();
  card.append(heart);
  {
    const frame=document.createElement("button");
    frame.className="cake-preview";
    frame.setAttribute("aria-label","View "+product.name+" details");
    frame.onclick=()=>showDetails(i);
    const photo=card.querySelector("img");
    photo.replaceWith(frame);
    frame.append(photo);
  }
  el('grid').append(card);
});
function showDetails(i){
  current=i;
  quantity=1;
  const product=products[i];
  el('name').textContent=product.name;
  el('description').textContent=product.text;
  el('picture').src=path(product);
  el('picture').alt=product.name;
  el('size').selectedIndex=0;
  updatePrice();
  el('details').showModal();
  el('details').scrollTop=0;
}
function updatePrice(){
  el('qty').textContent=quantity;
  el('minus').disabled=quantity===1;
  el('total').textContent=money((products[current].price+extras[el('size').selectedIndex])*quantity);
}
el('plus').onclick=()=>{quantity++;updatePrice()};
el('minus').onclick=()=>{quantity=Math.max(1,quantity-1);updatePrice()};
el('size').onchange=updatePrice;
el('add').onclick=()=>{
  const key=products[current].image+':'+el('size').selectedIndex;
  basket[key]=(basket[key]||0)+quantity;
  renderCart();
  el('details').close();
  el('bag').click();
};
let receipt;
function renderCart(){
  receipt=[];
  const list=el('items');
  list.replaceChildren();
  let count=0, sum=0;
  for(const [key,n] of Object.entries(basket)){
    const [id,s]=key.split(':');
    const i=products.findIndex(p=>p.image===id);
    if(!products[i] || !sizes[s] || !Number.isSafeInteger(n) || n<1) continue;
    const subtotal=(products[i].price+extras[s])*n;
    count+=n;
    sum+=subtotal;
    const row=document.createElement('section');
    row.textContent=products[i].name+' · '+sizes[s]+' · '+money(subtotal);
    receipt.push(n+' × '+row.textContent);
    const thumb=document.createElement('img');
    thumb.src=path(products[i]);
    thumb.alt='';
    const thumbFrame=document.createElement("span");
    thumbFrame.className="cart-thumb";
    thumbFrame.append(thumb);
    row.prepend(thumbFrame);
    const controls=document.createElement('div');
    controls.className='line';
    function control(label,value){
      const btn=document.createElement('button');
      btn.textContent=label;
      if(label==='Remove') btn.className='remove';
      btn.onclick=()=>{
        if(value) basket[key]=value;
        else delete basket[key];
        renderCart();
      };
      controls.append(btn);
    }
    control('−',n-1);
    controls.append(String(n));
    control('+',n+1);
    control('Remove',0);
    row.append(controls);
    list.append(row);
  }
  if(!count) list.textContent='Your cart is empty.';
  el('bag').textContent='Cart ('+count+')';
  el('review').hidden=!count;
  el('sum').textContent='Total: '+money(sum);
  try {localStorage.setItem('milora-v2',JSON.stringify(basket))} catch {}
}
el('bag').onclick=()=>el('cart').showModal();
el('back').onclick=()=>el('cart').close();
renderCart();
filterCards();
el('review').onclick=()=>{
  const now=new Date();
  el('pickup').min=new Date(now-now.getTimezoneOffset()*60000).toISOString().slice(0,10);
  el('summary').textContent=receipt.join('\n')+'\n'+el('sum').textContent;
  el('cart').close();
  el('draft').showModal();
};
el('edit').onclick=()=>{el('draft').close();el('bag').click()};
el('download').onclick=()=>{
  if(!el('pickup').reportValidity()) return;
  const text=['EILORA by rula | Draft only · Sample prices',el('summary').textContent,
    'Preferred pickup: '+(el('pickup').value||'Not selected'),
    'Requests: '+el('notes').value,'No order or reservation has been made.'].join('\n\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download='EILORA-draft.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};

const motionButton = el('motion');
function setPaused(paused) {
  document.querySelector('.hero').classList.toggle('paused',paused);
  motionButton.title=paused?'Play animation':'Pause animation';
  motionButton.setAttribute('aria-label',motionButton.title);
  motionButton.textContent=paused?'▶':'Ⅱ';
}
setPaused(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
motionButton.onclick=()=>setPaused(!document.querySelector('.hero').classList.contains('paused'));
