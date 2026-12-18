/* Juego «Busca el 福»: cada semana el 福 se esconde en un sitio de la web.
   Dónde y qué premio: tabla fu_weeks en Supabase (ver supabase/fu.sql).
   Vista previa sin base de datos: ?fu=plato:95 · ?fu=seccion:bebidas · ?fu=menu:m2 · ?fu=galleta */
(function(){
var API=window.DJJ_SELLOS;if(!API)return;
var KEY='djj-fu',cur=null,demo=false;
var T={
 es:{aria:'Has encontrado el 福',found:'¡Has encontrado el 福!',sub:'Busca el 福 · cada semana en un sitio de la web',prize:'Premio de esta semana',
  name:'Nombre',phone:'Móvil',consent:'Acepto que Da Jiang Jin guarde mi nombre y móvil para darme el premio. <a href="/privacidad/">Política de privacidad</a>',
  go:'Conseguir mi código',only:'Solo si vienes a comer al restaurante. No vale para recoger ni a domicilio.',
  yours:'Tu código',until:'Válido hasta el',shot:'Haz captura y enséñala al pagar.',one:'Un premio por persona y semana.',close:'Cerrar',
  e_bad_name:'Escribe tu nombre.',e_bad_phone:'Escribe un móvil español válido (9 cifras).',e_consent_required:'Tienes que aceptar la política de privacidad.',
  e_sold_out:'Esta semana ya se han dado todos los premios. ¡El lunes el 福 se esconde en otro sitio!',e_no_game:'Esta semana no hay juego.',e_net:'No se ha podido conectar. Inténtalo de nuevo.',demo:'Vista previa: este código no vale'},
 ca:{aria:'Has trobat el 福',found:'Has trobat el 福!',sub:'Busca el 福 · cada setmana en un lloc del web',prize:'Premi d’aquesta setmana',
  name:'Nom',phone:'Mòbil',consent:'Accepto que Da Jiang Jin guardi el meu nom i mòbil per donar-me el premi. <a href="/privacidad/">Política de privacitat</a>',
  go:'Aconseguir el meu codi',only:'Només si véns a menjar al restaurant. No val per recollir ni a domicili.',
  yours:'El teu codi',until:'Vàlid fins al',shot:'Fes captura i ensenya-la en pagar.',one:'Un premi per persona i setmana.',close:'Tancar',
  e_bad_name:'Escriu el teu nom.',e_bad_phone:'Escriu un mòbil espanyol vàlid (9 xifres).',e_consent_required:'Has d’acceptar la política de privacitat.',
  e_sold_out:'Aquesta setmana ja s’han donat tots els premis. Dilluns el 福 s’amaga en un altre lloc!',e_no_game:'Aquesta setmana no hi ha joc.',e_net:'No s’ha pogut connectar. Torna-ho a provar.',demo:'Vista prèvia: aquest codi no val'},
 en:{aria:'You found the 福',found:'You found the 福!',sub:'Find the 福 · a new hiding place on the website every week',prize:'This week’s prize',
  name:'Name',phone:'Mobile',consent:'I agree that Da Jiang Jin may store my name and mobile number to give me the prize. <a href="/privacidad/">Privacy policy</a>',
  go:'Get my code',only:'Only when you eat at the restaurant. Not valid for takeaway or delivery.',
  yours:'Your code',until:'Valid until',shot:'Take a screenshot and show it when you pay.',one:'One prize per person per week.',close:'Close',
  e_bad_name:'Enter your name.',e_bad_phone:'Enter a valid Spanish mobile number (9 digits).',e_consent_required:'You need to accept the privacy policy.',
  e_sold_out:'All of this week’s prizes have been given out. On Monday the 福 hides somewhere else!',e_no_game:'There is no game this week.',e_net:'Could not connect. Please try again.',demo:'Preview: this code is not valid'}};
function L(){var l=document.documentElement.lang;return T[l]?l:'es';}
function t(){return T[L()];}
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function prizeOf(o){var l=L();return (l==='ca'&&o.prize_ca)||(l==='en'&&o.prize_en)||o.prize;}
function fmt(d){try{return new Date(d+'T12:00:00').toLocaleDateString({es:'es-ES',ca:'ca-ES',en:'en-GB'}[L()],{weekday:'long',day:'numeric',month:'long'});}catch(_){return d;}}
function saved(){try{var s=JSON.parse(localStorage.getItem(KEY)||'null');return s&&cur&&s.week_start===cur.week_start?s:null;}catch(_){return null;}}

/* ---------- el 福 en la página ---------- */
function btn(cls){var b=document.createElement('button');b.type='button';b.className='fu-btn '+(cls||'');b.setAttribute('aria-label',t().aria);
  b.innerHTML='<img src="/img/juego/fu.png" alt="" width="44" height="44">';b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();open();});return b;}
var SPOTS={bebidas:['#bebidas .sh','fu-in'],menus:['#menus .sh','fu-in'],historia:['#historia .img','fu-abs fu-bl'],visitanos:['#visitanos .fgrid > div:nth-child(3)','fu-blk']};
function place(){
  if(!cur)return;
  var p=cur.place,r=String(cur.ref||'');
  if(p==='seccion'&&SPOTS[r]){var h=document.querySelector(SPOTS[r][0]);if(h&&!h.querySelector('.fu-btn'))h.appendChild(btn(SPOTS[r][1]));}
  if(p==='menu'){var w=document.getElementById('pwall');if(!w)return;
    var put=function(){w.querySelectorAll('.poster').forEach(function(a){if(a.dataset.menu===r&&!a.querySelector('.fu-btn'))a.appendChild(btn('fu-abs fu-tr'));});};
    put();new MutationObserver(put).observe(w,{childList:true});}
  if(p==='plato'){var ov=document.getElementById('ov'),n=document.getElementById('ovN'),ph=ov&&ov.querySelector('.photo');if(!ov||!n||!ph)return;
    var b=btn('fu-abs fu-br');ph.style.position=ph.style.position||'relative';
    var sync=function(){var num=(n.textContent.match(/(\d+)\s*$/)||[])[1];if(!ov.hidden&&num===r){if(!b.parentNode)ph.appendChild(b);}else if(b.parentNode)b.remove();};
    new MutationObserver(sync).observe(ov,{attributes:true,attributeFilter:['hidden']});new MutationObserver(sync).observe(n,{childList:true,characterData:true,subtree:true});sync();}
  if(p==='galleta'){var d=document.querySelector('#fxAfter .fx-dish');if(d&&!d.querySelector('.fu-btn'))d.appendChild(btn('fu-end'));}
}

/* ---------- ventana ---------- */
var ov=null;
function shell(){if(ov)return ov;ov=document.createElement('div');ov.className='fu-ov';ov.hidden=true;ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');
  ov.innerHTML='<div class="fu-bg"></div><div class="fu-dlg"><button class="fu-x" type="button"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button><div class="fu-body"></div></div>';
  (document.querySelector('.djj')||document.body).appendChild(ov);ov.querySelector('.fu-bg').onclick=close;ov.querySelector('.fu-x').onclick=close;
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!ov.hidden){e.stopPropagation();close();}},true);return ov;}
function close(){if(ov)ov.hidden=true;}
function head(x){return '<img class="fu-big" src="/img/juego/fu.png" alt="" width="88" height="88"><p class="fu-sub mono">'+esc(x.sub)+'</p><h2 class="D">'+esc(x.found)+'</h2>'+
  (demo?'<p class="fu-demo mono">'+esc(x.demo)+'</p>':'');}
function only(x){return '<p class="fu-only">'+esc(x.only)+'</p>';}
function formView(){var x=t();shell();ov.setAttribute('aria-label',x.found);
  ov.querySelector('.fu-body').innerHTML=head(x)+'<div class="fu-prize"><small class="mono">'+esc(x.prize)+'</small><b class="D">'+esc(prizeOf(cur))+'</b></div>'+only(x)+
  '<form class="fu-form" novalidate><label class="mono">'+esc(x.name)+'<input name="n" autocomplete="given-name" maxlength="40" required></label>'+
  '<label class="mono">'+esc(x.phone)+'<input name="p" type="tel" inputmode="tel" autocomplete="tel" placeholder="612 345 678" required></label>'+
  '<label class="fu-chk"><input type="checkbox" name="c"><span>'+x.consent+'</span></label>'+
  '<p class="fu-msg" role="alert" hidden></p><button class="btn mono fu-go" type="submit">'+esc(x.go)+'</button></form>';
  var f=ov.querySelector('form'),m=ov.querySelector('.fu-msg'),g=ov.querySelector('.fu-go');
  f.addEventListener('submit',function(e){e.preventDefault();var x=t(),nm=f.n.value.trim(),d=f.p.value.replace(/\D/g,'');if(d.length===11&&d.indexOf('34')===0)d=d.slice(2);
    var bad=!nm?'e_bad_name':!/^[6789]\d{8}$/.test(d)?'e_bad_phone':!f.c.checked?'e_consent_required':'';
    if(bad){m.textContent=x[bad];m.hidden=false;return;}
    g.disabled=true;m.hidden=true;
    var go=demo?Promise.resolve({code:'FU-DEMO',prize:cur.prize,week_start:cur.week_start,valid_until:cur.valid_until}):API.rpc('fu_claim',{p_name:nm,p_phone:d,p_consent:true});
    go.then(function(r){try{localStorage.setItem(KEY,JSON.stringify(r));}catch(_){}codeView(r);},
      function(err){m.textContent=x['e_'+err.message]||x.e_net;m.hidden=false;g.disabled=false;});});
}
function codeView(r){var x=t();shell();ov.setAttribute('aria-label',x.found);
  ov.querySelector('.fu-body').innerHTML=head(x)+'<div class="fu-code"><small class="mono">'+esc(x.yours)+'</small><b class="D">'+esc(r.code)+'</b>'+
  '<span class="fu-pz">'+esc(prizeOf(cur&&cur.week_start===r.week_start?cur:r))+'</span><small class="mono">'+esc(x.until)+' '+esc(fmt(r.valid_until))+'</small></div>'+
  '<p class="fu-shot D">'+esc(x.shot)+'</p>'+only(x)+'<p class="fu-one mono">'+esc(x.one)+'</p>';}
function open(){if(!cur)return;var s=saved();if(s)codeView(s);else formView();ov.hidden=false;var c=ov.querySelector('.fu-x');c.setAttribute('aria-label',t().close);c.focus();}

/* ---------- arranque ---------- */
function start(c){cur=c;if(!cur)return;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',place);else place();}
var q=(location.search.match(/[?&]fu=([a-z]+)(?::([\w-]+))?/i));
if(q){demo=true;start({week_start:'demo',place:q[1].toLowerCase(),ref:q[2]||null,prize:'Premio de ejemplo',prize_ca:'Premi d’exemple',prize_en:'Sample prize',
  valid_until:new Date(Date.now()+12*864e5).toISOString().slice(0,10)});try{localStorage.removeItem(KEY);}catch(_){}return;}
API.rpc('fu_current',{}).then(start,function(){});
})();
