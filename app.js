const el = id => document.getElementById(id);
const dictionaries={"en":{"home":"Home","desserts":"Our desserts","about":"About","tagline":"The New Obsession","browse":"Browse our desserts","search":"Search desserts…","favorites":"♡ Favorites","noMatches":"No matching desserts.","showAll":"Show all","previewNote":"Preview only · Sample prices in Jordanian dinars (JD). Ordering is not yet available.","story":"We begin with passion, create with purpose, and believe that even the smallest beginnings can lead to something extraordinary.","backTop":"Back to top ↑","close":"Close","selectSize":"Select size","small":"Small","medium":"Medium","large":"Large","mediumPrice":"Medium (+5 JD)","largePrice":"Large (+10 JD)","quantity":"Quantity","decrease":"Decrease quantity","increase":"Increase quantity","total":"Total","add":"Add to cart","cart":"Cart","cartTitle":"Your cart","closeCart":"Close cart","cartNote":"Sample prices · No orders are sent.","review":"Review order →","keepShopping":"Continue shopping","orderPreview":"Order preview","closePreview":"Close preview","previewOnly":"Preview only","reviewTitle":"Review your order","pickup":"Preferred pickup date","specialRequests":"Special requests (optional)","requestPlaceholder":"Add a message or a decoration request","draftNote":"Save a draft on your device. This does not place an order or reserve a date.","download":"Save draft (.txt)","edit":"Edit cart","view":"View Details","favorite":"Favorite","empty":"Your cart is empty.","remove":"Remove","menu":"Menu","menuClose":"Close menu","pause":"Pause animation","play":"Play animation","dark":"Switch to dark mode","light":"Switch to light mode","language":"Switch to Arabic","currency":"JD","draftHeader":"Draft only · Sample prices","notSelected":"Not selected","requests":"Requests","draftDisclaimer":"No order or reservation has been made."},"ar":{"home":"الرئيسية","desserts":"حلوياتنا","about":"عن","tagline":"الهوس الجديد","browse":"تصفّح حلوياتنا","search":"ابحث عن الحلويات…","favorites":"♡ المفضلة","noMatches":"لا توجد حلويات مطابقة.","showAll":"عرض الكل","previewNote":"معاينة فقط · الأسعار تجريبية بالدينار الأردني. الطلب غير متاح حالياً.","story":"نبدأ بشغف، ونبدع بهدف، ونؤمن بأن أصغر البدايات قد تقود إلى شيء استثنائي.","backTop":"العودة للأعلى ↑","close":"إغلاق","selectSize":"اختر الحجم","small":"صغير","medium":"وسط","large":"كبير","mediumPrice":"وسط (+5 د.أ)","largePrice":"كبير (+10 د.أ)","quantity":"الكمية","decrease":"تقليل الكمية","increase":"زيادة الكمية","total":"المجموع","add":"أضف إلى السلة","cart":"السلة","cartTitle":"سلة التسوق","closeCart":"إغلاق السلة","cartNote":"أسعار تجريبية · لا يتم إرسال الطلبات.","review":"مراجعة الطلب ←","keepShopping":"متابعة التسوق","orderPreview":"معاينة الطلب","closePreview":"إغلاق المعاينة","previewOnly":"معاينة فقط","reviewTitle":"راجع طلبك","pickup":"تاريخ الاستلام المفضل","specialRequests":"طلبات خاصة (اختياري)","requestPlaceholder":"أضف رسالة أو طلب تزيين","draftNote":"احفظ مسودة على جهازك. لا يتم تقديم طلب أو حجز موعد.","download":"حفظ المسودة (.txt)","edit":"تعديل السلة","view":"عرض التفاصيل","favorite":"إضافة إلى المفضلة","empty":"سلتك فارغة.","remove":"حذف","menu":"القائمة","menuClose":"إغلاق القائمة","pause":"إيقاف الحركة","play":"تشغيل الحركة","dark":"التبديل إلى الوضع الداكن","light":"التبديل إلى الوضع الفاتح","language":"التبديل إلى الإنجليزية","currency":"د.أ","draftHeader":"مسودة فقط · أسعار تجريبية","notSelected":"غير محدد","requests":"الطلبات الخاصة","draftDisclaimer":"لم يتم تقديم طلب أو حجز موعد."}};
Object.assign(dictionaries.en,{collections:'Collections',browse:'Browse collections',allDesserts:'View all desserts',backCollections:'All collections',explore:'Explore',itemsCount:'items'});
Object.assign(dictionaries.ar,{collections:'المجموعات',browse:'تصفّح المجموعات',allDesserts:'عرض جميع الحلويات',backCollections:'جميع المجموعات',explore:'تصفّح',itemsCount:'منتجات'});
// Set recipient to the approved business WhatsApp number (international digits, no +) or email.
const orderContact={channel:'whatsapp',recipient:'962795489736'};
const contactReady=()=>orderContact.channel==='whatsapp'?/^\d{8,15}$/.test(orderContact.recipient):orderContact.channel==='email'&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(orderContact.recipient);
Object.assign(dictionaries.en,{
  customerName:'Full name',namePlaceholder:'Your full name',customerLocation:'Your location',locationPlaceholder:'Area, street or Google Maps link',
  useLocation:'Use my current location',locating:'Finding your location…',locationSuccess:'Location link added. You can edit it before sending.',
  locationError:'Location unavailable. Type an address or paste a Maps link instead.',sendOrder:'Send this to us',
  sendPending:'Order contact is not configured yet. You can save a draft.',sendWhatsapp:'Opens WhatsApp with your order, name, date, location and notes. Review the message and tap Send in WhatsApp.',
  sendEmail:'Opens your email app with your order, name, date, location and notes. Review the message and send it.',
  sentComposer:'Your message is prepared. Send it in the opened app. Your order is subject to confirmation.',
  inquiryHeader:'Order request · CRÈMORELLI',inquiryDisclaimer:'Please confirm availability, final total and pickup date.',contactReview:'Review and send a request. Availability and prices are confirmed by CRÈMORELLI.',
  contactPreview:'Sample prices in JD. Orders are confirmed by CRÈMORELLI.',contactCart:'Sample prices · Your request is subject to confirmation.',
  orderRequest:'Order request',missingLocation:'Please enter your location or a Maps link.',missingName:'Please enter your full name.'
});
Object.assign(dictionaries.ar,{
  customerName:'الاسم الكامل',namePlaceholder:'اسمك الكامل',customerLocation:'موقعك',locationPlaceholder:'المنطقة والشارع أو رابط خرائط Google',
  useLocation:'استخدم موقعي الحالي',locating:'جارٍ تحديد موقعك…',locationSuccess:'تمت إضافة رابط موقعك. يمكنك تعديله قبل الإرسال.',
  locationError:'تعذّر تحديد الموقع. اكتب العنوان أو الصق رابط الخرائط.',sendOrder:'أرسل الطلب إلينا',
  sendPending:'لم يتم تحديد وسيلة استلام الطلبات بعد. يمكنك حفظ المسودة.',sendWhatsapp:'يفتح واتساب برسالة تتضمن طلبك واسمك وتاريخ الاستلام وموقعك وملاحظاتك. راجع الرسالة واضغط إرسال داخل واتساب.',
  sendEmail:'يفتح تطبيق البريد برسالة تتضمن طلبك واسمك وتاريخ الاستلام وموقعك وملاحظاتك. راجع الرسالة وأرسلها.',
  sentComposer:'تم تجهيز الرسالة. أرسلها من التطبيق المفتوح. الطلب بانتظار التأكيد.',
  inquiryHeader:'طلب جديد · كريموريلي',inquiryDisclaimer:'يرجى تأكيد التوفر والسعر النهائي وتاريخ الاستلام.',contactReview:'راجع الطلب وأرسله. يتم تأكيد التوفر والأسعار من كريموريلي.',
  contactPreview:'أسعار تجريبية بالدينار الأردني. يتم تأكيد الطلبات من كريموريلي.',contactCart:'أسعار تجريبية · الطلب بانتظار التأكيد.',
  orderRequest:'طلب جديد',missingLocation:'أدخل موقعك أو رابط الخرائط.',missingName:'أدخل اسمك الكامل.'
});
Object.assign(dictionaries.en,{customerPhone:'Mobile number',phonePlaceholder:'07X XXX XXXX',invalidPhone:'Enter a valid mobile number (8–15 digits).',sendWhatsapp:'Opens WhatsApp with your order, name, mobile number, location, date and notes. Review the message and tap Send in WhatsApp.'});
Object.assign(dictionaries.ar,{customerPhone:'رقم الموبايل',phonePlaceholder:'07X XXX XXXX',invalidPhone:'أدخل رقم موبايل صحيحًا (8–15 رقمًا).',sendWhatsapp:'يفتح واتساب برسالة تتضمن طلبك واسمك ورقم موبايلك وموقعك وتاريخ الاستلام وملاحظاتك. راجع الرسالة واضغط إرسال داخل واتساب.'});
Object.assign(dictionaries.en,{howToOrder:'How to Order',orderGuideNote:'Arabic video · 32 seconds',openOrderVideo:'Open video'});
Object.assign(dictionaries.ar,{howToOrder:'طريقة الطلب',orderGuideNote:'فيديو توضيحي · ٣٢ ثانية',openOrderVideo:'افتح الفيديو'});
Object.assign(dictionaries.en,{
 paymentMethod:'Payment method',paymentVisa:'Visa',paymentCliq:'CliQ',paymentCash:'Cash',
 choosePayment:'Choose how you prefer to pay.',paymentVisaInfo:'Request a secure card payment link after CRÈMORELLI confirms your order. Never share card details in WhatsApp or notes.',
 paymentCliqInfo:'CRÈMORELLI will share the CliQ transfer details after confirming your order. Do not transfer money yet.',
 paymentCashInfo:'Pay in cash when you collect your confirmed order.',
 paymentVisaRequest:'Visa — secure payment link requested',paymentCliqRequest:'CliQ — transfer details requested',paymentCashRequest:'Cash at pickup',
 missingPayment:'Please select your preferred payment method.',noPaymentYet:'No payment has been collected by this website.',
 sendWhatsapp:'Opens WhatsApp with your order and preferred payment method. Review the message and tap Send in WhatsApp.'
});
Object.assign(dictionaries.ar,{
 paymentMethod:'طريقة الدفع',paymentVisa:'فيزا',paymentCliq:'كليك',paymentCash:'كاش',
 choosePayment:'اختر طريقة الدفع التي تفضلها.',paymentVisaInfo:'اطلب رابط دفع آمن بعد تأكيد طلبك من كريموريلي. لا ترسل بيانات بطاقتك عبر واتساب أو الملاحظات.',
 paymentCliqInfo:'ترسل كريموريلي تفاصيل التحويل عبر كليك بعد تأكيد طلبك. لا تحوّل المبلغ الآن.',
 paymentCashInfo:'ادفع نقدًا عند استلام طلبك المؤكد.',
 paymentVisaRequest:'فيزا — طلب رابط دفع آمن',paymentCliqRequest:'كليك — طلب بيانات التحويل',paymentCashRequest:'كاش عند الاستلام',
 missingPayment:'يرجى اختيار طريقة الدفع.',noPaymentYet:'لم يتم تحصيل أي دفعة عبر الموقع.',
 sendWhatsapp:'يفتح واتساب برسالة تتضمن طلبك وطريقة الدفع المختارة. راجع الرسالة واضغط إرسال داخل واتساب.'
});
Object.assign(dictionaries.en,{pickupNotice:'Made to order. Please choose tomorrow or a later date.',pickupTooEarly:'Same-day pickup is unavailable. Please select tomorrow or a later date.'});
Object.assign(dictionaries.ar,{pickupNotice:'حلوياتنا تُحضّر حسب الطلب. اختر موعد الاستلام من الغد فصاعدًا.',pickupTooEarly:'الاستلام في نفس اليوم غير متاح. اختر الغد أو تاريخًا لاحقًا.'});
const collectionList=[{"id":"cakes","en":"Signature Cakes","ar":"الكيك المميز","products":["chocolate-cake","biscuit-caramel-flan","lemon-poppy-seed-cake","chocolate-cheesecake","lazy-cake","toffee-cake"]},{"id":"traditional","en":"Traditional Bakes","ar":"المخبوزات التراثية","products":["kaak-rings","filled-kaak"]},{"id":"bites","en":"Sweet Bites","ar":"حلويات صغيرة","products":["banoffee-balls","cupcakes","kitkat-fingers","chocolate-fondant"]}];
const requestedCollection=new URLSearchParams(location.search).get('collection');
const activeCollection=collectionList.find(c=>c.id===requestedCollection);
const isCollectionPage=Boolean(activeCollection)||requestedCollection==='all';
const arabicProducts=[["كيكة الشوكولاتة","كيكة بطبقة من كريمة الشوكولاتة وحبيبات ملونة وزينة احتفالية صغيرة."],["فلان البسكويت بالكراميل","فلان بسكويت بقوام ناعم، تعلوه طبقة لامعة من الكراميل."],["كيكة الليمون وبذور الخشخاش","كيكة الليمون وبذور الخشخاش مغطاة بالكريمة وشرائح الليمون."],["تشيز كيك الشوكولاتة","تشيز كيك شوكولاتة غني بقاعدة من البسكويت الداكن وطبقة شوكولاتة لامعة."],["ليزي كيك","كيكة بسكويت بالشوكولاتة مع طبقة شوكولاتة ناعمة وفتات بسكويت ذهبي."]];
let language='en', theme='light';
try{language=localStorage.getItem('eilora-lang')==='ar'?'ar':'en';theme=localStorage.getItem('eilora-theme')==='dark'?'dark':'light'}catch{}
Object.assign(dictionaries.en,{standard:"Standard",selectSize:"Size"});
Object.assign(dictionaries.ar,{standard:"ستاندرد",selectSize:"الحجم"});
const tr=key=>dictionaries[language][key]||key;
const nameFor=(product)=>language==='ar'?(product.nameAr||arabicProducts[products.indexOf(product)]?.[0]||product.name):product.name;
const servingNoteFor=product=>language==='ar'?(product.servingNoteAr||product.servingNote||''):(product.servingNote||'');
const descriptionFor=product=>{const description=language==='ar'?(product.textAr||arabicProducts[products.indexOf(product)]?.[1]||product.text):product.text;const note=servingNoteFor(product);return note?description+' '+note+'.':description;};
const money = n => n.toFixed(2)+' '+tr('currency');
const photoPath = id => 'images/burgundy-'+id+(id==='chocolate-cheesecake'?'-v2':'')+'.webp';
const path = product => photoPath(product.image);
function renderCollections(){
  el('collection-home').hidden=isCollectionPage;
  el('collection-page').hidden=!isCollectionPage;
  document.querySelector('.hero').hidden=isCollectionPage;
  el('about').hidden=isCollectionPage;
  const grid=el('collection-grid'); grid.replaceChildren();
  collectionList.forEach(c=>{
    const link=document.createElement('a'); link.className='collection-card';link.href='?collection='+c.id+'#products';
    const cover=document.createElement('div');cover.className='collection-cover';
    const photo=document.createElement('img');photo.src='images/burgundy-collection-'+c.id+'.webp';photo.alt='';photo.loading='lazy';
    const wordmark=document.createElement('div');wordmark.className='collection-wordmark';wordmark.setAttribute('aria-hidden','true');
    wordmark.innerHTML='<img class="static-wordmark" src="images/cremorelli-wordmark.webp" alt="" width="1175" height="222">';
    cover.append(photo,wordmark);
    const caption=document.createElement('div');caption.className='collection-caption';
    const heading=document.createElement('h3');heading.textContent=c[language];
    const count=document.createElement('span');count.className='collection-count';count.textContent=c.products.length+' '+tr('itemsCount');
    const arrow=document.createElement('span');arrow.className='collection-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent=language==='ar'?'←':'→';
    const title=document.createElement('div');title.append(heading,count);caption.append(title,arrow);link.append(cover,caption);grid.append(link);
  });
  el('collection-title').textContent=activeCollection?activeCollection[language]:tr('desserts');
  const tabs=el('collection-tabs');tabs.replaceChildren();
  [{id:'all',en:'All desserts',ar:'جميع الحلويات'},...collectionList].forEach(c=>{
    const link=document.createElement('a');link.className='action';link.href='?collection='+c.id+'#products';link.textContent=c[language];
    if(c.id===requestedCollection)link.setAttribute('aria-current','page');
    tabs.append(link);
  });
  if(isCollectionPage)document.title=(activeCollection?activeCollection[language]:tr('desserts'))+' | CRÈMORELLI';
}
let current, quantity, photoIndex=0;
let basket = {};
try { basket = JSON.parse(localStorage.getItem('cremorelli-standard-cart-v1')) || {}; } catch {}
const favorites=new Set();
try {for(const id of JSON.parse(localStorage.getItem('milora-likes')||'[]')) favorites.add(id)}catch{}
let savedOnly=false;
function filterCards(){
  const term=el('search').value.trim().toLowerCase();
  let matches=0;
  products.forEach((p,i)=>{
    const visible=(!activeCollection||activeCollection.products.includes(p.image)) && (!savedOnly||favorites.has(p.image)) && (p.name+' '+p.text+' '+(p.nameAr||'')+' '+(p.textAr||'')+' '+(arabicProducts[i]||[]).join(' ')).toLowerCase().includes(term);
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
  el('menu').setAttribute('aria-label',tr(open?'menuClose':'menu'));
}
el('menu').onclick=()=>toggleMenu(el('menu').getAttribute('aria-expanded')!=='true');
el('nav').onclick=()=>toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
products.forEach((product,i)=>{
  const card = document.createElement('article');
  card.innerHTML = '<img><h3></h3><div class="line"><strong></strong><button>View Details</button></div>';
  card.querySelector('img').src = path(product);
  card.querySelector('img').alt = nameFor(product);
  card.querySelector('h3').textContent = nameFor(product);
  if(product.servingNote){const note=document.createElement('p');note.className='serving-note';note.textContent=servingNoteFor(product);card.querySelector('h3').after(note);}
  card.querySelector('strong').textContent = money(product.price);
  card.querySelector('button').textContent=tr('view');
  card.querySelector('button').onclick = ()=>showDetails(i);
  const heart=document.createElement('button');
  heart.className='heart';
  heart.setAttribute('aria-label',tr('favorite')+' '+nameFor(product));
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
    frame.setAttribute("aria-label",tr("view")+" · "+nameFor(product));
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
  el('name').textContent=nameFor(product);
  el('description').textContent=descriptionFor(product);
  photoIndex=0;
  updateDetailPhoto();
  el('size').selectedIndex=0;
  updatePrice();
  el('details').showModal();
  el('details').scrollTop=0;
}
function updateDetailPhoto(){
  const product=products[current], photos=[product.image,...(product.gallery||[])];
  el('picture').src=photoPath(photos[photoIndex]);
  el('picture').alt=nameFor(product);
  const multiple=photos.length>1;
  el('photo-next').hidden=!multiple;
  el('photo-next').textContent=language==='ar'?'‹':'›';
  el('photo-next').setAttribute('aria-label',language==='ar'?'الصورة التالية':'Next photo');
  el('photo-count').hidden=!multiple;
  el('photo-count').textContent=(photoIndex+1)+' / '+photos.length;
}
el('photo-next').onclick=()=>{const product=products[current];photoIndex=(photoIndex+1)%(1+(product.gallery||[]).length);updateDetailPhoto()};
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
    row.textContent=nameFor(products[i])+' · '+tr('standard')+' · '+money(subtotal);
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
      if(label===tr('remove')) btn.className='remove';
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
    control(tr('remove'),0);
    row.append(controls);
    list.append(row);
  }
  if(!count) list.textContent=tr('empty');
  el('bag').textContent=tr('cart')+' ('+count+')';
  el('review').hidden=!count;
  el('sum').textContent=tr('total')+': '+money(sum);
  try {localStorage.setItem('cremorelli-standard-cart-v1',JSON.stringify(basket))} catch {}
}
el('bag').onclick=()=>el('cart').showModal();
el('back').onclick=()=>el('cart').close();
renderCart();
filterCards();
// Pickup dates follow the Jordanian calendar, even on devices in other time zones.
function earliestPickupDate(now=new Date()){
  const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Amman',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
  const part=type=>Number(parts.find(p=>p.type===type).value);
  return new Date(Date.UTC(part('year'),part('month')-1,part('day')+1)).toISOString().slice(0,10);
}
function refreshPickupLimit(defaultDate=false){
  const pickup=el('pickup');
  pickup.min=earliestPickupDate();
  if(defaultDate&&(!pickup.value||pickup.value<pickup.min))pickup.value=pickup.min;
  pickup.setCustomValidity(pickup.value&&pickup.value<pickup.min?tr('pickupTooEarly'):'');
  return pickup;
}
el('pickup').addEventListener('input',()=>refreshPickupLimit());
el('pickup').addEventListener('focus',()=>refreshPickupLimit());
el('review').onclick=()=>{
  refreshPickupLimit(true);
  el('summary').textContent=receipt.join('\n')+'\n'+el('sum').textContent;
  el('cart').close();
  el('send-feedback').hidden=true;
  refreshSend();
  el('draft').showModal();
};
el('edit').onclick=()=>{el('draft').close();el('bag').click()};
let locationStatus='';
function setLocationStatus(key){
  locationStatus=key;
  el('location-feedback').hidden=!key;
  el('location-feedback').textContent=key?tr(key):'';
}
el('get-location').onclick=()=>{
  if(!navigator.geolocation){setLocationStatus('locationError');return}
  setLocationStatus('locating');el('get-location').disabled=true;
  navigator.geolocation.getCurrentPosition(({coords})=>{
    el('customer-location').value='https://www.google.com/maps?q='+coords.latitude.toFixed(6)+','+coords.longitude.toFixed(6);
    el('customer-location').setCustomValidity('');
    el('get-location').disabled=false;setLocationStatus('locationSuccess');
  },()=>{el('get-location').disabled=false;setLocationStatus('locationError')},{enableHighAccuracy:false,timeout:12000,maximumAge:60000});
};
for(const key of ['customer-name','customer-phone','customer-location'])el(key).addEventListener('input',()=>el(key).setCustomValidity(''));
const paymentKeys={visa:['paymentVisaInfo','paymentVisaRequest'],cliq:['paymentCliqInfo','paymentCliqRequest'],cash:['paymentCashInfo','paymentCashRequest']};
const selectedPayment=()=>document.querySelector('input[name="payment-method"]:checked')?.value;
function refreshPayment(){
  const selected=selectedPayment();
  el('payment-info').textContent=tr(paymentKeys[selected]?.[0]||'choosePayment');
  document.querySelectorAll('input[name="payment-method"]').forEach(radio=>radio.setCustomValidity(''));
}
document.querySelectorAll('input[name="payment-method"]').forEach(radio=>radio.addEventListener('change',refreshPayment));
function validPayment(){
  const first=document.querySelector('input[name="payment-method"]');
  first.setCustomValidity(paymentKeys[selectedPayment()]?'':tr('missingPayment'));
  return first.reportValidity();
}
function validRequest(){
  if(!receipt.length)return false;
  const name=el('customer-name'),phone=el('customer-phone'),location=el('customer-location');
  const normalized=phone.value.trim().replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-0x660)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-0x6f0));
  const digits=normalized.replace(/[^0-9]/g,'');
  const phoneOK=/^\+?[0-9][0-9 ()-]*$/.test(normalized)&&digits.length>=8&&digits.length<=15;
  name.setCustomValidity(name.value.trim()?'':tr('missingName'));
  phone.setCustomValidity(phoneOK?'':tr('invalidPhone'));
  location.setCustomValidity(location.value.trim()?'':tr('missingLocation'));
  const pickup=refreshPickupLimit();
  return name.reportValidity()&&phone.reportValidity()&&location.reportValidity()&&pickup.reportValidity()&&validPayment();
}
function formatOrder(isDraft){
  return [isDraft?'CRÈMORELLI | '+tr('draftHeader'):tr('inquiryHeader'),el('summary').textContent,
    tr('customerName')+': '+(el('customer-name').value.trim()||tr('notSelected')),
    tr('customerPhone')+': '+(el('customer-phone').value.trim()||tr('notSelected')),
    tr('customerLocation')+': '+(el('customer-location').value.trim()||tr('notSelected')),
    tr('pickup')+': '+(el('pickup').value||tr('notSelected')),
    tr('requests')+': '+(el('notes').value.trim()||tr('notSelected')),
    tr('paymentMethod')+': '+tr(paymentKeys[selectedPayment()]?.[1]||'notSelected'),tr('noPaymentYet'),isDraft?tr('draftDisclaimer'):tr('inquiryDisclaimer')].join('\n\n');
}
Object.assign(dictionaries.en,{submitRequest:'Submit',submitNote:'Step 1: save your order to CRÈMORELLI. Step 2: send it to us on WhatsApp (required).',sending:'Submitting…',submitted:'✓ Your order was received successfully!',orderReference:'Order reference',sendFailed:'We could not save your order. Please try again.',whatsappTitle:'One last step',whatsappRequired:'Your order is saved in our system. Send the prepared message to us on WhatsApp to complete your request.',whatsappSend:'Send to WhatsApp',whatsappInstructions:'In WhatsApp, tap Send. We cannot automatically send the message for you.',whatsappDone:'Back to menu',contactPreview:'Made to order · CRÈMORELLI confirms availability and final price.',contactCart:'Review your cart and submit your order.',orderGuideNote:'Arabic guide · 36 seconds'});
Object.assign(dictionaries.ar,{submitRequest:'إرسال الطلب',submitNote:'الخطوة ١: سجّل طلبك لدى كريموريلي. الخطوة ٢: أرسل الطلب إلينا عبر واتساب (إلزامي).',sending:'جاري الإرسال…',submitted:'✓ تم استلام طلبك بنجاح!',orderReference:'رقم الطلب',sendFailed:'تعذر حفظ طلبك. يرجى المحاولة مرة أخرى.',whatsappTitle:'خطوة أخيرة',whatsappRequired:'تم حفظ طلبك في نظامنا. لإكمال الطلب، أرسل الرسالة الجاهزة إلينا عبر واتساب.',whatsappSend:'إرسال عبر واتساب',whatsappInstructions:'داخل واتساب اضغط إرسال. لا يتم إرسال الرسالة تلقائيًا.',whatsappDone:'العودة إلى القائمة',contactPreview:'حلويات تُحضّر حسب الطلب · نؤكد التوفر والسعر النهائي.',contactCart:'راجع سلتك وأرسل الطلب.',orderGuideNote:'فيديو شرح بالعربية · ٣٦ ثانية'});
const orderApi='https://eilora-api-staging.up.railway.app';
let submitting=false,lastRequest=null,lastOrder=null,waOpened=false;
function refreshSend(){
  el('send-order').disabled=submitting||!receipt?.length;
  el('send-order').textContent=tr(submitting?'sending':'submitRequest');
  el('send-note').textContent=tr('submitNote');
  document.querySelector('[data-i18n="previewOnly"]').textContent=tr('orderRequest');
  document.querySelector('[data-i18n="previewNote"]').textContent=tr('contactPreview');
  document.querySelector('[data-i18n="cartNote"]').textContent=tr('contactCart');
  setLocationStatus(locationStatus);
  if(lastOrder)el('saved-ref').textContent=tr('orderReference')+': '+lastOrder.code;
}
function showSaved(result,message){
  lastOrder=result;waOpened=false;
  el('saved-ref').textContent=tr('orderReference')+': '+result.code;
  el('whatsapp-link').href='https://wa.me/'+orderContact.recipient+'?text='+encodeURIComponent('CRÈMORELLI · '+result.code+'\n\n'+message);
  el('whatsapp-done').disabled=true;
  el('draft').close();
  el('whatsapp-step').showModal();
}
el('whatsapp-link').addEventListener('click',()=>{waOpened=true;el('whatsapp-done').disabled=false});
el('whatsapp-step').addEventListener('cancel',event=>{if(!waOpened)event.preventDefault()});
el('whatsapp-done').onclick=()=>{if(waOpened){el('whatsapp-step').close();lastOrder=null;el('whatsapp-link').removeAttribute('href')}};
el('send-order').onclick=async()=>{
  if(submitting||!validRequest())return;
  const items=Object.entries(basket).map(([key,quantity])=>{const [slug,i]=key.split(':');const product=products.find(p=>p.image===slug);return product&&sizes[i]&&Number.isSafeInteger(quantity)&&quantity>=1?{slug,size:sizes[i],quantity,expected_price:product.price+extras[i]}:null;}).filter(Boolean);
  const payload={customer_name:el('customer-name').value.trim(),phone:el('customer-phone').value.trim(),location:el('customer-location').value.trim(),pickup_date:el('pickup').value,notes:el('notes').value.trim(),payment_method:selectedPayment(),items};
  const fingerprint=JSON.stringify(payload),messageSnapshot=formatOrder(false);
  if(lastRequest?.fingerprint!==fingerprint)lastRequest={fingerprint,key:globalThis.crypto?.randomUUID?.()||('req-'+Date.now()+'-'+Math.random().toString(36).slice(2))};
  payload.request_key=lastRequest.key;
  submitting=true;el('send-feedback').hidden=true;refreshSend();
  // Disable closing or editing while awaiting a result, preventing duplicate requests.
  const controls=[...el('draft').querySelectorAll('button,input,textarea')];const oldDisabled=controls.map(c=>c.disabled);controls.forEach(c=>c.disabled=true);
  try{
    const response=await fetch(orderApi+'/api/orders',{credentials:'omit',method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
    const result=await response.json();
    if(!response.ok)throw Error(typeof result.detail==='string'?result.detail:tr('sendFailed'));
    if(typeof result.code!=='string'||!Number.isInteger(result.total)||result.payment_collected!==false)throw Error(tr('sendFailed'));
    lastRequest=null;basket={};renderCart();showSaved(result,messageSnapshot);
  }catch(error){el('send-feedback').className='order-feedback error';el('send-feedback').textContent=tr('sendFailed')+(error.message&&error.message!==tr('sendFailed')?' · '+error.message:'');el('send-feedback').hidden=false;}
  finally{controls.forEach((c,i)=>c.disabled=oldDisabled[i]);submitting=false;refreshSend();}
};
el('draft').addEventListener('cancel',event=>{if(submitting)event.preventDefault()});
el('download').onclick=()=>{
  if(!refreshPickupLimit().reportValidity())return;
  const text=formatOrder(true);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));
  a.download='CRÈMORELLI-draft.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};


function applyLanguage(){
  document.documentElement.lang=language;
  document.documentElement.dir=language==='ar'?'rtl':'ltr';
  document.title=language==='ar'?'CRÈMORELLI | كيك وحلويات':'CRÈMORELLI | Cakes & Desserts';
  document.querySelectorAll('[data-i18n]').forEach(node=>node.textContent=tr(node.dataset.i18n));
  document.querySelectorAll('[data-placeholder]').forEach(node=>node.placeholder=tr(node.dataset.placeholder));
  document.querySelectorAll('[data-aria]').forEach(node=>node.setAttribute('aria-label',tr(node.dataset.aria)));
  const langButton=el('language');
  langButton.textContent=language==='ar'?'EG':'AR';
  langButton.setAttribute('aria-label',tr('language')); langButton.title=tr('language');
  products.forEach((product,i)=>{
    const card=el('grid').children[i], name=nameFor(product);
    card.querySelector('h3').textContent=name;
    const servingNote=card.querySelector('.serving-note');if(servingNote)servingNote.textContent=servingNoteFor(product);
    card.querySelector('img').alt=name;
    card.querySelector('.cake-preview').setAttribute('aria-label',tr('view')+' · '+name);
    card.querySelector('.line strong').textContent=money(product.price);
    card.querySelector('.line button').textContent=tr('view');
    card.querySelector('.heart').setAttribute('aria-label',tr('favorite')+' '+name);
  });
  toggleMenu(false);
  renderCollections();renderCart();filterCards();refreshSend();refreshPayment();refreshPickupLimit();
  if(current!==undefined && el('details').open){
    el('name').textContent=nameFor(products[current]); el('description').textContent=descriptionFor(products[current]); updateDetailPhoto(); updatePrice();
  }
  if(el('draft').open)el('summary').textContent=receipt.join('\n')+'\n'+el('sum').textContent;
  applyTheme();
  try{localStorage.setItem('eilora-lang',language)}catch{}
}
function applyTheme(){
  document.documentElement.dataset.theme=theme;
  const button=el('theme'),dark=theme==='dark';
  button.querySelector('span').textContent=dark?'☀':'☾';
  button.title=tr(dark?'light':'dark');
  button.setAttribute('aria-label',button.title);
  button.setAttribute('aria-pressed',String(dark));
  try{localStorage.setItem('eilora-theme',theme)}catch{}
}
el('language').onclick=()=>{language=language==='ar'?'en':'ar';applyLanguage()};
el('theme').onclick=()=>{theme=theme==='dark'?'light':'dark';applyTheme()};
applyLanguage();

// A native, accessible video dialog; playback starts only when the customer presses Play.
const guide=el('order-guide'), guideVideo=el('order-guide-video');
let guideOpener=null;
document.querySelectorAll('[data-order-guide]').forEach(button=>{
  button.addEventListener('click',()=>{
    guideOpener=button;
    if(!guide.open)guide.showModal();
  });
});
guide.addEventListener('close',()=>{
  guideVideo.pause();
  if(guideOpener?.getClientRects().length)guideOpener.focus({preventScroll:true});
  else if(guideOpener)el('menu').focus({preventScroll:true});
});
guide.addEventListener('click',event=>{
  if(event.target!==guide)return;
  const r=guide.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)guide.close();
});
const showVideoFallback=()=>{guide.querySelector('.order-guide-fallback').hidden=false};
guideVideo.addEventListener('error',showVideoFallback);
guideVideo.querySelector('source').addEventListener('error',showVideoFallback);

