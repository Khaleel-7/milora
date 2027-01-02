// Add new items at the end. Keep existing image names stable.
// Standard-size catalog, in JOD.
const products = [
  {name:'Chocolate Cake', image:'chocolate-cake', price:15, text:'Rich ring-shaped chocolate cake with glossy chocolate ganache and finely grated chocolate.', nameAr:'كيكة الشوكولاتة', textAr:'كيكة شوكولاتة دائرية غنية بغاناش الشوكولاتة اللامع وبرش الشوكولاتة.'},
  {name:'Biscuit Caramel Flan', image:'biscuit-caramel-flan', price:16, text:'A silky biscuit flan topped with a glossy layer of caramel.'},
  {name:'Lemon Poppy Seed Cake', image:'lemon-poppy-seed-cake', price:18, text:'Lemon and poppy seed cake finished with frosting and lemon slices.'},
  {name:'Chocolate Cheesecake', image:'chocolate-cheesecake', price:20, text:'Rich chocolate cheesecake with a dark cookie crumb base, glossy ganache drips, cocoa frosting and chocolate shavings.', nameAr:'تشيز كيك الشوكولاتة', textAr:'تشيز كيك شوكولاتة غني بقاعدة بسكويت داكنة، وغاناش شوكولاتة لامع، وكريمة كاكاو وبرش شوكولاتة.'},
  {name:'Lazy Cake', image:'lazy-cake', price:13, text:'Chocolate biscuit cake with a smooth chocolate coating and a sprinkle of golden biscuit crumbs.'},
  {"name":"Olive Oil & Anise Ka'ak","image":"kaak-rings","price":10,"text":"Golden traditional ka'ak rings flavored with olive oil and anise, with a crisp baked finish.","nameAr":"كعك فلاحي بزيت الزيتون واليانسون","textAr":"حلقات كعك فلاحي ذهبية بزيت الزيتون واليانسون، بقوام مقرمش."},
  {"name":"Banoffee Balls","image":"banoffee-balls","gallery":["banoffee-balls-detail"],"price":10,"servingNote":"Box of 15 pieces","servingNoteAr":"علبة ١٥ حبة","text":"Banana, toffee and digestive biscuit bites coated in chocolate, finished with delicate drizzles.","nameAr":"كرات البانوفي","textAr":"كرات الموز والتوفي وبسكويت الدايجستف المغطاة بالشوكولاتة والمزينة بخطوط رقيقة."},
  {"name":"Assorted Cupcakes","image":"cupcakes","price":15,"text":"An assortment of decorated vanilla and chocolate cupcakes with colorful frosting and playful toppings.","nameAr":"كب كيك مشكّل","textAr":"تشكيلة كب كيك بالفانيلا والشوكولاتة مزينة بالكريمة الملونة وإضافات مرحة."},
  {"name":"Filled Village Ka'ak","image":"filled-kaak","price":12,"text":"Traditional golden baked ka'ak bites with a rich filling and a lightly seeded crust.","nameAr":"كعك فلاحي محشي","textAr":"قطع كعك فلاحي ذهبية بحشوة غنية وعجينة مزينة بالحبوب."},
  {"name":"Kit Kat-Style Fingers","image":"kitkat-fingers","price":10,"text":"Crispy layered wafer fingers with a smooth chocolate coating.","nameAr":"أصابع الكت كات","textAr":"أصابع ويفر مقرمشة بطبقات متتالية وغطاء شوكولاتة ناعم."},
  {"name":"Toffee Cake","image":"toffee-cake","price":17,"text":"A rich, moist cake topped with a generous glossy toffee sauce.","nameAr":"كيكة التوفي","textAr":"كيكة غنية وطرية مغطاة بطبقة سخية من صوص التوفي اللامع."},
  {"name":"Chocolate Fondant","image":"chocolate-fondant","price":12,"text":"Individual rich chocolate cakes with a warm soft center, beautifully presented.","nameAr":"تشوكليت فوندان","textAr":"كيكات شوكولاتة فردية غنية بقلب دافئ وطري، بتقديم أنيق.","servingNote":"3 mini cakes per clay pot","servingNoteAr":"٣ كيكات داخل الفخارة الواحدة"}
];
const sizes = ['Standard'];
const extras = [0];

