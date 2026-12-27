(function(){
'use strict';
var D=window.DJJ;
var T={
es:{nBeb:'Bebidas',drinks:'Bebidas',alT:'Alérgenos',alAsk:'Consultar al personal',alNote:'Si un plato no indica alérgenos, o si tienes alguna alergia o intolerancia, pregunta a nuestro personal antes de pedir.',alSub:'Según el Reglamento (UE) 1169/2011',alN:['Gluten','Crustáceos','Huevo','Pescado','Cacahuete','Soja','Lácteos','Frutos de cáscara','Apio','Mostaza','Sésamo','Sulfitos','Altramuces','Moluscos'],sticker:'PIDE ONLINE · DESDE 1992 · ',skip:'Saltar a la carta',nCarta:'Carta',nMenus:'Menús',nNos:'Nosotros',nVis:'Visítanos',nSel:'Sellos',nRev:'Google Maps',revBtn:'Valóranos en Google Maps',revF:'Valóranos en Google Maps',kRev:'Valóranos en Google Maps',selF:'Tarjeta de sellos',priv:'Privacidad',orderLg:'Pedir a domicilio',orderSm:'Pedir',ourWeb:'Nuestra web',
 kicker:'Cocina china en Sant Cugat desde 1992',seeMenu:'Ver la carta',prev:'Plato anterior',next:'Plato siguiente',
 bandH:'Cocina china de siempre, <em>servida con calma.</em>',f1:'Más de 30 años en la Rambla de Can Mora.',f2:'Una carta amplia: dim sum, wok, pato Pekín y sopas.',f3:'Comer aquí, recoger o pedir a domicilio.',
 all:'Todo',dishes:'platos',share:'Compartir',shareSub:'La forma más fácil de probar un poco de todo.',dia:'Menú del día',diaStamp:'Lunes a viernes<br>mediodía',holidays:'Excepto festivos',
 storyK:'Nuestra historia',storyH:'Más de 30 años en la Rambla de Can Mora',storyP:'Abrimos en 1992. Desde entonces cocinamos los mismos platos que nos pedían las familias de Sant Cugat: arroz tres delicias, pato a la naranja, dim sum al vapor.',
 call:'Llamar',orderWeb:'Pedir en nuestra web',salaAlt:'Sala del restaurante',hours:'Horario',hoursT:'Lunes a viernes<br>12:00–16:00 · 19:15–23:00<br>Fines de semana y festivos<br>12:00–16:30 · 19:15–23:30<br><span style="color:#BFD3F5">Martes cerrado, excepto festivos</span>',addr:'Dirección',phone:'Teléfono',
 copy:'© Da Jiang Jin · Web oficial · Restaurante chino en Sant Cugat del Vallès',close:'Cerrar',orderDish:'Pedir este plato',no:'Nº',
 ticker:'大江進 // DESDE 1992 // RAMBLA DE CAN MORA 10 // DIM SUM // PATO PEKÍN // WOK // 935 89 03 80 //',
 reel:['幸運餅','Shao mai · 燒賣','Wan tun · 炸雲吞','Wok · 鑊氣','Kuo tie · 鍋貼','La sala · 餐廳'],
 rows:[['Primero','Ensalada china · Ensalada chef · Ensalada con rollo de primavera · Rollo de primavera · Sopa del día'],['Segundo','Cerdo agridulce · Cerdo con champiñones · Pollo al limón · Pollo con salsa de curry · Pollo con almendras · Muslo de pollo estilo chino · Ternera con setas variadas · Ternera con verduras · Verduras salteadas · Setas variadas salteadas · Pato asado (suplemento 2 €)'],['Acompañamiento','Arroz tres delicias · Tallarines salteados · Patatas fritas'],['Bebida','Cerveza · Agua mineral · Refresco · Copa de vino · Té chino'],['Postre','Flan · Helado · Polo almendrado · Plátano frito · Lichis · Café · Té o infusión']],
 title:'Da Jiang Jin | Restaurante chino en Sant Cugat · Web oficial',desc:'Web oficial de Da Jiang Jin (大江進), restaurante chino en Sant Cugat del Vallès desde 1992. Carta con fotos, menús, dim sum y pato Pekín. Reservas: 935 89 03 80.'},
ca:{nBeb:'Begudes',drinks:'Begudes',alT:'Al·lèrgens',alAsk:'Consulteu el personal',alNote:'Si un plat no indica al·lèrgens, o si tens alguna al·lèrgia o intolerància, pregunta al nostre personal abans de demanar.',alSub:'Segons el Reglament (UE) 1169/2011',alN:['Gluten','Crustacis','Ou','Peix','Cacauet','Soja','Lactis','Fruits de closca','Api','Mostassa','Sèsam','Sulfits','Tramussos','Mol·luscs'],sticker:'DEMANA EN LÍNIA · DES DE 1992 · ',skip:'Salta a la carta',nCarta:'Carta',nMenus:'Menús',nNos:'Nosaltres',nVis:'Visita’ns',nSel:'Segells',nRev:'Google Maps',revBtn:'Valora’ns a Google Maps',revF:'Valora’ns a Google Maps',kRev:'Valora’ns a Google Maps',selF:'Targeta de segells',priv:'Privacitat',orderLg:'Demanar a domicili',orderSm:'Demanar',ourWeb:'La nostra web',
 kicker:'Cuina xinesa a Sant Cugat des de 1992',seeMenu:'Veure la carta',prev:'Plat anterior',next:'Plat següent',
 bandH:'Cuina xinesa de sempre, <em>servida amb calma.</em>',f1:'Més de 30 anys a la Rambla de Can Mora.',f2:'Una carta àmplia: dim sum, wok, ànec de Pequín i sopes.',f3:'Menjar aquí, recollir o demanar a domicili.',
 all:'Tot',dishes:'plats',share:'Compartir',shareSub:'La manera més fàcil de tastar una mica de tot.',dia:'Menú del dia',diaStamp:'Dilluns a divendres<br>migdia',holidays:'Excepte festius',
 storyK:'La nostra història',storyH:'Més de 30 anys a la Rambla de Can Mora',storyP:'Vam obrir el 1992. Des d’aleshores cuinem els mateixos plats que ens demanaven les famílies de Sant Cugat: arròs tres delícies, ànec a la taronja, dim sum al vapor.',
 call:'Trucar',orderWeb:'Demanar a la nostra web',salaAlt:'Sala del restaurant',hours:'Horari',hoursT:'Dilluns a divendres<br>12:00–16:00 · 19:15–23:00<br>Caps de setmana i festius<br>12:00–16:30 · 19:15–23:30<br><span style="color:#BFD3F5">Dimarts tancat, excepte festius</span>',addr:'Adreça',phone:'Telèfon',
 copy:'© Da Jiang Jin · Web oficial · Restaurant xinès a Sant Cugat del Vallès',close:'Tancar',orderDish:'Demanar aquest plat',no:'Núm.',
 ticker:'大江進 // DES DE 1992 // RAMBLA DE CAN MORA 10 // DIM SUM // ÀNEC DE PEQUÍN // WOK // 935 89 03 80 //',
 reel:['幸運餅','Shao mai · 燒賣','Wantun · 炸雲吞','Wok · 鑊氣','Kuo tie · 鍋貼','La sala · 餐廳'],
 rows:[['Primer','Amanida xinesa · Amanida xef · Amanida amb rotlle de primavera · Rotlle de primavera · Sopa del dia'],['Segon','Porc agredolç · Porc amb xampinyons · Pollastre a la llimona · Pollastre amb salsa de curri · Pollastre amb ametlles · Cuixa de pollastre a l’estil xinès · Vedella amb bolets variats · Vedella amb verdures · Verdures saltades · Bolets variats saltats · Ànec rostit (suplement 2 €)'],['Acompanyament','Arròs tres delícies · Tallarines saltades · Patates fregides'],['Beguda','Cervesa · Aigua mineral · Refresc · Copa de vi · Te xinès'],['Postres','Flam · Gelat · Polo d’ametlla · Plàtan fregit · Lichis · Cafè · Te o infusió']],
 title:'Da Jiang Jin | Restaurant xinès a Sant Cugat · Web oficial',desc:'Web oficial de Da Jiang Jin (大江進), restaurant xinès a Sant Cugat del Vallès des de 1992. Carta amb fotos, menús, dim sum i ànec de Pequín. Reserves: 935 89 03 80.'},
en:{nBeb:'Drinks',drinks:'Drinks',alT:'Allergens',alAsk:'Ask our staff',alNote:'If a dish shows no allergens, or if you have any allergy or intolerance, please ask our staff before ordering.',alSub:'As per Regulation (EU) 1169/2011',alN:['Gluten','Crustaceans','Eggs','Fish','Peanuts','Soy','Milk','Tree nuts','Celery','Mustard','Sesame','Sulphites','Lupin','Molluscs'],sticker:'ORDER ONLINE · SINCE 1992 · ',skip:'Skip to menu',nCarta:'Menu',nMenus:'Set menus',nNos:'About',nVis:'Visit us',nSel:'Stamps',nRev:'Google Maps',revBtn:'Rate us on Google Maps',revF:'Rate us on Google Maps',kRev:'Rate us on Google Maps',selF:'Stamp card',priv:'Privacy',orderLg:'Order delivery',orderSm:'Order',ourWeb:'Our website',
 kicker:'Chinese cooking in Sant Cugat since 1992',seeMenu:'See the menu',prev:'Previous dish',next:'Next dish',
 bandH:'Classic Chinese cooking, <em>served unhurried.</em>',f1:'Over 30 years on Rambla de Can Mora.',f2:'A broad menu: dim sum, wok, Peking duck and soups.',f3:'Eat in, take away or order delivery.',
 all:'All',dishes:'dishes',share:'To share',shareSub:'The easiest way to try a bit of everything.',dia:'Lunch menu',diaStamp:'Monday to Friday<br>lunchtime',holidays:'Except public holidays',
 storyK:'Our story',storyH:'Over 30 years on Rambla de Can Mora',storyP:'We opened in 1992. Since then we have cooked the same dishes Sant Cugat families keep asking for: special fried rice, orange duck, steamed dim sum.',
 call:'Call',orderWeb:'Order on our website',salaAlt:'Restaurant dining room',hours:'Opening hours',hoursT:'Monday to Friday<br>12:00–16:00 · 19:15–23:00<br>Weekends and public holidays<br>12:00–16:30 · 19:15–23:30<br><span style="color:#BFD3F5">Closed on Tuesdays, except public holidays</span>',addr:'Address',phone:'Phone',
 copy:'© Da Jiang Jin · Official site · Chinese restaurant in Sant Cugat del Vallès',close:'Close',orderDish:'Order this dish',no:'No.',
 ticker:'大江進 // SINCE 1992 // RAMBLA DE CAN MORA 10 // DIM SUM // PEKING DUCK // WOK // 935 89 03 80 //',
 reel:['幸運餅','Shao mai · 燒賣','Wonton · 炸雲吞','Wok · 鑊氣','Kuo tie · 鍋貼','Dining room · 餐廳'],
 rows:[['Starter','Chinese salad · Chef’s salad · Salad with spring roll · Spring roll · Soup of the day'],['Main','Sweet and sour pork · Pork with mushrooms · Lemon chicken · Chicken curry · Chicken with almonds · Chinese-style chicken thigh · Beef with mixed mushrooms · Beef with vegetables · Stir-fried vegetables · Stir-fried mixed mushrooms · Roast duck (2 € supplement)'],['Side','Special fried rice · Stir-fried noodles · French fries'],['Drink','Beer · Mineral water · Soft drink · Glass of wine · Chinese tea'],['Dessert','Flan · Ice cream · Almond ice lolly · Fried banana · Lychees · Coffee · Tea or herbal tea']],
 title:'Da Jiang Jin | Chinese restaurant in Sant Cugat · Official site',desc:'Official site of Da Jiang Jin (大江進), Chinese restaurant in Sant Cugat del Vallès since 1992. Menu with photos, set menus, dim sum and Peking duck. Bookings: +34 935 89 03 80.'}
};
var HERO=['93','52','405','21','404','42','13','403'];
var DECO={m2:'21',m3:'52',m4:'94',m6:'44',grill:'100',pato:'95'};
var REEL=['galleta','shaomai-vapor','wantun','wok','gyoza','sala'];
var ALL={};D.cats.forEach(function(c){c.items.forEach(function(i){ALL[i.n]=i;});});
var $=function(id){return document.getElementById(id);};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var img=function(i){return 'img/platos/'+String(i.img).toLowerCase()+'.webp';};
var eur=function(p,lang){var s=p.toFixed(2);return (lang==='en'?'€'+s:s.replace('.',',')+' €');};
var st={lang:'es',idx:0,cat:'all'};
function nm(o){return o[st.lang]||o.es;}
function alOf(i){return (i.al&&i.al.length&&!i.alRev)?i.al:null;}
function alBadges(i,full){var t=T[st.lang],a=alOf(i);
  if(!a)return '<div class="al ask mono">'+esc(t.alAsk)+'</div>';
  return '<div class="al'+(full?' full':'')+'" aria-label="'+esc(t.alT)+': '+esc(a.map(function(x){return t.alN[x-1];}).join(', '))+'">'+a.map(function(x){return '<span class="ab" title="'+esc(t.alN[x-1])+'"><b><img src="img/alergenos/'+x+'.svg" alt="" width="18" height="18"></b>'+(full?'<i class="mono">'+esc(t.alN[x-1])+'</i>':'')+'</span>';}).join('')+'</div>';}
function eurD(p){return st.lang==='en'?'€'+p.toFixed(2):p.toFixed(2).replace('.',',')+' €';}
var drinkCat=0;
function renderDrinks(){var G=window.DJJ_DRINKS||[],u={es:'bebidas',ca:'begudes',en:'drinks'}[st.lang];
  $('dchips').innerHTML=G.map(function(g,k){var on=k===drinkCat;return '<button class="chip'+(on?' on':'')+'" aria-pressed="'+on+'" data-dcat="'+k+'"><span class="zh">'+esc(g.zh[0])+'</span>'+esc(nm(g))+'</button>';}).join('');
  var g=G[drinkCat];if(!g)return;
  $('dgrid').innerHTML='<div class="cb"><div class="ct"><h3 class="D">'+esc(nm(g))+'</h3><span class="zh">'+esc(g.zh)+'</span></div><div class="grid dk">'+
    g.items.map(function(x){var n=(st.lang==='ca'?x[1]:st.lang==='en'?x[2]:'')||x[0];return '<div class="cell"><h4>'+esc(n)+'</h4><div class="price D">'+eurD(x[3])+'</div></div>';}).join('')+'</div></div>';}
function renderAlLegend(){var t=T[st.lang];
  $('alleg').innerHTML='<div class="alh"><h3 class="D">'+esc(t.alT)+'</h3><span class="mono">'+esc(t.alSub)+'</span></div><div class="all">'+t.alN.map(function(n,k){return '<span class="ab"><b>'+(k+1)+'</b><i class="mono">'+esc(n)+'</i></span>';}).join('')+'</div><p class="alnote">'+esc(t.alNote)+'</p>';}

function pickLang(){
  var q=new URLSearchParams(location.search).get('lang');
  if(T[q])return q;
  try{var s=localStorage.getItem('djj-lang');if(T[s])return s;}catch(e){}
  var n=(navigator.language||'es').slice(0,2).toLowerCase();
  return T[n]?n:'es';
}

function applyLang(){
  var t=T[st.lang];
  document.documentElement.lang=st.lang;document.title=t.title;
  document.querySelector('meta[name=description]').setAttribute('content',t.desc);
  document.querySelectorAll('[data-i]').forEach(function(el){el.textContent=t[el.dataset.i];});
  document.querySelectorAll('[data-ih]').forEach(function(el){el.innerHTML=t[el.dataset.ih];});
  document.querySelectorAll('[data-ia]').forEach(function(el){var v=t[el.dataset.ia];if(el.tagName==='IMG')el.alt=v;else el.setAttribute('aria-label',v);});
  $('stickerTxt').textContent=t.sticker+'外賣 · ';
  document.querySelectorAll('.langs button').forEach(function(b){var on=b.dataset.lang===st.lang;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
  var tkEl=$('ticker');tkEl.innerHTML='<span>'+esc(t.ticker)+'</span>';var one=tkEl.firstChild.getBoundingClientRect().width+24||600;var half=Math.max(1,Math.ceil(window.innerWidth/one)+1);var tk='';for(var k=0;k<half*2;k++)tk+='<span>'+esc(t.ticker)+'</span>';tkEl.innerHTML=tk;tkEl.style.animationDuration=(half*one/60)+'s';
  var r='';for(var j=0;j<2;j++)REEL.forEach(function(f,i){r+='<figure><img src="img/ambiente/'+f+'.webp" alt="" decoding="async" width="380" height="475"><figcaption class="mono">'+esc(t.reel[i])+'</figcaption></figure>';});$('reel').innerHTML=r;
  $('drows').innerHTML=t.rows.map(function(x){return '<div><dt>'+esc(x[0])+'</dt><dd>'+esc(x[1]).replace(/ · /g,' · ')+'</dd></div>';}).join('');
  renderCarta();renderDrinks();renderPosters();renderHero();setTimeout(fit,60);
}

/* ---------- hero carousel ---------- */
function buildPlates(){
  $('car').innerHTML=HERO.map(function(n){return '<div class="plate"><img src="'+img(ALL[n])+'" alt=""></div>';}).join('');
}
function renderHero(){
  var N=HERO.length,w=window.innerWidth,pos=((st.idx%N)+N)%N;
  $('car').querySelectorAll('.plate').forEach(function(p,i){
    var o=((i-st.idx)%N+N)%N;if(o>N/2)o-=N;
    var x=o*Math.max(w*0.3,260),s=o===0?1:0.62,r=o*-10;
    p.style.transform='translate(calc(-50% + '+x+'px), -50%) scale('+s+') rotate('+r+'deg)';
    p.style.opacity=Math.abs(o)>2?0:1;p.style.zIndex=10-Math.abs(o);
  });
  var cur=ALL[HERO[pos]];
  $('nowZh').textContent=cur.zh;$('nowName').textContent=nm(cur);$('nowPrice').textContent=eur(cur.p,st.lang);
}
var timer=null;
function step(d){st.idx+=d;renderHero();}
function stopAuto(){clearInterval(timer);timer=null;}
var lastWheel=0;
function onWheel(e){
  var d=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;if(Math.abs(d)<4)return;
  var N=HERO.length,pos=((st.idx%N)+N)%N;
  if((d>0&&pos===N-1)||(d<0&&pos===0))return;
  e.preventDefault();var t=Date.now();if(t-lastWheel<450)return;lastWheel=t;
  stopAuto();step(d>0?1:-1);
}
/* fit the h1 to one line */
function fit(){
  var h=$('h1'),n=$('h1name'),s=$('h1stamp');h.style.fontSize='';
  var cs=getComputedStyle(h),F=parseFloat(cs.fontSize);
  var avail=h.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
  var nw=n.getBoundingClientRect().width,sw=s.getBoundingClientRect().width;
  if(!nw||!F)return;
  var fs=Math.floor(F*(avail-sw)/(nw+0.12*F)*0.995);
  if(Math.abs(fs-F)>1)h.style.fontSize=fs+'px';
}

/* ---------- carta ---------- */
function renderCarta(){
  var t=T[st.lang];
  var cats=[{id:'all',zh:'全',es:t.all,ca:t.all,en:t.all}].concat(D.cats);
  $('chips').innerHTML=cats.map(function(c){var on=st.cat===c.id;return '<button class="chip'+(on?' on':'')+'" aria-pressed="'+on+'" data-cat="'+c.id+'"><span class="zh">'+esc(c.zh[0])+'</span>'+esc(nm(c))+'</button>';}).join('');
  $('blocks').innerHTML=D.cats.filter(function(c){return st.cat==='all'||c.id===st.cat;}).map(function(c){
    return '<div class="cb"><div class="ct"><h3 class="D">'+esc(nm(c))+'</h3><span class="zh">'+esc(c.zh)+'</span></div><div class="grid">'+
    c.items.map(function(i){return '<button class="cell" data-n="'+esc(i.n)+'" aria-label="'+esc(nm(i))+', '+eur(i.p,st.lang)+'"><span class="num mono">'+esc(i.n)+'</span><div class="ph"><img src="'+img(i)+'" alt="" loading="lazy" width="320" height="320"></div><h4>'+esc(nm(i))+'</h4><div class="zhn">'+esc(i.zh)+'</div><div class="price D">'+eur(i.p,st.lang)+'</div></button>';}).join('')+
    '</div></div>';}).join('');
}
function renderPosters(){
  var wall=$('pwall');wall.querySelectorAll('.poster:not(.dia)').forEach(function(p){p.remove();});
  D.menus.filter(function(m){return m.id!=='dia';}).forEach(function(m){
    var a=document.createElement('article');a.className='poster';a.dataset.menu=m.id;
    var deco=ALL[DECO[m.id]];
    a.innerHTML='<div class="big D">'+esc(nm(m))+'</div><div class="zh">'+esc(m.zh)+'</div><ul>'+
      m.items.map(function(x){var it=ALL[x[1]];return '<li>'+(st.lang==='en'?x[0]:String(x[0]).replace('.',','))+'× '+esc(it?nm(it):x[1])+'</li>';}).join('')+'</ul>'+
      (deco?'<img class="deco" src="'+img(deco)+'" alt="" loading="lazy">':'')+'<div class="pr D">'+(st.lang==='en'?'€'+Math.round(m.p):Math.round(m.p)+' €')+'</div>';
    wall.appendChild(a);
  });
}

/* ---------- dish dialog ---------- */
var lastFocus=null;
function openDish(n){
  var i=ALL[n],t=T[st.lang];if(!i)return;lastFocus=document.activeElement;
  $('ovImg').src=img(i);$('ovN').textContent=t.no+' '+i.n;$('ovName').textContent=nm(i);$('ovZh').textContent=i.zh;$('ovPrice').textContent=eur(i.p,st.lang);$('ovAl').innerHTML='<div class="alt mono">'+esc(t.alT)+'</div>'+alBadges(i,true)+'<p class="alnote">'+esc(t.alNote)+'</p>';
  $('ov').setAttribute('aria-label',nm(i));$('ov').hidden=false;$('ovx').focus();
}
function closeDish(){$('ov').hidden=true;if(lastFocus)lastFocus.focus();}

/* ---------- events ---------- */
document.addEventListener('click',function(e){
  var b=e.target.closest('[data-lang]');if(b){st.lang=b.dataset.lang;try{localStorage.setItem('djj-lang',st.lang);}catch(_){}applyLang();return;}
  var dc=e.target.closest('[data-dcat]');if(dc){drinkCat=+dc.dataset.dcat;renderDrinks();return;}
  var c=e.target.closest('[data-cat]');if(c){st.cat=c.dataset.cat;renderCarta();return;}
  var d=e.target.closest('.cell[data-n]');if(d){openDish(d.dataset.n);return;}
});
$('prev').addEventListener('click',function(){stopAuto();step(-1);});
$('next').addEventListener('click',function(){stopAuto();step(1);});
$('car').addEventListener('wheel',onWheel,{passive:false});
var tx=null,ty=null;
$('car').addEventListener('touchstart',function(e){var t=e.touches[0];tx=t.clientX;ty=t.clientY;},{passive:true});
$('car').addEventListener('touchend',function(e){if(tx===null)return;var t=e.changedTouches[0],dx=t.clientX-tx,dy=t.clientY-ty;tx=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)){stopAuto();step(dx<0?1:-1);}},{passive:true});
$('ovbg').addEventListener('click',closeDish);$('ovx').addEventListener('click',closeDish);
document.addEventListener('keydown',function(e){if(e.key==='Escape'){if(!$('ov').hidden)closeDish();}});
window.addEventListener('resize',function(){renderHero();fit();});

st.lang=pickLang();buildPlates();applyLang();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
setTimeout(fit,600);
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(function(){step(1);},window.matchMedia('(max-width: 860px)').matches?7000:4200);
})();
