/* Conexión con la base de datos de la tarjeta de sellos (Supabase).
   La clave pública (publishable) es pública por diseño: la seguridad está en la base de datos. */
(function(){
var URL='https://emrdovkerijbwhqsizwb.supabase.co',KEY='sb_publishable_W7uOYVBDZ2ioNxasNZUUJg_o90S7yym',SK='djj-caja-sesion';
function err(code){var e=new Error(code);e.code=code;return e;}
function parse(r){return r.text().then(function(t){var j=null;try{j=t?JSON.parse(t):null;}catch(_){}
  if(!r.ok){var m=(j&&(j.message||j.msg||j.error_description||j.error_code))||('http_'+r.status);throw err(String(m));}return j;});}
function rpc(fn,args,token){var h={'apikey':KEY,'Content-Type':'application/json'};if(token)h.Authorization='Bearer '+token;
  return fetch(URL+'/rest/v1/rpc/'+fn,{method:'POST',headers:h,body:JSON.stringify(args||{})}).then(parse);}
function auth(grant,body){return fetch(URL+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:{'apikey':KEY,'Content-Type':'application/json'},body:JSON.stringify(body)}).then(parse)
  .then(function(j){var s={a:j.access_token,r:j.refresh_token,x:Date.now()+(j.expires_in||3600)*1000,e:(j.user&&j.user.email)||''};try{localStorage.setItem(SK,JSON.stringify(s));}catch(_){}return s;});}
function session(){try{return JSON.parse(localStorage.getItem(SK)||'null');}catch(_){return null;}}
function token(){var s=session();if(!s)return Promise.reject(err('no_session'));
  if(Date.now()<s.x-120000)return Promise.resolve(s.a);
  return auth('refresh_token',{refresh_token:s.r}).then(function(n){return n.a;},function(e){logout();throw err('no_session');});}
function logout(){try{localStorage.removeItem(SK);}catch(_){}}
window.DJJ_SELLOS={
  rpc:rpc,
  login:function(email,pass){return auth('password',{email:email,password:pass});},
  session:session,logout:logout,
  staff:function(fn,args){return token().then(function(t){return rpc(fn,args,t);}).catch(function(e){if(/JWT|jwt|expired/.test(e.message)){logout();throw err('no_session');}throw e;});}
};
})();
