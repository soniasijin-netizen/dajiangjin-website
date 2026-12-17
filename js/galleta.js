/* Galleta de la suerte · una por persona y día */
(function(){
var MSG={
es:['Hoy te mereces comida china.','Lo que buscas está más cerca de lo que crees. Seguramente en la Rambla de Can Mora.','Una sorpresa te espera esta semana. Y tiene forma de dim sum.','Comparte tu mesa y se multiplicará tu suerte.','La paciencia es amarga, pero su fruto es dulce. Como el cerdo agridulce.','Hoy es un buen día para probar algo nuevo.','Alguien está pensando en ti… y en un pato Pekín.','Tu próxima gran idea llegará con el estómago lleno.','La felicidad no se compra, pero se puede pedir a domicilio.','Un viaje de mil kilómetros empieza con un rollo de primavera.','Este año te traerá más risas que nunca.','Quien comparte el último wan tun gana un amigo para siempre.','Sigue tu instinto: hoy te lleva directo al arroz tres delicias.','La suerte sonríe a quien se atreve con el picante.','Llama a esa persona que echas de menos e invítala a cenar.','Lo bueno se hace esperar. Unos treinta minutos, más o menos.','Las mejores conversaciones ocurren alrededor de una mesa redonda.','Un pequeño cambio hoy traerá algo grande mañana.','Esta galleta dice que eres más listo de lo que crees.','Hoy no cocines. Las estrellas lo han decidido.','Pronto celebrarás algo importante. Ve reservando mesa.','Tu sonrisa es tu mejor amuleto. La salsa agridulce, el segundo.','Lo que siembres hoy lo cosecharás en forma de dim sum.','Desde 1992, la buena suerte se sirve caliente.'],
ca:['Avui et mereixes menjar xinès.','El que busques és més a prop del que creus. Segurament a la Rambla de Can Mora.','Aquesta setmana t’espera una sorpresa. I té forma de dim sum.','Comparteix taula i la teva sort es multiplicarà.','La paciència és amarga, però el seu fruit és dolç. Com el porc agredolç.','Avui és un bon dia per provar alguna cosa nova.','Algú està pensant en tu… i en un ànec Pequín.','La teva propera gran idea arribarà amb la panxa plena.','La felicitat no es compra, però es pot demanar a domicili.','Un viatge de mil quilòmetres comença amb un rotlle de primavera.','Aquest any et portarà més rialles que mai.','Qui comparteix l’últim wantun guanya un amic per sempre.','Segueix el teu instint: avui et porta directe a l’arròs tres delícies.','La sort somriu a qui s’atreveix amb el picant.','Truca a aquella persona que trobes a faltar i convida-la a sopar.','Les coses bones es fan esperar. Uns trenta minuts, més o menys.','Les millors converses passen al voltant d’una taula rodona.','Un petit canvi avui portarà una cosa gran demà.','Aquesta galeta diu que ets més llest del que et penses.','Avui no cuinis. Ho han decidit les estrelles.','Aviat celebraràs una cosa important. Ves reservant taula.','El teu somriure és el teu millor amulet. La salsa agredolça, el segon.','El que sembris avui ho colliràs en forma de dim sum.','Des del 1992, la bona sort se serveix calenta.'],
en:['Today you deserve Chinese food.','What you seek is closer than you think. Probably on Rambla de Can Mora.','A surprise awaits you this week. It is shaped like a dim sum.','Share your table and your luck will multiply.','Patience is bitter, but its fruit is sweet. Like sweet & sour pork.','Today is a good day to try something new.','Someone is thinking of you… and of a Peking duck.','Your next big idea will come on a full stomach.','Money can’t buy happiness, but you can order it for delivery.','A journey of a thousand miles begins with a spring roll.','This year will bring you more laughter than ever.','Whoever shares the last wonton makes a friend for life.','Follow your instinct: today it leads straight to fried rice.','Fortune favours those who dare to go spicy.','Call that person you miss and invite them to dinner.','Good things come to those who wait. About thirty minutes.','The best conversations happen around a round table.','A small change today will bring something big tomorrow.','This cookie says you are smarter than you think.','Don’t cook tonight. The stars have decided.','Soon you will celebrate something important. Book a table.','Your smile is your best lucky charm. Sweet & sour sauce is the second.','What you sow today, you will reap as dim sum.','Since 1992, good luck is served hot.']};
var T={
es:{btn:'¿Tu suerte?',btn2:'Ábreme',title:'Tu galleta de la suerte',tap:'Toca la galleta para abrirla',crack:'¡Crac!',yours:'Tu mensaje de hoy',again:'Tu galleta de hoy',nums:'Números de la suerte',dish:'Tu plato de la suerte',share:'Compartir en historias',carta:'Ver la carta',tomorrow:'Mañana, otra galleta',close:'Cerrar',open:'Abrir la galleta',storyTop:'大江進 · GALLETA DE LA SUERTE',storyQ:'¿Y LA TUYA?',storyS:'ABRE TU GALLETA EN DAJIANGJIN.COM',dl:'Imagen descargada. Súbela a tus historias y etiquétanos.'},
ca:{btn:'La teva sort?',btn2:'Obre’m',title:'La teva galeta de la sort',tap:'Toca la galeta per obrir-la',crack:'Crac!',yours:'El teu missatge d’avui',again:'La teva galeta d’avui',nums:'Números de la sort',dish:'El teu plat de la sort',share:'Compartir a les històries',carta:'Veure la carta',tomorrow:'Demà, una altra galeta',close:'Tancar',open:'Obrir la galeta',storyTop:'大江進 · GALETA DE LA SORT',storyQ:'I LA TEVA?',storyS:'OBRE LA TEVA GALETA A DAJIANGJIN.COM',dl:'Imatge descarregada. Puja-la a les teves històries i etiqueta’ns.'},
en:{btn:'Feeling lucky?',btn2:'Open me',title:'Your fortune cookie',tap:'Tap the cookie to open it',crack:'Crack!',yours:'Your message for today',again:'Today’s cookie',nums:'Lucky numbers',dish:'Your lucky dish',share:'Share to stories',carta:'See the menu',tomorrow:'Another cookie tomorrow',close:'Close',open:'Open the cookie',storyTop:'大江進 · FORTUNE COOKIE',storyQ:'WHAT’S YOURS?',storyS:'OPEN YOUR COOKIE AT DAJIANGJIN.COM',dl:'Image downloaded. Post it to your stories and tag us.'}};
var DISH=['93','21','404','95','52','72','25','405','6','87','59','78'];
var KEY='djj-galleta';
var $=function(id){return document.getElementById(id);};
var L=function(){var l=document.documentElement.lang;return T[l]?l:'es';};
var today=function(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
var ALL={};try{window.DJJ.cats.forEach(function(c){c.items.forEach(function(i){ALL[i.n]=i;});});}catch(e){}
var dishName=function(n){var o=ALL[n]||{};return (o[L()]||o.es||'').replace(/\s*\(.*?\)\s*$/,'');};
var fx=$('fx'),stage=$('fxStage'),after=$('fxAfter'),cur=null;
function load(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.d===today())return s;}catch(e){}return null;}
function save(){try{localStorage.setItem(KEY,JSON.stringify(cur));}catch(e){}}
function fresh(){var n={};while(Object.keys(n).length<3)n[1+Math.floor(Math.random()*99)]=1;
  return {d:today(),m:Math.floor(Math.random()*MSG.es.length),n:Object.keys(n).map(Number).sort(function(a,b){return a-b;}),p:DISH[Math.floor(Math.random()*DISH.length)],o:false};}
function paint(){var t=T[L()];
  $('fxTitle').firstChild.nodeValue=t.title;$('fxMsg').textContent=MSG[L()][cur.m];
  $('fxNums').textContent=t.nums+' · '+cur.n.join(' · ');$('fxDishL').textContent=t.dish;
  $('fxDishImg').src='img/platos/'+cur.p+'.webp';$('fxDishN').textContent='Nº '+cur.p+' · '+dishName(cur.p);
  $('fxShare').firstChild.nodeValue=t.share+' ';$('fxCarta').textContent=t.carta;$('fxTomorrow').textContent=t.tomorrow;
  $('fxClose').setAttribute('aria-label',t.close);fx.setAttribute('aria-label',t.title);
  $('fxBtnA').textContent=t.btn;$('fxBtnB').textContent=t.btn2;$('fxOpen').setAttribute('aria-label',t.title);
  $('fxHint').textContent=cur.o?t.again:t.tap;stage.setAttribute('aria-label',cur.o?t.again:t.open);}
function show(){cur=load()||fresh();stage.className='fx-stage'+(cur.o?' open':'');after.hidden=!cur.o;
  stage.querySelectorAll('.crumb').forEach(function(c){c.remove();});paint();
  fx.hidden=false;document.documentElement.style.overflow='hidden';stage.focus({preventScroll:true});}
function hide(){fx.hidden=true;if(location.hash==='#galleta')try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}document.documentElement.style.overflow='';$('fxOpen').focus({preventScroll:true});}
function crack(){if(cur.o)return;cur.o=true;save();var t=T[L()];stage.classList.add('wig');$('fxHint').textContent=t.crack;
  setTimeout(function(){stage.classList.remove('wig');stage.classList.add('open');$('fxHint').textContent=t.yours;stage.setAttribute('aria-label',t.yours);
    for(var k=0;k<14;k++){var c=document.createElement('i');c.className='crumb';var a=Math.random()*Math.PI*2,d=60+Math.random()*120;
      c.style.cssText='--s:'+(5+Math.random()*9)+'px;--x:'+Math.cos(a)*d+'px;--y:'+(Math.sin(a)*d+60)+'px;--r:'+(Math.random()*360)+'deg';stage.appendChild(c);}
    after.hidden=false;try{navigator.vibrate&&navigator.vibrate(30);}catch(e){}},500);}
$('fxOpen').addEventListener('click',show);
/* enlace directo (QR de la tarjeta de mesa): dajiangjin.com/#galleta */
if(location.hash==='#galleta')show();
window.addEventListener('hashchange',function(){if(location.hash==='#galleta'&&fx.hidden)show();});
$('fxClose').addEventListener('click',hide);
stage.addEventListener('click',crack);
stage.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();crack();}});
$('fxCarta').addEventListener('click',hide);
fx.addEventListener('keydown',function(e){if(e.key==='Escape')hide();});
new MutationObserver(function(){if(cur)paint();else{var t=T[L()];$('fxBtnA').textContent=t.btn;$('fxBtnB').textContent=t.btn2;$('fxOpen').setAttribute('aria-label',t.title);}}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
(function(){var t=T[L()];$('fxBtnA').textContent=t.btn;$('fxBtnB').textContent=t.btn2;})();

/* móvil: al entrar, a la altura del sello «外賣»; al bajar, fija abajo a la izquierda */
(function(){var b=$('fxOpen'),st=document.querySelector('.sticker'),mq=window.matchMedia('(max-width:860px)'),raf=0;
  function place(){raf=0;if(!st||!mq.matches||window.scrollY>30){b.style.setProperty('--fcy','0px');return;}
    var r=st.getBoundingClientRect(),dock=window.innerHeight-(parseFloat(getComputedStyle(b).bottom)||0)-b.offsetHeight;b.style.setProperty('--fcy',Math.min(0,r.top-dock)+'px');}
  function q(){if(!raf)raf=requestAnimationFrame(place);}
  window.addEventListener('scroll',q,{passive:true});window.addEventListener('resize',q);window.addEventListener('load',q);place();
})();

/* imagen 1080×1920 para historias */
function im(src){return new Promise(function(r){var i=new Image();i.onload=function(){r(i);};i.onerror=function(){r(null);};i.src=src;});}
function wrap(ctx,text,maxW){var w=text.split(' '),lines=[],l='';w.forEach(function(x){var s=l?l+' '+x:x;if(ctx.measureText(s).width>maxW&&l){lines.push(l);l=x;}else l=s;});lines.push(l);return lines;}
function draw(){var t=T[L()],cv=document.createElement('canvas');cv.width=1080;cv.height=1920;var ctx=cv.getContext('2d');
  return Promise.all([document.fonts.load('900 extra-condensed 150px Archivo'),document.fonts.load('800 condensed 70px Archivo'),document.fonts.load('500 30px "DM Mono"')]).catch(function(){}).then(function(){return Promise.all([im('img/galleta-2.webp'),im('img/logo-blanco.svg')]);}).then(function(r){
  var ck=r[0],lg=r[1];
  ctx.fillStyle='#163E8C';ctx.fillRect(0,0,1080,1920);
  ctx.textAlign='center';ctx.fillStyle='#BFD3F5';ctx.font='500 30px "DM Mono"';ctx.fillText(t.storyTop,540,150);
  if(ck){var W=640,H=W*725/800,cx=540,cy=600,sx=416;
    ctx.save();ctx.translate(cx-70,cy);ctx.rotate(-.26);ctx.drawImage(ck,0,0,sx,725,-W/2,-H/2,W*sx/800,H);ctx.restore();
    ctx.save();ctx.translate(cx+70,cy);ctx.rotate(.26);ctx.drawImage(ck,sx,0,800-sx,725,-W/2+W*sx/800,-H/2,W*(800-sx)/800,H);ctx.restore();}
  ctx.save();ctx.translate(540,1130);ctx.rotate(-.05);
  ctx.font='800 condensed 70px Archivo';try{ctx.fontStretch='condensed';}catch(e){}var lines=wrap(ctx,MSG[L()][cur.m].toUpperCase(),820),lh=72,h=lines.length*lh+150;
  ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=40;ctx.shadowOffsetY=16;ctx.fillStyle='#fff';ctx.fillRect(-480,-h/2,960,h);ctx.shadowColor='transparent';
  ctx.fillStyle='#163E8C';ctx.textAlign='left';ctx.textBaseline='alphabetic';lines.forEach(function(l,k){ctx.fillText(l,-420,-h/2+100+k*lh);});
  try{ctx.fontStretch='normal';}catch(e){}ctx.font='500 28px "DM Mono"';ctx.fillStyle='#0A4DA8';ctx.fillText((t.nums+' · '+cur.n.join(' · ')).toUpperCase(),-420,h/2-38);ctx.restore();
  ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='900 extra-condensed 150px Archivo';try{ctx.fontStretch='extra-condensed';}catch(e){}ctx.fillText(t.storyQ,540,1560);
  try{ctx.fontStretch='normal';}catch(e){}ctx.font='500 32px "DM Mono"';ctx.fillStyle='#BFD3F5';ctx.fillText(t.storyS,540,1625);
  if(lg)ctx.drawImage(lg,540-70,1670,140,140);
  ctx.font='500 28px "DM Mono"';ctx.fillStyle='#fff';ctx.fillText('@DAJIANGJIN_STC',540,1862);
  return cv;});}
window.DJJ_FC_DRAW=draw;
$('fxShare').addEventListener('click',function(){draw().then(function(cv){
  if(window.DJJ_FC_PREVIEW)return window.DJJ_FC_PREVIEW(cv);
  cv.toBlob(function(b){var f=new File([b],'galleta-da-jiang-jin.png',{type:'image/png'});
    if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],text:'dajiangjin.com'}).catch(function(){});return;}
    var a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=f.name;document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(a.href);},4000);alert(T[L()].dl);},'image/png');});});
})();
