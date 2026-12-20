// VNM TRADE storefront (live Supabase data; sample products shown only if the shop is empty)
const SAMPLE=[
{id:1,n:{en:'Noise-Cancelling Headphones',bn:'নয়েজ-ক্যান্সেলিং হেডফোন',ar:'سماعات عازلة للضوضاء',es:'Auriculares con cancelación de ruido'},c:'electronics',p:89,e:'🎧'},
{id:2,n:{en:'4K Action Camera',bn:'৪কে অ্যাকশন ক্যামেরা',ar:'كاميرا حركة 4K',es:'Cámara de acción 4K'},c:'electronics',p:129,e:'📷'},
{id:3,n:{en:'Brake Pad Set',bn:'ব্রেক প্যাড সেট',ar:'طقم فحمات الفرامل',es:'Juego de pastillas de freno'},c:'parts',p:45,e:'⚙️'},
{id:4,n:{en:'LED Headlight Kit',bn:'এলইডি হেডলাইট কিট',ar:'طقم مصابيح LED',es:'Kit de faros LED'},c:'parts',p:62,e:'💡'},
{id:5,n:{en:'Remote Control Car',bn:'রিমোট কন্ট্রোল গাড়ি',ar:'سيارة تحكم عن بعد',es:'Coche teledirigido'},c:'toys',p:34,e:'🚙'},
{id:6,n:{en:'Building Blocks 500pc',bn:'বিল্ডিং ব্লক ৫০০',ar:'مكعبات بناء 500',es:'Bloques de construcción 500'},c:'toys',p:25,e:'🧱'},
{id:7,n:{en:'Premium Gift Box',bn:'প্রিমিয়াম গিফট বক্স',ar:'علبة هدايا فاخرة',es:'Caja de regalo premium'},c:'gifts',p:39,e:'🎁'},
{id:8,n:{en:'Used Sedan (Inquire)',bn:'ব্যবহৃত সেডান (জিজ্ঞাসা)',ar:'سيارة سيدان مستعملة (استفسر)',es:'Sedán usado (consultar)'},c:'vehicles',p:6500,e:'🚗'}];
const CATS=[['electronics','🔌'],['vehicles','🚗'],['parts','⚙️'],['toys','🧸'],['gifts','🎁'],['trade','🚢']];
const T={
en:{search:'Search products',cart:'Cart',account:'Account',h1:'Goods from every port, one trusted counter.',sub:'Electronics, vehicles, parts, toys and gifts for you. Bulk and export orders for your business.',shop:'Shop now',quote:'Request a bulk quote',featured:'Featured products',add:'Add to cart',rfqT:'Import / export and bulk orders',rfqP:'Tell us what you need and where it ships. We reply with pricing and shipping terms.',name:'Your name',country:'Destination country',msg:'Product, quantity, terms (FOB, CIF…)',send:'Send request',sent:'Request received. We will reply by email.',total:'Total',checkout:'Checkout',close:'Close',empty:'Your cart is empty.',electronics:'Electronics',vehicles:'Vehicles',parts:'Vehicle parts',toys:'Toys',gifts:'Gifts',trade:'Import / Export'},
bn:{search:'পণ্য খুঁজুন',cart:'কার্ট',account:'অ্যাকাউন্ট',h1:'প্রতিটি বন্দর থেকে পণ্য, এক বিশ্বস্ত ঠিকানা।',sub:'আপনার জন্য ইলেকট্রনিক্স, যানবাহন, যন্ত্রাংশ, খেলনা ও উপহার। ব্যবসার জন্য বাল্ক ও রপ্তানি অর্ডার।',shop:'কেনাকাটা করুন',quote:'বাল্ক কোটেশন চান',featured:'নির্বাচিত পণ্য',add:'কার্টে যোগ করুন',rfqT:'আমদানি / রপ্তানি ও বাল্ক অর্ডার',rfqP:'কী দরকার এবং কোথায় পাঠাতে হবে জানান। আমরা দাম ও শিপিং শর্ত জানাব।',name:'আপনার নাম',country:'গন্তব্য দেশ',msg:'পণ্য, পরিমাণ, শর্ত (FOB, CIF…)',send:'অনুরোধ পাঠান',sent:'অনুরোধ পেয়েছি। ইমেইলে উত্তর দেব।',total:'মোট',checkout:'চেকআউট',close:'বন্ধ',empty:'কার্ট খালি।',electronics:'ইলেকট্রনিক্স',vehicles:'যানবাহন',parts:'যানবাহনের যন্ত্রাংশ',toys:'খেলনা',gifts:'উপহার',trade:'আমদানি / রপ্তানি'},
ar:{search:'ابحث عن المنتجات',cart:'السلة',account:'حسابي',h1:'بضائع من كل ميناء، في مكان واحد موثوق.',sub:'إلكترونيات ومركبات وقطع غيار وألعاب وهدايا لك، وطلبات الجملة والتصدير لعملك.',shop:'تسوق الآن',quote:'اطلب عرض سعر بالجملة',featured:'منتجات مميزة',add:'أضف إلى السلة',rfqT:'الاستيراد والتصدير وطلبات الجملة',rfqP:'أخبرنا بما تحتاج وإلى أين يُشحن، وسنرد بالأسعار وشروط الشحن.',name:'اسمك',country:'بلد الوجهة',msg:'المنتج والكمية والشروط (FOB, CIF…)',send:'أرسل الطلب',sent:'تم استلام طلبك وسنرد عبر البريد.',total:'الإجمالي',checkout:'إتمام الشراء',close:'إغلاق',empty:'السلة فارغة.',electronics:'إلكترونيات',vehicles:'مركبات',parts:'قطع غيار',toys:'ألعاب',gifts:'هدايا',trade:'استيراد / تصدير'},
es:{search:'Buscar productos',cart:'Carrito',account:'Cuenta',h1:'Productos de todos los puertos, un solo mostrador de confianza.',sub:'Electrónica, vehículos, repuestos, juguetes y regalos. Pedidos mayoristas y de exportación para tu negocio.',shop:'Comprar ahora',quote:'Solicitar cotización mayorista',featured:'Productos destacados',add:'Añadir al carrito',rfqT:'Importación / exportación y pedidos al por mayor',rfqP:'Dinos qué necesitas y a dónde se envía. Responderemos con precios y condiciones.',name:'Tu nombre',country:'País de destino',msg:'Producto, cantidad, condiciones (FOB, CIF…)',send:'Enviar solicitud',sent:'Solicitud recibida. Responderemos por correo.',total:'Total',checkout:'Pagar',close:'Cerrar',empty:'Tu carrito está vacío.',electronics:'Electrónica',vehicles:'Vehículos',parts:'Repuestos',toys:'Juguetes',gifts:'Regalos',trade:'Importación / Exportación'}};
const SB=supabase.createClient('https://hqkqkytrwukwwmjbnnkc.supabase.co','sb_publishable_Jx3MiygqlXBmohDXT_O5rA_ybPTrLVk');
Object.assign(T.en,{inquire:'Request quote',specs:'Specifications',placeOrder:'Place order',orderOk:'Order placed. We will email you to confirm payment and shipping.',fullname:'Full name',phone:'Phone',addr:'Full delivery address',demo:'Demo products only. Add real products in the admin panel to enable orders.',pay:'Payment: bank transfer or cash on delivery, confirmed by email.',all:'All',instock:'In stock',out:'Out of stock'});
const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let lang=store.get('lang','en'),cur=store.get('cur','USD'),theme=store.get('theme','dark'),cart=store.get('cart',{}),P=[],demo=false,cat='';
let rates={USD:1,EUR:.92,GBP:.79,BDT:120,INR:83,AED:3.67,SAR:3.75,CNY:7.2,JPY:150,CAD:1.36,AUD:1.5};
const t=k=>(T[lang]&&T[lang][k])||T.en[k]||k;
const money=usd=>{try{return new Intl.NumberFormat(lang,{style:'currency',currency:cur}).format(usd*(rates[cur]||1))}catch(e){return usd.toFixed(2)+' USD'}};
const nm=p=>(p.n&&(p.n[lang]||p.n.en))||'';
const ds=p=>(p.d&&(p.d[lang]||p.d.en))||'';
const toast=m=>{const e=$('#toast');e.textContent=m;e.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>e.style.display='none',3500)};
const norm=p=>({id:p.id,n:p.name,d:p.description,c:p.categories?.slug,p:+p.price_usd,old:p.compare_price_usd?+p.compare_price_usd:0,stock:p.stock,mode:p.mode,specs:p.specs,sku:p.sku,imgs:(p.product_images||[]).sort((a,b)=>a.sort-b.sort).map(i=>i.url)});
async function load(){
 try{const r=await SB.from('products').select('*,product_images(url,sort),categories(slug)').eq('active',true).order('created_at',{ascending:false});P=(r.data||[]).map(norm)}catch(e){}
 if(!P.length){demo=true;P=SAMPLE.map(p=>({id:'s'+p.id,n:p.n,d:null,c:p.c,p:p.p,old:0,stock:99,mode:p.c==='vehicles'?'inquiry':'cart',specs:null,imgs:[],e:p.e}))}
 render();
}
function curOpts(){$('#cur').innerHTML=Object.keys(rates).sort().map(c=>`<option ${c===cur?'selected':''}>${c}</option>`).join('')}
function render(){
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.documentElement.dataset.theme=theme;
 $$('[data-i]').forEach(e=>e.textContent=t(e.dataset.i));$$('[data-ph]').forEach(e=>e.placeholder=t(e.dataset.ph));
 const CT=[['catAll','']].slice(1).concat(CATS);
 $('#cats').innerHTML=CATS.map(([k,e])=>`<a class="cat" href="#products" data-cat="${k}"><span>${e}</span>${t(k)}</a>`).join('');
 $('#chips').innerHTML=[['',t('all')],...CATS.map(([k])=>[k,t(k)])].map(([k,l])=>`<button class="${k===cat?'on':''}" data-cat="${k}">${l}</button>`).join('');
 const q=$('#q').value.toLowerCase();
 const list=P.filter(p=>(!cat||p.c===cat)&&(!q||nm(p).toLowerCase().includes(q)));
 $('#grid').innerHTML=list.map(p=>`<article class="card"><div class="pic" data-open="${esc(p.id)}">${p.imgs[0]?`<img src="${esc(p.imgs[0])}" alt="" loading="lazy">`:(p.e||'📦')}</div><div class="b"><h3>${esc(nm(p))}</h3><div class="price">${money(p.p)}${p.old?` <s class="old">${money(p.old)}</s>`:''}</div>${p.mode==='cart'?`<button class="btn" data-add="${esc(p.id)}">${t('add')}</button>`:`<button class="btn ghost" data-open="${esc(p.id)}">${t('inquire')}</button>`}</div></article>`).join('')||`<p class="mut">—</p>`;
 let tot=0,n=0;const rows=Object.keys(cart).map(id=>{const p=P.find(x=>x.id===id);if(!p)return'';n+=cart[id];tot+=p.p*cart[id];return `<div class="row"><span>${esc(nm(p))}</span><span class="qty"><button data-q="${esc(id)}" data-d="-1">−</button> ${cart[id]} <button data-q="${esc(id)}" data-d="1">+</button></span><span>${money(p.p*cart[id])}</span></div>`}).join('');
 $('#items').innerHTML=rows||`<p>${t('empty')}</p>`;$('#tot').textContent=money(tot);$('#cnt').textContent=n;$('#lang').value=lang;
}
function addC(id,d=1){const p=P.find(x=>x.id===id);if(!p)return;cart[id]=Math.min(p.stock??99,(cart[id]||0)+d);if(cart[id]<=0)delete cart[id];store.set('cart',cart);render()}
function openP(id){const p=P.find(x=>x.id===id);if(!p)return;
 if(!demo)SB.rpc('bump_view',{pid:id}).then(()=>{},()=>{});
 const sp=Object.entries(p.specs||{}).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('');
 const buy=p.mode==='cart'?(p.stock>0?`<button class="btn" data-add="${esc(p.id)}">${t('add')}</button>`:`<b>${t('out')}</b>`):`<button class="btn" data-inq="${esc(p.id)}">${t('inquire')}</button>`;
 $('#pm .in').innerHTML=`<button class="x" data-xc>×</button><div class="pd"><div>${p.imgs[0]?`<img class="main" id="mainimg" src="${esc(p.imgs[0])}" alt="">`:`<div class="main">${p.e||'📦'}</div>`}<div class="ths">${p.imgs.length>1?p.imgs.map(u=>`<img src="${esc(u)}" data-th="${esc(u)}" alt="">`).join(''):''}</div></div>
 <div><h2 style="margin-top:0">${esc(nm(p))}</h2><div class="price" style="font-size:1.4rem">${money(p.p)}${p.old?` <s class="old">${money(p.old)}</s>`:''}</div>
 <p class="mut">${p.mode==='cart'?(p.stock>0?t('instock'):t('out')):''}${p.sku?' · '+esc(p.sku):''}</p><p>${esc(ds(p))}</p>${sp?`<h3>${t('specs')}</h3><table>${sp}</table>`:''}${buy}</div></div>`;
 $('#pm').hidden=false}
document.addEventListener('click',e=>{const g=e.target;let el;
 if(el=g.closest('[data-add]')){addC(el.dataset.add);$('#pm').hidden=true;$('#drawer').classList.add('open')}
 else if(el=g.closest('[data-open]'))openP(el.dataset.open);
 else if(el=g.closest('[data-cat]')){cat=el.dataset.cat;render()}
 else if(el=g.closest('[data-q]'))addC(el.dataset.q,+el.dataset.d);
 else if(el=g.closest('[data-th]'))$('#mainimg').src=el.dataset.th;
 else if(el=g.closest('[data-inq]')){const p=P.find(x=>x.id===el.dataset.inq);$('#pm').hidden=true;$('#rfqForm [name=msg]').value='Inquiry: '+nm(p)+(p.sku?' ('+p.sku+')':'')+' – ';location.hash='#rfq'}
 if(g.hasAttribute&&g.hasAttribute('data-x'))g.hidden=true;
 const x=g.closest('[data-xc]');if(x)x.closest('.ov').hidden=true;
});
$('#cartBtn').onclick=()=>$('#drawer').classList.add('open');
$('#close').onclick=()=>$('#drawer').classList.remove('open');
$('#checkout').onclick=()=>{if(!Object.keys(cart).length)return toast(t('empty'));$('#co').hidden=false};
$('#lang').onchange=e=>{lang=e.target.value;store.set('lang',lang);render()};
$('#cur').onchange=e=>{cur=e.target.value;store.set('cur',cur);render()};
$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';store.set('theme',theme);render()};
$('#q').oninput=render;
$('#coForm').onsubmit=async e=>{e.preventDefault();if(demo)return toast(t('demo'));const f=new FormData(e.target);
 const{error}=await SB.rpc('place_order',{p_email:f.get('email'),p_currency:cur,p_shipping:{name:f.get('name'),phone:f.get('phone'),address:f.get('address'),country:f.get('country')},p_items:Object.entries(cart).map(([id,qty])=>({id,qty}))});
 if(error)return toast(error.message);
 cart={};store.set('cart',cart);$('#co').hidden=true;$('#drawer').classList.remove('open');toast(t('orderOk'));e.target.reset();load()};
$('#rfqForm').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target);
 const{error}=await SB.from('quotes').insert({name:f.get('name'),email:f.get('email'),country:f.get('country'),message:f.get('msg')});
 if(error)return toast(error.message);const m=$('#rfqOk');m.hidden=false;m.textContent=t('sent');e.target.reset()};
$('#yr').textContent=new Date().getFullYear();
curOpts();render();load();
SB.auth.getSession().then(({data})=>{if(data.session)$('#coForm [name=email]').value=data.session.user.email}).catch(()=>{});
fetch('https://open.er-api.com/v6/latest/USD').then(r=>r.json()).then(d=>{if(d&&d.rates){rates=d.rates;curOpts();render()}}).catch(()=>{});
