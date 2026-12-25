'use strict';
{
const $=s=>document.querySelector(s), esc=v=>String(v??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const plata=n=>n===''||n==null||isNaN(n)?'Sin definir':'$\u00a0'+Math.round(+n).toLocaleString('es-AR');
const p2=n=>String(n).padStart(2,'0'), ymd=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
const fe=s=>{const[a,b,c]=String(s).split('-').map(Number);return new Date(a,b-1,c)}, mas=(s,n)=>{const d=fe(s);d.setDate(d.getDate()+n);return ymd(d)};
const min=h=>{const[a,b]=String(h||'0:0').split(':').map(Number);return a*60+(b||0)}, hm=m=>`${p2(Math.floor(m/60)%24)}:${p2(Math.round(m%60))}`;
const corta=s=>fe(s).toLocaleDateString('es-AR',{weekday:'short',day:'numeric',month:'short'}), larga=s=>fe(s).toLocaleDateString('es-AR',{weekday:'long',day:'numeric',month:'long'});
const cuando=t=>new Date(t).toLocaleString('es-AR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false}), hoy=()=>ymd(new Date());
const may=s=>s.charAt(0).toUpperCase()+s.slice(1), dig=s=>String(s||'').replace(/\D/g,'');
const guarda={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch{}}};

const EST={pendiente:'Por aprobar',cambios:'Hay que corregir',aprobado:'Asignado, sin confirmar',confirmado:'Confirmado',realizado:'Hecho',rechazado:'Rechazado',cancelado:'Cancelado'};
const DIAS=['Dom','Lun','Mar','Mié','Jue','Vie','Sáb'];
/* Reglas del estudio. Lo privado (alias, dirección, celular) se carga en la base, no acá. */
const AJ0={nomT:'Jazmín',nomA:'Valen',dias:[2,3,4,5,6],desde:'11:00',hasta:'20:00',pausa:30,valorHora:0,minimo:50000,promo2:60000,promo3:70000,promo4:80000,senaFija:35000,horasSena:48,datosSena:'',direccion:'',celu:'',
promoTxt:'Mini tattoo de 4/5 cm en línea fina.\nDiseños sencillos (incluye frases, palabras o fechas).\nTinta roja o negra.\nPromo por persona.\nAbonando en efectivo.',si:'',no:'',
faq:'¿Puedo ir con alguien? No, por espacio pedimos venir sin acompañantes.\n¿Puedo ir con niños o mascotas? No se permite.\n¿Cuánto me esperan? 15 minutos. Después se pierde la seña y hay que reprogramar.\n¿La seña se devuelve? No. Para cancelar hay que avisar 24 hs antes, si no se pierde.\n¿Puedo cambiar el diseño? Sí, avisando un día antes.',
m_precio:'El mínimo por sesión es {minimo}, por lo que ese sería el valor de uno solo. Si no, tenés la promo de dos tattoos por {promo2}.',
m_salud:'• ¿Qué edad tenés?\n\n• ¿Estás embarazada o en período de lactancia?\n\n• ¿Tenés alguna enfermedad o condición médica que deba conocer? (Por ejemplo: diabetes, epilepsia, enfermedades cardíacas, trastornos de coagulación, etc.).\n\n• ¿Padecés alguna enfermedad infectocontagiosa? (Por ejemplo: HIV, hepatitis, tuberculosis, etc.).\n\n• ¿Tenés alguna alergia? (Al látex, metales, medicamentos, anestésicos, tintas u otras).\n\n• ¿Tenés alguna afección en la piel en la zona a tatuar? (Hongos, dermatitis, psoriasis, eczema, heridas, quemaduras, etc.).\n\n• ¿Estás realizando o realizaste recientemente algún tratamiento dermatológico? (Por ejemplo, isotretinoína/Roaccutan).\n\n• ¿Estás tomando algún medicamento de forma habitual? Si es así, ¿cuál?\n\n• ¿Tomás anticoagulantes o algún medicamento que pueda aumentar el sangrado?\n\n• ¿Tuviste alguna vez una mala reacción al hacerte un tatuaje o un piercing?\n\n• ¿Sos propenso/a a formar queloides o cicatrices hipertróficas?',
m_aprobado:'CONFIRMACIÓN DEL TURNO:\nAgendado el turno el día {fecha} a las {hora} hs\n\nLa seña puede ser x Mercado Pago\nSEÑA: {sena}\n\nResto a pagar: {resto}\n{medios}\n\nDATOS:\n{pago}\n\n[Las señas son sin devolución y el tiempo de cancelación del turno es de 24 hs, sino se pierde la seña]\n\n❗️Por favor llegar a horario, la tolerancia será de 15 minutos sino se perderá la seña debiendo reprogramar el turno\n❗️De necesitar modificar el diseño a tatuar avisar un día antes por favor 🙏🏼\n❗️Por un tema de espacio en el estudio pido que vengan sin acompañantes\n❗️No se permite el ingreso con niños o mascotas\n\nDirección: {direccion}\n\nCelu: {celu}',
m_confirmado:'¡Gracias {cliente}! Recibimos la seña y tu turno quedó confirmado para el {dia} a las {hora} hs.\n\nResto a pagar: {resto}\n{medios}',
m_recordatorio:'¡Hola {cliente}! Te recuerdo tu turno: {dia} a las {hora} hs. ¿Me confirmás que venís?\n\n❗️La tolerancia es de 15 minutos\n❗️Vení sin acompañantes, niños ni mascotas\n❗️No te rasures ni uses cremas en la zona. Si está irritada o quemada por el sol, avisame antes\n\nDirección: {direccion}',
m_cuidados:'¡Hola {cliente}! Gracias por venir. Seguí las indicaciones de cuidado que te dio Jazmín. Cualquier duda escribinos.',
semRetoque:4,
m_control:'¡Hola {cliente}! ¿Cómo curó el tatuaje? Mandame una foto con buena luz. Si alguna parte se despintó, coordinamos un retoque.',
m_retoque:'¡Hola {cliente}! Te agendé el retoque para el {dia} a las {hora} hs. {costo}\n\n¿Me confirmás que venís?\n\nDirección: {direccion}',
m_espera:'¡Hola {cliente}! Se liberó un turno: {dia} a las {hora} hs. ¿Lo querés? Avisame así te lo guardo.',
m_link:'¡Hola {cliente}! Para armar tu consulta completá este formulario, son unos minutos:\n{link}',
m_consent:'• Elegí el diseño, el tamaño y la zona, y estoy de acuerdo.\n• Sé que un tatuaje es permanente.\n• Me explicaron que puede haber molestias, inflamación o enrojecimiento y que, en algunos casos, puede haber una infección o una reacción alérgica.\n• Contesté las preguntas de salud con la verdad y sin ocultar nada.\n• No tomé alcohol ni drogas antes de venir.\n• Voy a seguir los cuidados que me indiquen.\n• Sé que las líneas y el color pueden cambiar con el tiempo, y que algunas zonas necesitan retoque.\n• Autorizo al estudio a realizarme el tatuaje.'};
/* Fotos que acompañan a cada mensaje */
const FOTOS={aprobado:'precuidados.jpg',precio:'promos.jpg'};
/* Mismas preguntas que m_salud, para cargar las respuestas */
const SALUD={emb:'Embarazo o lactancia',enf:'Enfermedad o condición médica',inf:'Enfermedad infectocontagiosa',ale:'Alergias',piel:'Afección en la piel de la zona',der:'Tratamiento dermatológico',med:'Medicación habitual',anti:'Anticoagulantes',reac:'Mala reacción a un tatuaje o piercing',quel:'Queloides o cicatrices hipertróficas'};
const nT=()=>S.aj.nomT||'la tatuadora', nA=()=>S.aj.nomA||'tu asistente';
const S={rol:'tatuadora',real:null,modo:'carga',tab:'hoy',filtro:'todas',q:'',sol:[],dec:{},msg:[],bloq:{},lect:{},aj:{...AJ0},ancla:hoy(),dia:hoy(),vcal:'mes',ocultos:{realizado:0},sel:null,edit:null,turnos:[],refs:[],resp:null,sucio:{},listo:{},yo:null,per:{},usu:[],urls:{},esp:[],ped:[],priv:{},ex:null,mesP:hoy().slice(0,7),desde:Date.now()};
let B=null,ASSETS=null;

/* ---------- Dibujos de ejemplo ---------- */
const svg=b=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 156"><rect width="132" height="156" fill="#fff"/><g fill="none" stroke="#141414" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${b}</g></svg>`);
const DIB={olivo:svg('<path d="M58 146C70 104 62 62 76 14"/><path d="M66 112c-24 0-36-12-40-26 20-2 34 8 40 26zM67 88c20-2 34-14 38-30-22 0-34 12-38 30zM67 62C48 60 38 50 36 36c18 2 28 12 31 26zM71 40c14-2 24-12 26-24-16 2-24 12-26 24z"/><ellipse cx="86" cy="104" rx="9" ry="13" transform="rotate(-24 86 104)"/><ellipse cx="46" cy="124" rx="8" ry="12" transform="rotate(28 46 124)"/>'),
corazon:svg('<path d="M66 108C30 82 32 50 50 50c10 0 15 8 16 14 2-7 8-15 18-14 18 2 16 34-18 58z"/>'),
ola:svg('<path d="M12 120c30 4 42-12 40-38C50 52 78 34 106 50c-18-2-28 8-24 20 3 9 16 9 18 0M12 136c40 6 74-2 108-8M20 104c16 0 22-10 22-24"/><circle cx="94" cy="30" r="13"/>')};
const src=r=>r.id?S.urls[r.id]||'':r.ej?DIB[r.ej]:/^data:image\//.test(r.data||'')?r.data:'';
const mini=s=>{const r=(s.refs||[]).find(src);return r?`<img class="mini" alt="" src="${esc(src(r))}">`:'<span class="mini sinfoto">Sin foto</span>'};

/* ---------- Ejemplos: solo modo demo o botón explícito ---------- */
function ejemplos(){
  const h=hoy(),now=Date.now(),H=36e5,y=+h.slice(0,4),fies=[[`${y}-12-24`,'Nochebuena'],[`${y}-12-25`,'Navidad'],[`${y}-12-31`,'Fin de año'],[`${y+1}-01-01`,'Año nuevo']],d=[];
  for(let i=0;d.length<8;i++){const k=mas(h,i);if(AJ0.dias.includes(fe(k).getDay())&&!fies.some(f=>f[0]===k))d.push(k)}
  let pas=mas(h,-1);while(!AJ0.dias.includes(fe(pas).getDay()))pas=mas(pas,-1);
  const SANO=Object.fromEntries(Object.keys(SALUD).map(k=>[k,''])),s=(o,t)=>({ejemplo:true,rev:1,sesion:1,ficha:{edad:28,r:SANO,ts:now-t*H},color:'Negro',link:'',refs:[],avisos:{},creado:now-t*H,act:now-t*H,...o}), dc=(v,o,t)=>({v,rev:1,nota:'',ts:now-t*H,ejemplo:true,...o});
  return{solicitudes:{
    ej1:s({cliente:'Martina R.',contacto:'+54 9 11 5555-0101',zona:'Antebrazo interno',tamano:'15 × 4 cm',resumen:'Es su primer tatuaje. Preguntó por los cuidados y si duele en esa zona. Prefiere la tarde.',idea:'Rama de olivo en línea fina, sin sombra. Cuatro hojas y dos aceitunas, vertical siguiendo el brazo.',refs:[{ej:'olivo'}],presupuesto:90000,sena:35000,duracion:2,turnos:[{fecha:d[2],hora:'16:00'},{fecha:d[3],hora:'15:00'},{fecha:d[4],hora:'18:00'}]},3),
    ej2:s({cliente:'Lucas P.',contacto:'+54 9 11 5555-0102',zona:'Pecho, lado izquierdo',tamano:'12 × 10 cm',color:'Color',resumen:'Viene recomendado. Ya tiene dos tatuajes tradicionales.',idea:'Golondrina tradicional con cinta “Home”. Rojo, amarillo y verde.',presupuesto:140000,sena:35000,duracion:3,turnos:[{fecha:d[1],hora:'15:00'}],senaPaga:{monto:35000,medio:'Transferencia',ts:now-24*H},avisos:{aprobado:now-29*H,confirmado:now-23*H}},50),
    ej3:s({cliente:'Sofía G.',contacto:'+54 9 11 5555-0103',zona:'Costilla',tamano:'18 × 3 cm',resumen:'Quiere una frase en latín, mandó la tipografía. Puede cualquier día a la mañana.',idea:'Lettering “Amor fati” en script fino, una sola línea.',presupuesto:60000,sena:35000,duracion:1.5,turnos:[{fecha:d[3],hora:'11:00'}]},26),
    ej4:s({cliente:'Tomás V.',contacto:'+54 9 11 5555-0104',zona:'Brazo derecho',tamano:'Manga completa',color:'Negro y grises',resumen:'Manga japonesa en varias sesiones. Esta es la primera, solo contorno.',idea:'Koi subiendo entre olas y flores de cerezo.',refs:[{ej:'ola'}],presupuesto:220000,sena:35000,duracion:4,turnos:[{fecha:d[4],hora:'13:00'}]},30),
    ej5:s({cliente:'Camila D.',contacto:'+54 9 11 5555-0105',zona:'Dedo índice',tamano:'1 × 1 cm',ficha:null,urgente:true,resumen:'Quiere algo chiquito antes de viajar. Sabe que en los dedos se puede borrar con el tiempo.',idea:'Dos minis en línea fina: un corazón y la fecha 12.05.',refs:[{ej:'corazon'}],presupuesto:60000,promo:2,sena:35000,duracion:1,turnos:[{fecha:d[1],hora:'18:30'},{fecha:d[2],hora:'11:00'}]},1),
    ej6:s({cliente:'Julián F.',contacto:'+54 9 11 5555-0106',zona:'Pantorrilla',tamano:'14 × 9 cm',color:'Negro y grises',resumen:'Segundo tatuaje con el estudio.',idea:'Faro con olas, sombreado a puntos.',presupuesto:135000,sena:35000,duracion:3,turnos:[{fecha:pas,hora:'14:00'}],senaPaga:{monto:35000,medio:'Transferencia',ts:now-150*H},hecho:{ts:now-8*H,cobrado:100000,medio:'Efectivo'},avisos:{aprobado:now-160*H,confirmado:now-149*H,recordatorio:now-50*H}},180),
    ej7:s({cliente:'Renata L.',contacto:'+54 9 11 5555-0107',zona:'Mano',tamano:'3 × 3 cm',resumen:'Sabe que en la mano se despinta.',idea:'Luna en línea fina.',presupuesto:50000,sena:35000,duracion:1,turnos:[{fecha:mas(pas,-35),hora:'15:00'}],senaPaga:{monto:35000,medio:'Transferencia',ts:now-990*H},hecho:{ts:now-840*H,cobrado:15000,medio:'Efectivo'},avisos:{aprobado:now-995*H,confirmado:now-989*H,recordatorio:now-870*H,cuidados:now-838*H,control:now-20*H}},1000)},
  espera:{w1:{cliente:'Bruno S.',contacto:'+54 9 11 5555-0108',idea:'Una brújula chiquita',dias:[2,4],ts:now-90*H,ejemplo:true},w2:{cliente:'Agustina M.',contacto:'+54 9 11 5555-0109',idea:'Frase en la costilla',dias:[],ts:now-40*H,ejemplo:true}},
  pedidos:{p1:{cliente:'Nadia B.',contacto:'+54 9 11 5555-0110',ts:now-9*H,listo:now-2*H,ejemplo:true,datos:{cliente:'Nadia B.',contacto:'+54 9 11 5555-0110',idea:'Una mariposa en línea fina, sin color.',zona:'Tobillo',tamano:'4 cm',dias:'Miércoles o sábados a la tarde',refs:[],ficha:{edad:31,r:SANO,ts:now-2*H}}}},
  decisiones:{ej2:dc('aprobado',{precio:140000,sena:35000,duracion:3,turno:{fecha:d[1],hora:'15:00'},nota:'Me encanta. Que venga sin crema en la zona.'},30),ej3:dc('cambios',{nota:'En costilla necesito 2 horas. Subí el presupuesto a $90.000 y confirmá el tamaño.'},20),ej4:dc('aprobado',{precio:220000,sena:35000,duracion:4,turno:{fecha:d[4],hora:'13:00'},nota:'Que traiga algo para comer, es larga.'},5),ej6:dc('aprobado',{precio:135000,sena:35000,duracion:3,turno:{fecha:pas,hora:'14:00'}},170),ej7:dc('aprobado',{precio:50000,sena:35000,duracion:1,turno:{fecha:mas(pas,-35),hora:'15:00'}},996)},
  bloqueos:Object.fromEntries(fies.filter(f=>f[0]>=h).map(f=>[f[0],{motivo:f[1],ejemplo:true}])),
  ajustes:{estudio:{...AJ0,ejemplo:true,datosSena:'ejemplo.mp (de muestra)',direccion:'Calle Ejemplo 123',celu:'11-5555-0100'}},
  mensajes:{m1:{de:'asistente',texto:'Nueva solicitud',solicitudId:'ej5',auto:true,ts:now-H,ejemplo:true},m2:{de:'asistente',texto:'Camila pregunta si puede ser hoy mismo, porque se va de viaje.',solicitudId:'ej5',pide:true,ts:now-.9*H,ejemplo:true},m3:{de:'tatuadora',texto:'Acordate de pedir foto de la zona cuando sea una cobertura.',ts:now-6*H,ejemplo:true},m4:{de:'asistente',texto:'Dale, lo sumo a las preguntas.',ts:now-5.8*H,ejemplo:true}},lecturas:{}}
}

/* ---------- Datos: base compartida o demo en este navegador ---------- */
function local(){
  const K='stencil-demo-v2';let D;try{D=JSON.parse(guarda.get(K))}catch{}D||=ejemplos();const subs={},
  filas=c=>Object.entries(D[c]||{}).map(([id,x])=>({id,...x})),avisa=c=>{guarda.set(K,JSON.stringify(D));subs[c]?.(filas(c))};
  addEventListener('storage',e=>{if(e.key===K&&e.newValue){D=JSON.parse(e.newValue);for(const c in subs)subs[c](filas(c))}});
  return{sub(c,f){subs[c]=f;f(filas(c))},async set(c,id,d){(D[c]||={})[id]=d;avisa(c)},async upd(c,id,p){Object.assign(D[c][id],p);avisa(c)},async del(c,id){delete D[c]?.[id];avisa(c)}}
}
/* Base de datos: cada tabla guarda {id, data}. Los permisos los decide la base (base.sql), no esta página. */
function nube(sb){
  const subs={},turno={},falla=e=>{throw{code:e.code==='42501'?'permission_denied':e.code,message:e.message}},T=['perfiles','solicitudes','decisiones','mensajes','bloqueos','ajustes','lecturas','espera','pedidos','personales'];
  async function trae(c){const s=subs[c];if(!s)return;const n=turno[c]=(turno[c]||0)+1,o=[];
    try{if(c==='perfiles'){const{data,error}=await sb.from(c).select('*').order('creado');if(error)falla(error);o.push(...data)}
      else if(c==='mensajes'){const{data,error}=await sb.from(c).select('id,data').order('modificado',{ascending:false}).limit(500);if(error)falla(error);o.push(...data.map(x=>({id:x.id,...x.data})))}
      else for(let a=0;;a+=1000){const{data,error}=await sb.from(c).select('id,data').order('id').range(a,a+999);if(error)falla(error);o.push(...data.map(x=>({id:x.id,...x.data})));if(data.length<1000)break}
      if(n===turno[c])s.f(o)}catch(e){if(n===turno[c])s.er(e)}}
  const todoYa=()=>T.forEach(trae);
  sb.channel('stencil').on('postgres_changes',{event:'*',schema:'public'},p=>trae(p.table)).subscribe(e=>{if(e==='SUBSCRIBED')todoYa()});
  addEventListener('online',todoYa);document.addEventListener('visibilitychange',()=>{if(!document.hidden)todoYa()});setInterval(()=>{if(!document.hidden)todoYa()},6e4);
  const ya=async(p,c)=>{const{error}=await p;if(error)falla(error);await trae(c)};
  return{sub(c,f,er){subs[c]={f,er};trae(c)},set:(c,id,d)=>ya(sb.from(c).upsert({id,data:d}),c).then(()=>{if(c==='mensajes'&&(d.aviso||!d.auto))AVI.manda({mensaje:id})}),upd:(c,id,p)=>ya(sb.rpc('fusionar',{tabla:c,clave:id,cambios:p}),c),del:(c,id)=>ya(sb.from(c).delete().eq('id',id),c)}
}
/* Fotos en carpeta privada: se ven con links firmados que vencen */
function fotos(sb){const F=sb.storage.from('fotos');return{async upload(b){const id=crypto.randomUUID()+'.jpg',{error}=await F.upload(id,b,{contentType:'image/jpeg'});if(error)throw error;await this.firma([id]);return{id}},
  async firma(ids){const{data}=await F.createSignedUrls(ids,43200);for(const x of data||[])if(x.signedUrl)S.urls[x.path]=x.signedUrl},async delete(id){await F.remove([id])}}}
let firmado=0;async function urls(){if(!ASSETS)return;if(Date.now()-firmado>36e6){S.urls={};firmado=Date.now()}const f=[...new Set(S.sol.flatMap(s=>(s.refs||[]).map(r=>r.id)).concat(S.ped.flatMap(p=>(p.datos?.refs||[]).map(r=>r.id))).filter(i=>i&&!(i in S.urls)))];if(!f.length)return;for(const i of f)S.urls[i]='';for(let a=0;a<f.length;a+=100)await ASSETS.firma(f.slice(a,a+100));pronto()}
const nid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function toast(t){const e=$('#toast');e.textContent=t;try{e.hidePopover();e.showPopover()}catch{}clearTimeout(toast.t);toast.t=setTimeout(()=>{try{e.hidePopover()}catch{}},3600)}
async function graba(p,ok){try{await p;if(ok)toast(ok);return true}catch(e){toast(e?.code==='quota_exceeded'?'El espacio está lleno. Eliminá solicitudes viejas.':['permission_denied','invalid_argument','not_granted'].includes(e?.code)?'Tu usuario no tiene permiso para guardar esto.':'No se pudo guardar. Revisá la conexión y probá de nuevo.');return false}}
/* Se guarda solo el id de quien hizo cada cosa; el nombre se busca al mostrar */
const firma=()=>S.yo?.id?{por:S.yo.id}:{}, rolT=r=>({tatuadora:'Tatuadora',moderador:'Moderador'})[r]||'Asistente', nombre=m=>S.per[m.por]?.name||(m.de==='tatuadora'?nT():nA()), mio=m=>S.yo?.id&&m.por?m.por===S.yo.id:m.de===S.rol;
const nota=(texto,solicitudId,de=S.rol,aviso='')=>B.set('mensajes',nid(),{de,...firma(),texto,solicitudId:solicitudId||'',auto:true,...(aviso?{aviso}:{}),ts:Date.now()}).catch(()=>{});
function avisaAca(){const n=S.msg.filter(m=>m.ts>S.desde&&m.de!==S.rol&&(m.aviso||!m.auto)).sort((a,b)=>b.ts-a.ts)[0];if(!n)return;S.desde=n.ts;if(S.rol!==(S.real||S.rol)||document.body.classList.contains('afuera')||(!n.auto&&S.tab==='chat'))return;toast(n.aviso||`${nombre(n)}: ${n.texto.slice(0,80)}`)}

/* ---------- Reglas del negocio ---------- */
/* Un retoque lo agenda la asistente y no necesita aprobación: trae su propia decisión */
const decide=s=>{if(s.retoque)return s.turnos?.[0]?{v:'aprobado',rev:s.rev,nota:'',precio:s.presupuesto,sena:0,duracion:s.duracion,turno:s.turnos[0],ts:s.asignado||s.creado}:null;const d=S.dec[s.id];return d&&d.rev===s.rev?d:null};
function estado(s){if(s.cancelado)return'cancelado';const d=decide(s);if(!d)return'pendiente';if(d.v!=='aprobado')return d.v;return s.hecho?'realizado':s.senaPaga?'confirmado':'aprobado'}
const firme=s=>{const d=decide(s);return d?.v==='aprobado'?d:null};
const turnosDe=s=>firme(s)?[firme(s).turno]:(s.turnos||[]), durDe=s=>+(firme(s)?.duracion||s.duracion)||1, precioDe=s=>+(firme(s)?.precio??s.presupuesto)||0, senaDe=s=>+(firme(s)?.sena??s.sena)||0;
const saldoDe=s=>precioDe(s)-(+s.senaPaga?.monto||0), porId=id=>S.sol.find(s=>s.id===id), tsTurno=t=>{const d=fe(t.fecha);d.setMinutes(min(t.hora));return+d};
const rango=(h,dur)=>`${h} a ${hm(min(h)+dur*60)}`;
function eventos(fecha){const o=[];for(const s of S.sol){const e=estado(s);if(e==='rechazado'||e==='cancelado')continue;for(const t of turnosDe(s))if(t.fecha===fecha)o.push({s,e,t,a:min(t.hora),z:min(t.hora)+durDe(s)*60})}return o.sort((x,y)=>x.a-y.a)}
/* Cosas que la tatuadora carga en su calendario. Se guardan con los días bloqueados; si son privadas, el título va aparte y la asistente no lo recibe. */
const propios=f=>Object.values(S.bloq).filter(b=>b.ev&&b.fecha===f).map(p=>({p,e:'personal',t:{fecha:f,hora:p.hora},a:min(p.hora),z:min(p.hasta),n:p.titulo||(S.rol==='tatuadora'&&S.priv[p.id]?.titulo)||'Ocupada'}));
const agenda=f=>[...eventos(f),...propios(f)].sort((x,y)=>x.a-y.a);
function problemas(t,dur,ex){
  const o=[],a=min(t.hora),z=a+dur*60,b=S.bloq[t.fecha];
  if(tsTurno(t)<Date.now())o.push('ya pasó');if(b)o.push('día bloqueado: '+b.motivo);else if(!S.aj.dias.includes(fe(t.fecha).getDay()))o.push('no es un día de trabajo');
  if(a<min(S.aj.desde)||z>min(S.aj.hasta))o.push('fuera del horario del estudio');
  for(const v of eventos(t.fecha))if(v.s.id!==ex){const f=!!firme(v.s);if(a<v.z&&v.a<z)o.push((f?'se superpone con ':'también propuesto a ')+v.s.cliente);else if(f&&a<v.z+ +S.aj.pausa&&v.a<z+ +S.aj.pausa)o.push('sin pausa suficiente con '+v.s.cliente)}
  for(const v of propios(t.fecha))if(a<v.z&&v.a<z)o.push('se superpone con '+(v.n==='Ocupada'?'un horario ocupado':v.n));
  return o}
function huecos(dur,n,ex){
  const o=[];for(let i=0;i<60&&o.length<n;i++){const f=mas(hoy(),i);let del=0;for(let m=min(S.aj.desde);m+dur*60<=min(S.aj.hasta)&&del<2&&o.length<n;m+=30){const t={fecha:f,hora:hm(m)};if(!problemas(t,dur,ex).length){o.push(t);del++;m+=Math.max(dur*60,120)-30}}}return o}
/* Salud: r[k] es '' si contestó que no, o el detalle si contestó que sí. Lo que falta queda sin clave. */
function saludDe(s){const f=s.ficha;if(!f)return{falta:'Faltan las preguntas de salud.',av:[]};const av=[],no=Object.keys(SALUD).filter(k=>f.r?.[k]==null);if(f.edad&&f.edad<18)av.push(`Tiene ${f.edad} años`);for(const k in SALUD)if(f.r?.[k])av.push(SALUD[k]+(f.r[k]==='Sí'?'':': '+f.r[k]));return{falta:[!f.edad&&'edad',no.length&&`${no.length} ${no.length===1?'pregunta':'preguntas'} de salud`].filter(Boolean).join(' y ').replace(/^(.)/,'Falta $1')+(f.edad&&!no.length?'':'.'),av}}
const verSalud=s=>['aprobado','confirmado'].includes(estado(s))&&saludDe(s).av.length&&s.ficha.ts>(decide(s)?.ts||0)&&!(s.saludVista>=s.ficha.ts);
/* Único lugar que decide qué le toca hacer a la asistente con cada cliente */
function siguiente(s){
  const n=primera(s),e=estado(s),d=decide(s),av=s.avisos||{},now=Date.now(),t=firme(s)?.turno,ya=k=>(av[k]||0)>(d?.ts||0),fal=t?tsTurno(t)-now:0,T=t?`${may(corta(t.fecha))}, ${t.hora}`:'';
  const salud=()=>av.salud?{p:3,k:'Cargar lo que contestó de salud',b:`¿${n} contestó las preguntas de salud?`,x:'Cargá sus respuestas',a:'salud'}:{p:2,k:'Mandar las preguntas de salud',b:`Mandale las preguntas de salud a ${n}`,x:'',msg:'salud',t:'Mandale las preguntas de salud'};
  if(s.retoque&&e==='aprobado'){if(fal+durDe(s)*36e5<0)return{p:1,b:`Cerrá el retoque de ${n}`,x:T,a:'cerrar'};return ya('retoque')?{p:3,b:`¿${n} confirmó el retoque?`,x:T,a:'retoqueOk'}:{p:1,b:`Avisale a ${n} del retoque`,x:T,msg:'retoque',t:'Mandale este mensaje'}}
  if(e==='pendiente'&&!s.ficha)return salud();
  if(e==='cambios')return{p:0,k:'Corregir la consulta',b:`Corregí la consulta de ${n}`,x:d.nota,a:'corregir'};
  if(e==='aprobado'){if(!ya('aprobado'))return{p:1,k:'Avisar y pedir la seña',b:`Pedile la seña a ${n}`,x:T,msg:'aprobado',t:'Mandale este mensaje'};if(!s.ficha)return salud();const v=now-av.aprobado>S.aj.horasSena*36e5||fal<0;return{p:v?1:3,k:v?'Venció el plazo de la seña':'Registrar la seña cuando pague',b:v?`${n} no pagó la seña a tiempo`:`¿${n} ya pagó la seña?`,x:`${plata(senaDe(s))} para el ${corta(t.fecha)}`,a:'sena',v}}
  if(e==='rechazado')return ya('rechazado')?{}:{p:2,k:'Avisar que no se toma',b:`Avisale a ${n} que no se toma`,x:d.nota||'',msg:'rechazado',t:'Mandale este mensaje'};
  if(e==='confirmado'){if(S.cierra2===s.id||fal+durDe(s)*36e5<0)return{p:1,k:'Cerrar el turno',b:`Cerrá el ${s.retoque?'retoque':'turno'} de ${n}`,x:saldoDe(s)?`Falta cobrar ${plata(saldoDe(s))}`:'Sin cargo',a:'cerrar'};if(!s.ficha)return salud();if(fal<48*36e5&&!ya('recordatorio'))return{p:1,k:'Recordarle el turno',b:`Recordale el turno a ${n}`,x:T,msg:'recordatorio',t:'Recordale el turno'};if(!s.consent&&t.fecha===hoy())return{p:1,b:`Hacele firmar el consentimiento a ${n}`,x:T,a:'firmar'};if(!s.retoque&&fal>=48*36e5&&!ya('confirmado'))return{p:2,k:'Avisar que llegó la seña',b:`Avisale a ${n} que quedó confirmado`,x:T,msg:'confirmado',t:'Avisale que quedó confirmado'};return{t:'No tenés nada que hacer por ahora.'}}
  if(e==='realizado'){if(!ya('cuidados'))return{p:3,k:'Mandar los cuidados',b:`Mandale los cuidados a ${n}`,x:'Ya se tatuó',msg:'cuidados',t:'Mandale los cuidados'};if(!s.retoque&&!s.sinRetoque&&now-s.hecho.ts>(+S.aj.semRetoque||4)*6048e5&&!S.sol.some(x=>x.de===s.id&&!x.cancelado))return ya('control')?{p:4,b:`¿${n} necesita retoque?`,x:'Fijate en la foto que mandó',a:'retoque'}:{p:4,b:`Pedile a ${n} la foto curada`,x:'Para ver si necesita retoque',msg:'control',t:'Pedile una foto'}}
  return{}}
const tareas=()=>S.sol.map(s=>({...siguiente(s),s})).filter(x=>x.b).sort((a,b)=>a.p-b.p);
const paraVer=()=>S.sol.filter(verSalud), porFirmar=()=>S.sol.filter(s=>estado(s)==='confirmado'&&!s.consent&&firme(s).turno.fecha===hoy());
/* Lista de espera: turnos cancelados que siguen libres y le sirven a alguien */
const espera_=t=>S.esp.filter(w=>!w.dias?.length||w.dias.includes(fe(t.fecha).getDay())).sort((a,b)=>a.ts-b.ts);
const libres=()=>S.sol.filter(s=>s.cancelado&&!s.esperaVista&&firme(s)).map(s=>({s,t:firme(s).turno})).filter(x=>tsTurno(x.t)>Date.now()&&!problemas(x.t,durDe(x.s),x.s.id).length&&espera_(x.t).length);
const llegaron=()=>S.ped.filter(p=>p.datos).sort((a,b)=>a.listo-b.listo);
const pendientes=()=>S.sol.filter(s=>estado(s)==='pendiente').sort((a,b)=>!!b.urgente-!!a.urgente||a.act-b.act), preguntas=r=>S.msg.filter(m=>m.pide&&!m.resuelta&&m.de!==r);
/* Completa las {palabras} de un mensaje. Sin cliente, solo las del estudio */
function rellena(k,s,otro){
  const a=S.aj,$$=n=>plata(n).replace(/\s/,''),t=otro||s&&firme(s)?.turno,v={minimo:$$(a.minimo),promo2:$$(a.promo2),promo3:$$(a.promo3),promo4:$$(a.promo4),pago:a.datosSena,direccion:a.direccion,celu:a.celu};
  if(s)Object.assign(v,{cliente:String(s.cliente).split(' ')[0],precio:$$(precioDe(s)),sena:$$(senaDe(s)),resto:$$(precioDe(s)-(s.senaPaga?+s.senaPaga.monto||0:senaDe(s))),costo:precioDe(s)?`El valor es ${$$(precioDe(s))}.`:'Es sin cargo.',link:s.link||'',medios:s.promo?'• Efectivo':'• Efectivo\n• Mercado Pago'});
  if(t)Object.assign(v,{fecha:`${t.fecha.slice(8)}/${t.fecha.slice(5,7)}`,dia:larga(t.fecha),hora:t.hora});
  return String(a['m_'+k]||'').replace(/\{(\w+)\}/g,(x,q)=>q in v?v[q]:x)}
function plantillas(s){
  const n=primera(s),d=decide(s),P={salud:['Preguntas de salud',rellena('salud',s)],precio:['Precio y promos',rellena('precio',s)],
  recibido:['Recibimos tu idea',`¡Hola ${n}! Ya le pasé tu idea a ${nT()}. En cuanto la revise te escribo.`],
  cambios:['Consultar un cambio',`¡Hola ${n}! Vimos tu idea y queremos ajustar algo antes de confirmar. ${d?.nota||''}\n¿Te sirve así?`],
  rechazado:['No tomamos el trabajo',`¡Hola ${n}! Gracias por escribirnos. Vimos tu idea y esta vez no vamos a poder tomarla. Si más adelante querés hacerte otra cosa, escribinos.`]};
  if(firme(s))Object.assign(P,{aprobado:['Confirmación del turno y seña',rellena('aprobado',s)],confirmado:['Seña recibida',rellena('confirmado',s)],recordatorio:['Recordatorio',rellena('recordatorio',s)],cuidados:['Cuidados',rellena('cuidados',s)],
  control:['Pedir foto curado',rellena('control',s)]});
  if(s.retoque){for(const k of['aprobado','confirmado','control','precio','recibido','cambios','rechazado'])delete P[k];if(firme(s))P.retoque=['Aviso del retoque',rellena('retoque',s)]}
  return{P}}
const adjunto=k=>FOTOS[k]?`<div class="adj"><button class="f" type="button" data-a="ampliar" aria-label="Ampliar foto"><img alt="Foto que va con el mensaje" src="${FOTOS[k]}"></button><div><b>Va con esta foto</b><br><button class="lnk" type="button" data-a="compartir" data-v="${FOTOS[k]}">Compartir foto</button></div></div>`:'';

/* ---------- Pintar sin pisar lo que se está escribiendo ---------- */
const espera=new Map();
function pinta(sel,h){const el=$(sel);if(el._h===h)return;const f=document.activeElement;
  if(f&&f!==el&&el.contains(f)&&f.matches('textarea,select,input:not([type=radio],[type=checkbox])')){espera.set(sel,h);return}
  espera.delete(sel);const id=el.contains(f)?f.id:'',y=el.scrollTop,ab=[...el.querySelectorAll('details[open][id]')].map(x=>x.id).filter(x=>!(S.cierra||[]).includes(x));S.cierra=null;el.innerHTML=h;el._h=h;
  for(const x of el.querySelectorAll('input,textarea,select'))if(x.id in S.sucio)x.type==='radio'||x.type==='checkbox'?x.checked=S.sucio[x.id]:x.value=S.sucio[x.id];
  for(const x of ab)if(document.getElementById(x))document.getElementById(x).open=true;
  el.scrollTop=y;if(id)document.getElementById(id)?.focus({preventScroll:true})}
document.addEventListener('focusout',()=>setTimeout(()=>{for(const[s,h]of[...espera])pinta(s,h)},450));
document.addEventListener('input',e=>{const x=e.target;if(x.closest('#hoja,#dia,#guia,#extra')&&x.id){if(x.type==='radio')for(const r of document.getElementsByName(x.name))S.sucio[r.id]=r.checked;else S.sucio[x.id]=x.type==='checkbox'?x.checked:x.value}});

/* ---------- Hoy: en PC dos columnas, en celular una pestaña por vez ---------- */
const esta=(e,t)=>`<span class="es ${e}">${t||EST[e]}</span>`, primera=s=>String(s.cliente).split(' ')[0];
function vHoy(){
  const as=S.rol==='asistente',pe=pendientes(),pr=preguntas(S.rol),t=as?tareas():[];$('#hoy-t').textContent=may(larga(hoy()));
  if(!S.sol.length&&!S.ped.length){pinta('#hoy',`<div class="pan vacio pila"><p><b>Todavía no hay consultas</b>${as?'Cargá la primera después de hablar con un cliente.':`Cuando ${nA()} cargue una, aparece acá para que la apruebes.`}</p>${S.real==='tatuadora'?'<div><button class="btn" data-a="ejemplos">Probar con ejemplos</button></div>':''}</div>`);return}
  const F=(a,id,t,x,f='')=>`<button class="fi" data-a="${a}" data-id="${esc(id)}">${f}<span><b>${t}</b>${x?`<small class="una">${x}</small>`:''}</span></button>`,G=(t,l)=>l.length?`<h3 class="gr">${t}</h3>${l.join('')}`:'';
  const pg=pr.map(m=>F('responder',m.id,esc(m.texto),`${esc(as?nT():nA())} te pregunta${porId(m.solicitudId)?' por '+esc(porId(m.solicitudId).cliente):''}`));
  const pd=llegaron().map(p=>F('pedido',p.id,`Revisá el formulario de ${esc(primera(p.datos))}`,esc(p.datos.idea))),lb=libres().map(x=>F('libre',x.s.id,'Ofrecé el turno que se liberó',`${may(corta(x.t.fecha))}, ${x.t.hora}`)),sp=S.ped.filter(p=>!p.datos).map(p=>F('link',p.id,`¿${esc(primera(p))} completó el formulario?`,'Aparece solo cuando lo mande'));
  const tr=t.map(x=>({h:x.b[0]!=='¿',f:F('ver',x.s.id,esc(x.b),esc(x.x))}));
  const a=as?G('Para hacer',[...pg,...lb,...pd,...tr.filter(x=>x.h).map(x=>x.f)])+G('Cuando te contesten',[...tr.filter(x=>!x.h).map(x=>x.f),...sp])
    :G('Para revisar',[...pg,...paraVer().map(s=>F('ver',s.id,esc(s.cliente),'<span class="ojo">Avisó algo de salud</span>')),...porFirmar().map(s=>F('ver',s.id,esc(s.cliente),'Falta firmar el consentimiento')),...pe.map(s=>F('ver',s.id,esc(s.cliente),(s.urgente?'<span class="ojo">Urgente.</span> ':'')+esc(s.idea),(s.refs||[]).some(src)?mini(s):''))]);
  const ag=[];for(let i=0;i<45&&ag.length<4;i++)for(const v of eventos(mas(hoy(),i)))if(firme(v.s)&&v.e!=='realizado'&&tsTurno(v.t)+durDe(v.s)*36e5>Date.now())ag.push(v);
  const dn=f=>f===hoy()?'Hoy':f===mas(hoy(),1)?'Mañana':may(corta(f)),h=ag[0];
  const b=h?`<button class="hero ${h.e}" data-a="ver" data-id="${esc(h.s.id)}"><span>Próximo turno</span><b class="num">${dn(h.t.fecha)}, ${h.t.hora}</b><strong>${esc(h.s.cliente)}</strong><span>${esc(h.s.zona)}. ${h.e==='aprobado'?(h.s.retoque?'Retoque, falta que confirme':'Falta la seña'):h.s.retoque?'Retoque confirmado':'Confirmado'}</span></button><div class="otros">${ag.slice(1,4).map(v=>`<button class="tur ${v.e}" style="grid-template-columns:minmax(0,1fr)" data-a="ver" data-id="${esc(v.s.id)}"><b class="num">${dn(v.t.fecha)}, ${v.t.hora}</b><span style="grid-column:1">${esc(v.s.cliente)}</span></button>`).join('')}</div>`:'';
  pinta('#hoy',`<div class="hoy"><div class="pa">${a||'<div class="pan vacio"><b>Estás al día</b>No hay nada pendiente.</div>'}</div><div class="pb">${b||'<div class="pan mut">No hay turnos próximos.</div>'}</div></div>${S.sol.some(s=>s.ejemplo)?`<p class="pieh">Los clientes de ejemplo son para probar. ${S.real==='tatuadora'&&S.rol===S.real?'<button class="lnk" data-a="borrarEj">Borrarlos y empezar</button>':''}</p>`:''}`)}
const turno=v=>v.p?(x=>S.rol==='tatuadora'?`<button class="tur personal" data-a="evento" data-id="${esc(v.p.id)}">${x}</button>`:`<div class="tur personal">${x}</div>`)(`<b class="num">${v.t.hora}</b><b>${esc(v.n)}</b><span>Hasta las ${v.p.hasta}${S.rol==='tatuadora'&&!v.p.titulo?`. ${esc(nA())} no ve qué es`:''}</span>`):`<button class="tur ${v.e}" data-a="ver" data-id="${esc(v.s.id)}"><b class="num">${v.t.hora}</b><b>${esc(v.s.cliente)}</b><span>${v.s.retoque?'Retoque. ':''}${EST[v.e]}</span></button>`;
function vPlata(){const mm=S.mesP,d=fe(mm+'-01'),en=t=>t&&ymd(new Date(t)).slice(0,7)===mm,sum=(l,f)=>l.reduce((q,s)=>q+f(s),0),F=(t,n,x='')=>`<div><dt>${t}${x?`<small class="mut" style="display:block">${x}</small>`:''}</dt><dd>${n}</dd></div>`;
  const tu=S.sol.filter(s=>firme(s)?.turno.fecha.startsWith(mm)&&!s.cancelado),ab=tu.filter(s=>['aprobado','confirmado'].includes(estado(s))),se=sum(S.sol.filter(s=>en(s.senaPaga?.ts)),s=>+s.senaPaga.monto||0),re=sum(S.sol.filter(s=>en(s.hecho?.ts)),s=>+s.hecho.cobrado||0),
  sp=tu.filter(s=>estado(s)==='aprobado'&&!s.retoque),co=S.sol.filter(s=>!s.retoque&&en(s.creado)),va=co.filter(s=>!s.cancelado&&(s.senaPaga||s.hecho)),n=(l,a,b)=>l.length===1?'1 '+a:`${l.length} ${b}`;
  pinta('#plata',`<div class="cab"><h3 style="margin-right:auto">${may(d.toLocaleDateString('es-AR',{month:'long',year:'numeric'}))}</h3><button class="mv" data-a="mesP" data-v="-1" aria-label="Mes anterior">‹</button><button class="mv" data-a="mesP" data-v="1" aria-label="Mes siguiente" ${mm>=hoy().slice(0,7)?'disabled':''}>›</button></div>
  <p class="mut">Cobraste</p><p class="precio num" style="font-size:36px">${plata(se+re)}</p><p class="mut num">${plata(se)} en señas y ${plata(re)} al terminar</p>
  <dl class="plata num" style="margin-top:20px">${F('Falta cobrar de los turnos del mes',plata(sum(ab,saldoDe)))}${F('Señas sin pagar',sp.length,sp.length?plata(sum(sp,senaDe)):'')}</dl>
  <h3 class="gr">Turnos</h3><dl class="plata num">${F('Hechos',tu.filter(s=>s.hecho).length)}${F('Por hacer',ab.length)}${F('Retoques',tu.filter(s=>s.retoque).length,'Ya están contados arriba')}${F('Cancelados',S.sol.filter(s=>en(s.cancelado?.ts)).length)}</dl>
  <h3 class="gr">Consultas nuevas</h3><p>${co.length?`${n(co,'consulta','consultas')}. ${va.length?`${n(va,'terminó en turno','terminaron en turno')} con seña.`:'Ninguna pagó la seña todavía.'}`:'No entró ninguna.'}</p>`)}

/* ---------- Usuarios ---------- */
const ficha=(p,rol,x='')=>`${p?.avatarUrl?`<img alt="" src="${esc(p.avatarUrl)}">`:''}<div><b>${esc(p?.name||rol)}</b><span class="mut">${rol}${x}</span></div>`;
function vUsu(){
  if(!S.real){pinta('#usu',`<div class="pan"><h3>Usuarios</h3><p>En la demo no hay cuentas. Cuando conectes la base de datos, acá habilitás a tu asistente.</p></div>`);$('#invita').hidden=true;return}
  const due=S.yo.duena,l=S.usu,ot=u=>due&&u.id!==S.yo.id&&!u.duena;$('#invita').hidden=!due;
  pinta('#usu',`<div class="pan"><h3>Cuentas</h3>${l.map(u=>`<div class="it"><div><b>${esc(u.nombre)}</b><p class="mut">${rolT(u.rol)}${u.id===S.yo.id?', vos':''}${u.activo?'':`. <span class="ojo">${u.verificado?'Sin acceso':'Falta verificar el mail'}</span>`}</p>${due?`<p class="mut chico">${esc(u.mail)}</p>`:''}</div>${ot(u)&&(u.activo||u.verificado)?(u.activo?`<button class="lnk no" data-a="acceso" data-id="${esc(u.id)}">Quitar acceso</button>`:`<button class="btn p" data-a="acceso" data-id="${esc(u.id)}" data-v="1">Dar acceso</button>`):''}</div>`).join('')}</div>`)}

/* ---------- Clientes: en PC cuatro columnas, en celular un grupo por vez ---------- */
function vSol(){
  const q=S.q.toLowerCase(),l=S.sol.filter(s=>!q||[s.cliente,s.contacto,s.zona,s.idea].join(' ').toLowerCase().includes(q)||(dig(q).length>3&&dig(s.contacto).includes(dig(q)))).sort((a,b)=>b.act-a.act);
  const G={pendiente:'Por aprobar',aprobado:'Sin confirmar',confirmado:'Confirmados'},de=k=>l.filter(s=>estado(s)===k||(k==='pendiente'&&estado(s)==='cambios')),fin=l.filter(s=>['realizado','rechazado','cancelado'].includes(estado(s)));
  if(!G[S.grupo])S.grupo=Object.keys(G).find(k=>de(k).length)||'pendiente';
  const fila=(s,x)=>{const t=turnosDe(s);return`<button class="fi" data-a="ver" data-id="${esc(s.id)}"><span><b>${esc(s.cliente)}</b><small class="num">${s.retoque&&!x?'Retoque. ':''}${x||(estado(s)==='cambios'?'<span class="ojo">Falta corregir</span>':t[0]?`${may(corta(t[0].fecha))}, ${t[0].hora}`:'Sin horario')}</small></span></button>`};
  pinta('#lista',l.length||!q?`${q?'':`<div class="seg">${Object.entries(G).map(([k,t])=>`<button data-a="grupo" data-v="${k}" aria-pressed="${S.grupo===k}">${t}</button>`).join('')}</div>`}<div class="tab3 ${q?'todos':''}">${Object.entries(G).map(([k,t])=>`<section class="${S.grupo===k?'on':''}"><h3 class="${k}">${t}</h3>${de(k).map(s=>fila(s)).join('')||'<p class="mut nada">Nadie por ahora.</p>'}</section>`).join('')}</div>${!q&&S.esp.length?`<details id="l-esp" class="pan"><summary>Lista de espera (${S.esp.length})</summary><div>${[...S.esp].sort((a,b)=>a.ts-b.ts).map(w=>`<button class="fi" data-a="esperaVer" data-id="${esc(w.id)}"><span><b>${esc(w.cliente)}</b><small>${esc(diasW(w))}</small></span></button>`).join('')}</div></details>`:''}${fin.length?`<details id="l-fin" class="pan" ${q?'open':''}><summary>Terminados y cancelados (${fin.length})</summary><div>${fin.map(s=>fila(s,EST[estado(s)])).join('')}</div></details>`:''}`:'<div class="pan vacio"><b>No encontré a nadie con ese dato</b></div>')}

/* ---------- Calendario ---------- */
const bEv=(v,x='')=>v.p?(S.rol==='tatuadora'?`<button class="ev personal" ${x} data-a="evento" data-id="${esc(v.p.id)}" aria-label="${esc(v.n)}, ${v.t.hora}">${v.t.hora} ${esc(v.n)}</button>`:`<span class="ev personal" ${x}>${v.t.hora} ${esc(v.n)}</span>`):`<button class="ev ${v.e}" ${x} data-a="ver" data-id="${esc(v.s.id)}" aria-label="${esc(v.s.cliente)}, ${v.t.hora}, ${EST[v.e]}">${v.t.hora} ${esc(primera(v.s))}</button>`;
function vCal(){
  $('#cal-v').textContent=S.vcal==='mes'?'Ver por semana':'Ver por mes';$('#cal-h').hidden=S.vcal==='mes'?S.ancla.slice(0,7)===hoy().slice(0,7):S.ancla===hoy();
  const an=fe(S.ancla),lun=d=>mas(d,-((fe(d).getDay()+6)%7)),cl=k=>`${k===hoy()?'esHoy ':''}${S.bloq[k]?'bl ':S.aj.dias.includes(fe(k).getDay())?'':'ce '}`;
  if(S.vcal==='mes'){
    $('#cal-t').textContent=may(an.toLocaleDateString('es-AR',{month:'long',year:'numeric'}));const ini=lun(S.ancla.slice(0,8)+'01');let h=['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(d=>`<div class="dow">${d}</div>`).join('');
    for(let i=0;i<42;i++){const k=mas(ini,i);if(i>=35&&i%7===0&&k.slice(0,7)!==S.ancla.slice(0,7))break;const ev=agenda(k);
      h+=`<div class="dia ${cl(k)}${k.slice(0,7)!==S.ancla.slice(0,7)?'fuera ':''}${k===S.dia?'sel':''}" data-a="dia" data-v="${k}"><button class="nd" aria-label="${larga(k)}, ${ev.length} en agenda">${+k.slice(8)}</button>${S.bloq[k]?`<span class="mot">${esc(S.bloq[k].motivo)}</span>`:''}${ev.slice(0,2).map(v=>bEv(v)).join('')}${ev.length>2?`<span class="chico mut mas3">y ${ev.length-2} más</span>`:''}</div>`}
    pinta('#cal',`<div class="mes">${h}</div>`)
  }else{
    const ini=lun(S.ancla),ds=[...Array(7)].map((_,i)=>mas(ini,i)),ev=ds.map(agenda),T=ev.flat();let a=Math.floor(Math.min(min(S.aj.desde),...T.map(v=>v.a))/60),z=Math.ceil(Math.max(min(S.aj.hasta),...T.map(v=>v.z))/60);const n=z-a;
    $('#cal-t').textContent=`${corta(ds[0]).split(', ').pop()} al ${corta(ds[6]).split(', ').pop()}`;
    pinta('#cal',`<div class="scroll"><div class="sem" style="--n:${n}"><span></span>${ds.map(k=>`<button class="hd ${k===hoy()?'esHoy':''}" data-a="dia" data-v="${k}">${DIAS[fe(k).getDay()]} ${+k.slice(8)}</button>`).join('')}<div class="horas num">${[...Array(n-1)].map((_,i)=>`<span style="top:${(i+1)/n*100}%">${a+i+1}:00</span>`).join('')}</div>${ds.map((k,i)=>{const fin=[];return`<div class="col ${cl(k)}">${S.bloq[k]?`<span class="mot">${esc(S.bloq[k].motivo)}</span>`:''}${ev[i].map(v=>{let c=fin.findIndex(x=>x<=v.a);if(c<0)c=fin.length;fin[c]=v.z;const N=ev[i].filter(w=>w.a<v.z&&v.a<w.z).length,W=Math.max(N,c+1);return bEv(v,`style="top:${(v.a/60-a)/n*100}%;height:${(v.z-v.a)/60/n*100}%;left:calc(${c*100/W}% + 2px);width:calc(${100/W}% - 4px)"`)}).join('')}</div>`}).join('')}</div></div>`);
    const x=$('#cal .scroll'),y=$('#cal .hd.esHoy');if(x&&y&&!x._y){x.scrollLeft=y.offsetLeft-x.offsetLeft-60;x._y=1}}
  const k=S.dia,ev=agenda(k),b=S.bloq[k];
  pinta('#dia',`<h3>${may(larga(k))}</h3>${b?`<div class="it"><div>Bloqueado: ${esc(b.motivo)}</div>${S.rol==='tatuadora'?`<button class="lnk" data-a="desbloquear" data-v="${k}">Desbloquear</button>`:''}</div>`:''}${ev.map(turno).join('')||(b?'':'<p class="mut" style="padding:8px 0">No hay turnos.</p>')}
  ${b||k<hoy()?'':S.rol==='asistente'?'<p style="margin-top:16px"><button class="btn" data-a="nuevaDia">Cargar consulta este día</button></p>':`<p style="margin-top:16px"><button class="btn" data-a="evento">Agregar un evento</button></p><details id="bl-d"><summary>Bloquear este día</summary><div class="fila" style="align-items:end"><label class="c crece">Motivo<input id="b-mot" placeholder="Viaje, convención, personal"></label><label class="c">Hasta<input id="b-fin" type="date" min="${k}" value="${k}"></label><button class="btn p" data-a="bloquear">Bloquear</button></div></details>`}`)}

/* ---------- Guía ---------- */
function vGuia(){
  const a=S.aj,sec=(id,t,x)=>`<details id="gs-${id}" name="gs" ${id===1?'open':''}><summary>${t}</summary><div>${x}</div></details>`;
  if(S.rol==='asistente'){const f=(t,v)=>`<div><dt>${t}</dt><dd>${esc(v||'Todavía no está cargado')}</dd></div>`,d=x=>`<dl>${x}</dl>`,M=(k,t)=>`<div class="pila" style="margin-bottom:26px"><b>${t}</b><p style="white-space:pre-wrap;max-height:190px;overflow:auto">${esc(rellena(k))}</p>${adjunto(k)}<div><button class="btn p" data-a="copiarTxt" data-v="${k}">Copiar</button></div></div>`;
    pinta('#guia',`<div class="guia">${sec(1,'Mensajes para mandar',M('precio','Precio y promos')+M('salud','Preguntas de salud'))}${sec(2,'Precios y promos',d(f('Mínimo por sesión',plata(a.minimo))+f('Promos mini tattoo',[2,3,4].filter(n=>+a['promo'+n]).map(n=>`${n}: ${plata(a['promo'+n])}`).join('\n'))+f('Qué incluye la promo',a.promoTxt)+f('Seña',plata(a.senaFija))+f('Datos para la seña',a.datosSena)))}${sec(3,'Días, horarios y dirección',d(f('Días',a.dias.map(x=>DIAS[x]).join(', '))+f('Horario',`${a.desde} a ${a.hasta}`)+f('Dirección',a.direccion)+f('Celu',a.celu)))}${sec(4,'Preguntas frecuentes',d(f('Respuestas',a.faq)+(a.si?f('Hacemos',a.si):'')+(a.no?f('No hacemos',a.no):'')))}</div>`);return}
  const I=(k,t,x='type="number" min="0"')=>`<label class="c">${t}<input id="g-${k}" ${x} value="${esc(a[k])}"></label>`,X=(k,t,n=4)=>`<label class="c an">${t}<textarea id="g-${k}" rows="${n}">${esc(a[k])}</textarea></label>`,C=x=>`<div class="campos">${x}</div>`;
  pinta('#guia',`<form id="fguia" class="guia">${sec(1,'Precios, promos y seña',C(I('minimo','Mínimo por sesión ($)')+I('senaFija','Seña ($)')+I('horasSena','Horas para pagar la seña')+I('semRetoque','Semanas para ofrecer retoque')+I('promo2','Promo 2 minis ($)')+I('promo3','Promo 3 minis ($)')+I('promo4','Promo 4 minis ($)')+I('valorHora','Por hora ($), si lo usás')+X('promoTxt','Qué incluye la promo')+X('datosSena','Datos para la seña',2)))}${sec(2,'Días y horarios',`<div class="fila" style="margin-bottom:14px">${[1,2,3,4,5,6,0].map(d=>`<label class="k"><input type="checkbox" id="g-d${d}" ${a.dias.includes(d)?'checked':''}>${DIAS[d]}</label>`).join('')}</div>`+C(I('desde','Desde','type="time"')+I('hasta','Hasta','type="time"')+I('pausa','Pausa entre turnos (min)')))}${sec(3,'Mensajes de WhatsApp',`<p class="mut" style="margin-bottom:14px">Lo que está entre llaves se completa solo con los datos de cada cliente: {cliente} {fecha} {dia} {hora} {precio} {sena} {resto} {medios} {pago} {direccion} {celu} {costo} {link}</p>`+C(X('m_precio','Precio y promos')+X('m_salud','Preguntas de salud',8)+X('m_aprobado','Confirmación del turno y seña',12)+X('m_confirmado','Seña recibida',5)+X('m_recordatorio','Recordatorio',7)+X('m_cuidados','Cuidados después del tatuaje',6)+X('m_control','Pedir la foto curada',4)+X('m_retoque','Aviso del retoque',6)+X('m_espera','Se liberó un turno',3)+X('m_link','Formulario para el cliente',3)))}${sec(6,'Consentimiento para firmar',`<p class="mut" style="margin-bottom:14px">Es un modelo. Hacelo revisar por un abogado, sobre todo si tatuás menores. Los que ya se firmaron no cambian.</p>`+C(X('m_consent','Texto que lee y firma el cliente',14)))}${sec(4,'Preguntas frecuentes',C(X('faq','Respuestas',8)+X('si','Estilos que hacés',2)+X('no','Lo que no hacés',2)))}${sec(5,'Estudio',C(I('nomT','Tatuadora','maxlength="30"')+I('nomA','Asistente','maxlength="30"')+X('direccion','Dirección',3)+I('celu','Celu','inputmode="tel"')))}<div style="padding-top:22px"><button class="btn p">Guardar</button></div></form>`)}

/* ---------- Chat: solo mensajes de personas; lo automático queda en el historial de cada cliente ---------- */
function vChat(){
  const otra=S.rol==='asistente'?'tatuadora':'asistente',l=S.msg.filter(m=>!m.auto).sort((a,b)=>a.ts-b.ts),box=$('#msgs'),abajo=box.scrollHeight-box.scrollTop-box.clientHeight<80,vis=S.lect[otra]?.ts||0;
  const suyo=l.findLast(m=>!mio(m)&&S.per[m.por]?.name);$('#chat-t').textContent='Chat con '+(suyo?nombre(suyo):otra==='tatuadora'?nT():nA());let dia='';
  pinta('#msgs',l.map(m=>{const s=porId(m.solicitudId),mia=mio(m),d=new Date(m.ts),k=ymd(d),re=m.re&&S.msg.find(x=>x.id===m.re),falta=m.pide&&!m.resuelta,sep=k===dia?'':`<div class="fd">${k===hoy()?'Hoy':k===mas(hoy(),-1)?'Ayer':may(larga(k))}</div>`;dia=k;
    return`${sep}<div class="m ${mia?'mio':''}">${s?`<button class="cl" data-a="ver" data-id="${esc(s.id)}">${esc(s.cliente)}</button>`:''}${re?`<p class="ci una">${esc(re.texto)}</p>`:''}<p>${esc(m.texto)}</p><span class="h num">${hm(d.getHours()*60+d.getMinutes())}${mia?(falta?', sin responder':m.ts<=vis?', visto':''):''}</span>${falta&&!mia?`<button class="btn" data-a="responder" data-id="${esc(m.id)}">Responder</button>`:''}</div>`}).join('')||`<p class="mut">Todavía no se escribieron.</p>`);
  if(abajo||!vChat.ya){box.scrollTop=1e9;if(l.length&&box.clientHeight)vChat.ya=1}
  const re=S.msg.find(m=>m.id===S.resp),so=porId(S.sobre),x=re?`Respondés: “${re.texto}”`:so?`Sobre ${so.cliente}`:'';$('#resp').hidden=!x;$('#resp').innerHTML=x?`<span class="una">${esc(x)}</span><button type="button" class="lnk" data-a="noResp">Quitar</button>`:'';
  leido()}
const sinLeer=()=>S.msg.filter(m=>m.de!==S.rol&&!m.auto&&m.ts>(S.lect[S.rol]?.ts||0)).length;
function leido(){if(S.mod||document.hidden||S.tab!=='chat'||!B||S.modo==='carga'||(S.real&&S.real!==S.rol)||!sinLeer())return;clearTimeout(leido.t);leido.t=setTimeout(()=>{if(sinLeer()){const ts=Date.now();S.lect[S.rol]={ts};B.set('lecturas',S.rol,{ts}).catch(()=>{});globos()}},1200)}
document.addEventListener('visibilitychange',leido);

/* ---------- Detalle: una frase que dice qué pasa y un solo paso siguiente ---------- */
function frase(s,e){const t=firme(s)?.turno,as=S.rol==='asistente',T=t?`${larga(t.fecha)}, ${rango(t.hora,durDe(s))}`:'';
  return{pendiente:as?`${nT()} todavía no la revisó.`:`${nA()} espera que la revises.`,cambios:as?`${nT()} pidió un cambio.`:`Pediste un cambio. Falta que ${nA()} lo corrija.`,aprobado:`${s.retoque?`Retoque. Falta que ${primera(s)} confirme`:'Falta la seña'}. ${may(T)}.`,confirmado:`${s.retoque?'Retoque. ':''}${may(T)}.`,realizado:`Se hizo el ${T}.`,rechazado:'No se toma este trabajo.',cancelado:`${s.cancelado?.motivo||'Cancelado'}.`}[e]}
function vHoja(){
  const s=porId(S.sel);if(!$('#hoja').open)return;if(!s){$('#hoja').close();return}
  const e=estado(s),d=decide(s),f=firme(s),id=esc(s.id),as=S.rol==='asistente',D=(t,v)=>`<div><dt>${t}</dt><dd>${v}</dd></div>`,b=(a,x,c='btn')=>`<button class="${c}" data-a="${a}" data-id="${id}">${x}</button>`,ant=S.sol.filter(x=>x.id!==s.id&&dig(x.contacto).length>7&&dig(x.contacto)===dig(s.contacto));
  const sl=saludDe(s),av=[sl.falta,sl.av.length&&'Salud: '+sl.av.join('. ')+'.'].filter(Boolean);
  let paso='',mas_='';
  if(!as){
    if(e==='pendiente'){
      if(S.md)paso=`<h3>${S.md==='cambios'?'¿Qué hay que cambiar?':'¿Por qué no la tomás?'}</h3><textarea id="d-n" aria-label="Mensaje para tu asistente" placeholder="${S.md==='cambios'?'Ej: necesito 3 horas, subí el presupuesto':`Opcional. Lo lee ${nA()}, no el cliente`}"></textarea><div class="acc">${b(S.md==='cambios'?'cambios':'rechazar',S.md==='cambios'?'Mandar a '+nA():'Rechazar consulta','btn p')}${b('volver','Volver','lnk')}</div>`;
      else{const ops=s.turnos||[];paso=`<h3>¿Qué horario te sirve?</h3><div role="radiogroup" aria-label="Horario">${ops.map((t,i)=>{const p=problemas(t,+s.duracion,s.id);return`<label class="op"><input type="radio" name="d-t" id="d-t${i}" value="${i}" ${i?'':'checked'}><span class="num"><b>${may(larga(t.fecha))}, ${rango(t.hora,+s.duracion)}</b>${p.length?`<small>${esc(may(p.join('; ')))}</small>`:''}</span></label>`}).join('')}<label class="op"><input type="radio" name="d-t" id="d-tx" value="x" ${ops.length?'':'checked'}><span class="crece"><b>Otro horario</b><span class="fila otro" style="margin-top:6px"><input class="crece" type="date" id="d-f" aria-label="Fecha"><input class="crece" type="time" step="900" id="d-h" aria-label="Hora"></span></span></label></div>
      <details id="aj-d"><summary>Cambiar precio o duración</summary><div class="campos"><label class="c">Precio ($)<input id="d-p" type="number" min="0" value="${esc(s.presupuesto)}"></label><label class="c">Seña ($)<input id="d-s" type="number" min="0" value="${esc(s.sena)}"></label><label class="c">Duración (h)<input id="d-d" type="number" min=".5" step=".5" value="${esc(s.duracion)}"></label><label class="c an">Nota para ${nA()}<input id="d-n" placeholder="Opcional"></label></div></details>
      <div class="acc">${b('aprobar','Aprobar','btn p')}${b('pideCambio','Pedir un cambio')}${b('pideNo','Rechazar','lnk no')}</div>`}
    }else if(verSalud(s))paso=`<h3>Contestó las preguntas de salud</h3><ul class="hist">${sl.av.map(x=>`<li><b>${esc(x)}</b></li>`).join('')}</ul><div class="acc">${b('vioSalud','Ya lo vi, sigue el turno','btn p')}${b('reabrir','Cambiar mi decisión')}</div>`;
    else if(e==='confirmado'&&!s.consent)paso=`<h3>Consentimiento</h3><p>El día del turno, dale el celular a ${esc(primera(s))} para que lo lea y lo firme.</p><div class="acc">${b('firmar','Firmar ahora','btn p')}${s.retoque?'':b('reabrir','Cambiar mi decisión','lnk')}</div>`;
    else if(s.retoque&&e!=='realizado'&&e!=='cancelado')paso=`<p>Lo agendó ${esc(nA())}. Si el horario no te sirve, escribile.</p>`;
    else if(e!=='realizado'&&e!=='cancelado')paso=`<div>${b('reabrir','Cambiar mi decisión')}</div>`;
  }else{
    const{P}=plantillas(s),tel=dig(s.contacto),x=siguiente(s),k=P[S.wk]?S.wk:x.msg;
    const campoSena=`<h3>¿Pagó la seña?</h3><div class="campos"><label class="c">Cuánto pagó ($)<input id="s-m" type="number" min="0" value="${senaDe(s)}"></label><label class="c">Cómo<select id="s-k"><option>Transferencia</option><option>Efectivo</option><option>Otro</option></select></label></div><div>${b('sena','Sí, confirmar turno','btn p')}</div>`;
    const formSalud=()=>{const f=s.ficha||{r:{}};return`<h3>¿Qué contestó?</h3><label class="c" style="max-width:140px">Edad<input id="h-edad" type="number" min="1" max="110" value="${esc(f.edad||'')}"></label><div><button class="btn" data-a="todoNo">Contestó que no a todo</button></div><div>${Object.entries(SALUD).map(([q,t])=>{const v=f.r?.[q];return`<fieldset class="sal"><legend>${t}</legend><label><input type="radio" name="h-${q}" id="h-${q}0" value="0" ${v===''?'checked':''}>No</label><label><input type="radio" name="h-${q}" id="h-${q}1" value="1" ${v?'checked':''}>Sí</label><input class="cual" id="h-${q}d" aria-label="Detalle: ${t}" placeholder="¿Cuál? ¿Qué dijo?" value="${esc(v&&v!=='Sí'?v:'')}"></fieldset>`}).join('')}</div><div class="acc">${b('guardaSalud','Guardar respuestas','btn p')}</div>`};
    if(S.vs==='pago'){const q=s.hecho||s.senaPaga||{},M=q.monto??q.cobrado??0;paso=`<h3>${s.hecho?'Corregir el cobro':'Corregir la seña'}</h3><div class="campos"><label class="c">Cuánto pagó ($)<input id="s-m" type="number" min="0" value="${esc(M)}"></label><label class="c">Cómo<select id="s-k">${['Transferencia','Efectivo','Otro'].map(o=>`<option ${o===q.medio?'selected':''}>${o}</option>`).join('')}</select></label></div><div class="acc">${b('guardaPago','Guardar','btn p')}${b('sacaPago',s.hecho?'Todavía no se hizo':'No pagó la seña','lnk no')}${b('volver','Volver','lnk')}</div>`}
    else if(S.vs||(!k&&x.a==='salud'))paso=formSalud();
    else if(k)paso=`<h3>${S.wk?P[k][0]:x.t}</h3><textarea id="w-t" rows="8" aria-label="Mensaje">${esc(P[k][1])}</textarea>${adjunto(k)}<div class="acc">${tel.length>7?`<a class="btn p" id="w-a" target="_blank" rel="noopener noreferrer" href="https://wa.me/${tel}">Abrir WhatsApp</a>`:''}<button class="btn" data-a="copiar">Copiar</button><button class="btn" data-a="avisado" data-id="${id}" data-v="${k}">Ya lo mandé</button></div>`;
    else if(x.a==='corregir')paso=`<h3>Lo que pidió</h3><p style="white-space:pre-wrap">${esc(d.nota)}</p><div>${b('editar','Corregir y reenviar','btn p')}</div>`;
    else if(x.a==='sena')paso=(x.v?'<p class="ojo">Ya venció el plazo para pagarla.</p>':'')+campoSena;
    else if(x.a==='retoqueOk')paso=`<h3>¿${esc(primera(s))} confirmó que viene?</h3><div class="acc">${b('retoqueOk','Sí, confirmar retoque','btn p')}${b('retoqueMover','Cambiar el horario')}</div>`;
    else if(x.a==='retoque')paso=`<h3>¿Necesita retoque?</h3><p>Mirá la foto que mandó. Si dudás, preguntale a ${esc(nT())}.</p><div class="acc">${b('retoque','Agendar retoque','btn p')}${b('sinRetoque','No hace falta')}</div>`;
    else if(x.a==='firmar')paso=`<h3>Falta el consentimiento</h3><p>Dale el celular a ${esc(primera(s))} para que lo lea y lo firme.</p><div class="acc">${b('firmar','Firmar ahora','btn p')}</div>`;
    else if(x.a==='cerrar')paso=`<h3>¿Se hizo el ${s.retoque?'retoque':'tatuaje'}?</h3><div class="campos"><label class="c">Cuánto pagó hoy ($)<input id="s-m" type="number" min="0" value="${saldoDe(s)}"></label><label class="c">Cómo<select id="s-k"><option>Efectivo</option><option>Transferencia</option><option>Otro</option></select></label></div><div>${b('hecho','Sí, quedó hecho','btn p')}</div>`;
    else if(x.t)paso=`<p>${x.t}</p>`;
    const m=[];if(!['realizado','cancelado','rechazado'].includes(e)&&x.a!=='salud')m.push(b('verFicha',s.ficha?'Corregir salud':'Cargar salud'));if(e==='realizado')m.push(b('corrigePago','Corregir el cobro'));if(e==='confirmado')m.push(s.retoque?b('retoqueNo','Todavía no confirmó'):b('corrigePago','Corregir la seña'));if(['pendiente','aprobado','confirmado'].includes(e))m.push(s.retoque?b('retoqueMover','Cambiar el horario'):b('editar',e==='pendiente'?'Editar la consulta':'Cambiar datos u horario'));if(e==='confirmado'&&!s.consent&&x.a!=='firmar')m.push(b('firmar','Firmar consentimiento'));if(!s.retoque&&e==='realizado'&&x.a!=='retoque')m.push(b('retoque','Agendar retoque'));if(!s.retoque&&['confirmado','realizado'].includes(e))m.push(b('otra','Cargar otra sesión'));if(e==='confirmado'&&x.a!=='cerrar')m.push(b('cerrarYa','Marcar como hecho'));if(e==='cancelado')m.push(b('reactivar','Reactivar'));if(['cancelado','rechazado'].includes(e))m.push(b('eliminar','Eliminar','lnk no'));
    const otros=Object.entries(P).filter(([q])=>q!==k);
    mas_=`<details id="mas-d"><summary>Más opciones</summary><div class="pila">${e==='aprobado'&&x.a!=='sena'&&!s.retoque?`<div class="pila">${campoSena}</div>`:''}<div class="fila">${m.join('')}</div>${['aprobado','confirmado'].includes(e)&&!s.retoque?`<p class="mut chico">Si cambiás datos u horario, ${esc(nT())} tiene que aprobarlo otra vez. La seña se mantiene.</p>`:''}
    ${e!=='cancelado'&&otros.length?`<label class="c">Mandar otro mensaje<select id="w-k"><option value="">Elegí cuál</option>${otros.map(([q,v])=>`<option value="${q}">${v[0]}</option>`).join('')}</select></label>`:''}
    ${['realizado','cancelado','rechazado'].includes(e)?'':`<div class="fila" style="align-items:end"><label class="c crece">Cancelar porque<select id="c-m"><option>Canceló el cliente</option><option>No pagó la seña</option><option>No vino al turno</option></select></label>${b('cancelar','Cancelar turno','lnk no')}</div>`}</div></details>`}
  const h=S.msg.filter(m=>m.solicitudId===s.id).sort((a,b)=>b.ts-a.ts),fotos=(s.refs||[]).filter(src),foto1=r=>`<button class="f" data-a="ampliar" aria-label="Ampliar foto"><img class="mini" alt="Referencia" src="${esc(src(r))}"></button>`;
  pinta('#hoja',`<div class="dh ${e}"><div><h2>${esc(s.cliente)}</h2><p><b>${EST[e]}.</b> ${esc(frase(s,e))}${s.senaPaga&&e==='pendiente'?` Ya pagó una seña de ${plata(s.senaPaga.monto)}: al aprobar queda confirmado.`:''}</p></div><button class="x" data-a="cerrar" id="h-x" aria-label="Cerrar">✕</button></div><div class="ficha">
  <div class="a pan" style="align-content:start">
  <div class="dis">${fotos.length?`<div class="fotos">${fotos.slice(0,1).map(foto1).join('')}</div>`:''}<p>${esc(s.idea)}</p></div>${fotos.length>1?`<div class="fotos">${fotos.slice(1).map(foto1).join('')}</div>`:''}
  <div class="num"><p class="precio">${s.retoque&&!precioDe(s)?'Sin cargo':plata(precioDe(s))}</p><p class="mut">${s.hecho?'Cobrado':s.retoque?'Retoque':s.senaPaga?`Faltan ${plata(saldoDe(s))}`:`Seña ${plata(senaDe(s))}`}${s.promo?`. Promo ${esc(s.promo)} minis, en efectivo`:''}</p><p style="margin-top:8px">${esc([s.zona,s.tamano,durDe(s)+' h'].filter(Boolean).join(', '))}</p></div>${av.length&&!['cancelado','rechazado','realizado'].includes(e)?`<p class="ojo">${av.join(' ')}</p>`:''}</div>
  ${paso?`<div class="b pan"><div class="paso">${paso}</div></div>`:''}<div class="fin pan">${mas_}
  <details id="dat-d"><summary>Charla y datos</summary><div class="pila"><div class="txt"><b>Lo que hablaron</b><p>${esc(s.resumen)}</p></div>${d?.nota?`<div class="txt"><b>Nota de ${esc(nT())}</b><p>${esc(d.nota)}</p></div>`:''}
  <dl class="datos num">${D('WhatsApp',esc(s.contacto||'Sin cargar'))}${D('Color',esc(s.color||'Sin definir'))}${s.ficha?.edad?D('Edad',esc(s.ficha.edad)):''}${D('Salud',s.ficha?esc(sl.av.join('. ')||'Contestó que no a todo'):esc(s.salud||'Falta preguntar'))}${+s.sesion>1?D('Sesión',esc(s.sesion)):''}${s.cober?D('Cobertura','Sí'):''}${s.consent?D('Consentimiento','Firmado'):''}</dl>${s.consent?`<div>${b('verFirma','Ver consentimiento firmado')}</div>`:''}${porId(s.de)?`<button class="lnk" data-a="ver" data-id="${esc(s.de)}">Ver el tatuaje original</button>`:''}
  ${/^https:\/\//i.test(s.link||'')?`<p><a href="${esc(s.link)}" target="_blank" rel="noopener noreferrer">Ver link de referencias</a></p>`:''}${!f&&s.turnos?.length&&(as||e!=='pendiente')?`<div class="txt"><b>Horarios propuestos</b><p class="num">${s.turnos.map(t=>`${may(larga(t.fecha))}, ${t.hora}`).join('\n')}</p></div>`:''}
  ${ant.length?`<div><b>Ya escribió antes</b><br>${ant.map(x=>`<button class="lnk" data-a="ver" data-id="${esc(x.id)}">${esc(x.idea.slice(0,50))}</button>`).join('<br>')}</div>`:''}
  <div><b>Historial</b><ul class="hist">${h.map(m=>`<li>${esc(m.texto)}<br><span>${esc(nombre(m))}, ${cuando(m.ts)}</span></li>`).join('')}<li>Consulta creada<br><span>${cuando(s.creado)}</span></li></ul></div></div></details>
  ${b('hablar',`Escribirle a ${esc(as?nT():nA())} sobre ${esc(primera(s))}`,'lnk')}</div></div>`);linkWa()}
function linkWa(){const a=$('#w-a');if(a)a.href=a.href.split('?')[0]+'?text='+encodeURIComponent($('#w-t').value)}
$('#hoja').addEventListener('input',e=>{if(e.target.id==='w-k'&&e.target.value){S.wk=e.target.value;S.vs=null;delete S.sucio['w-k'];delete S.sucio['w-t'];e.target.blur();S.cierra=['mas-d'];vHoja();$('.paso')?.scrollIntoView({block:'start'})}if(e.target.id==='d-f'||e.target.id==='d-h'){$('#d-tx').checked=true;for(const r of document.getElementsByName('d-t'))S.sucio[r.id]=r.checked}linkWa()});
for(const i of['#extra','#cli'])$(i).addEventListener('close',()=>{if(i==='#extra'){S.ex=null;for(const k in S.sucio)if(k.startsWith('x-'))delete S.sucio[k];espera.delete(i)}});
$('#hoja').addEventListener('close',()=>{S.sel=null;limpia();espera.delete('#hoja')});
const limpia=()=>{S.md=S.wk=S.vs=null;for(const k in S.sucio)if(!k.startsWith('g-')&&!k.startsWith('b-'))delete S.sucio[k]};
function abrir(id){if(!porId(id))return toast('Esa consulta ya no existe.');limpia();S.sel=id;const h=$('#hoja');h._h=null;h.innerHTML='';if(!h.open)h.showModal();document.activeElement?.blur();vHoja();h.scrollTop=0;$('#h-x')?.focus({preventScroll:true})}

/* ---------- Formulario ---------- */
const F=['cliente','contacto','resumen','idea','zona','tamano','color','sesion','link','duracion','presupuesto','sena'],V=k=>$('#f-'+k);
const leeForm=()=>({...Object.fromEntries(F.map(k=>[k,V(k).value.trim()])),cober:V('cober').checked,urgente:V('urg').checked,turnos:S.turnos,refs:S.refs,promo:S.promo||0});
const borrador=()=>{if($('#dform').open)guarda.set('stencil-borrador',JSON.stringify({edit:S.edit,ped:S.dePed,esp:S.deEsp,d:leeForm()}))};
function abrirForm(d,edit,ped,esp){
  S.edit=edit||null;S.dePed=ped||null;S.deEsp=esp||null;$('#form').reset();for(const k of F)if(d&&d[k]!=null)V(k).value=d[k];V('cober').checked=!!d?.cober;V('urg').checked=!!d?.urgente;S.turnos=[...(d?.turnos||[])];S.refs=[...(d?.refs||[])];S.autoP=!d?.presupuesto;S.promo=+d?.promo||0;S.autoS=!d?.sena;
  const s=edit&&porId(edit),n=s&&estado(s)==='cambios'?decide(s).nota:'';$('#ft').textContent=s?`Editar: ${s.cliente}`:'Cargar consulta';$('#f-ok').textContent=s?'Reenviar a '+nT():'Enviar a '+nT();$('#f-correc').hidden=!n;$('#f-desc').hidden=!S.dePed;$('#f-correc').textContent=nT()+' pidió: '+n;
  $('#f-subir').hidden=!(ASSETS||S.modo==='demo');if($('#hoja').open)$('#hoja').close();if(!$('#dform').open)$('#dform').showModal();irPaso(1);sugiere();vForm()}
function nueva(t){let b;try{b=JSON.parse(guarda.get('stencil-borrador'))}catch{}if(b&&(b.d.cliente||b.d.idea||b.d.resumen)&&(!b.edit||porId(b.edit))){abrirForm(b.d,b.edit,b.ped,b.esp);toast('Recuperé lo que habías empezado a cargar.')}else abrirForm();$('#f-otro').open=!!t;if(t)V('fecha').value=t}
function irPaso(n){S.paso=n;for(const x of document.querySelectorAll('#form [data-p]'))x.hidden=+x.dataset.p!==n;for(const b of document.querySelectorAll('.pasos button'))+b.dataset.v===n?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');$('#f-atras').hidden=n===1;$('#f-sig').hidden=n===3;$('#f-ok').hidden=n!==3;$('#dform').scrollTop=0}
/* Devuelve true si el paso está completo; si no, lo muestra y marca el campo que falta */
function pasoOk(n){for(const x of document.querySelectorAll(`#form [data-p="${n}"] :is(input,textarea)`))if(!x.checkValidity()){irPaso(n);x.closest('details')?.setAttribute('open','');x.reportValidity();return false}return true}
function sugiere(){const h=+V('duracion').value||1,a=S.aj,p=Math.max(+a.minimo,h*(+a.valorHora||0));if(S.autoP)V('presupuesto').value=p;if(S.autoS)V('sena').value=a.senaFija;
  $('#f-promos').innerHTML=[[0,'Uno solo',a.minimo],[2,'2 minis',a.promo2],[3,'3 minis',a.promo3],[4,'4 minis',a.promo4]].filter(x=>+x[2]).map(([n,t,q])=>`<button type="button" class="btn num" data-a="promo" data-v="${n}" data-q="${q}" aria-pressed="${n?S.promo===n:!S.promo&&+V('presupuesto').value===+q}">${t}, ${plata(q)}</button>`).join('');
  $('#f-sug').textContent=S.promo?'La promo es por persona y se abona en efectivo.':`Mínimo por sesión: ${plata(a.minimo)}.${+a.valorHora?` Valor por hora: ${plata(a.valorHora)}.`:''}`}
function vForm(){
  const h=+V('duracion').value||1;$('#f-turnos').innerHTML=S.turnos.map((t,i)=>{const p=problemas(t,h,S.edit);return`<div class="op"><span class="crece num"><b>${may(larga(t.fecha))}, ${rango(t.hora,h)}</b><small class="${p.length?'':'b'}">${p.length?esc(may(p.join('; '))):'Está libre'}</small></span><button type="button" class="lnk" data-a="quitaTurno" data-v="${i}">Quitar</button></div>`}).join('');
  const l=huecos(h,9,S.edit).filter(t=>!S.turnos.some(x=>x.fecha===t.fecha&&x.hora===t.hora)).slice(0,6);$('#f-huecos').innerHTML=l.map(t=>`<button type="button" class="btn num" data-a="hueco" data-f="${t.fecha}" data-h="${t.hora}">${corta(t.fecha)}, ${t.hora}</button>`).join('')||'<span class="mut">No hay huecos de esa duración en los próximos 60 días.</span>';
  $('#f-refs').innerHTML=S.refs.map((r,i)=>`<figure><img class="mini" alt="Referencia ${i+1}" src="${esc(src(r))}"><button type="button" class="lnk" data-a="quitaRef" data-v="${i}">Quitar</button></figure>`).join('')}
function agregaTurno(t){if(S.turnos.length>=3)return toast('Podés proponer hasta tres horarios.');if(S.turnos.some(x=>x.fecha===t.fecha&&x.hora===t.hora))return;S.turnos.push(t);vForm();borrador()}
$('#form').addEventListener('input',e=>{const i=e.target.id;if(i==='f-presupuesto'){S.autoP=false;S.promo=0}if(i==='f-sena')S.autoS=false;if(i==='f-duracion'||i==='f-presupuesto')sugiere();if(i==='f-duracion')vForm();borrador()});
$('#f-fotos').addEventListener('change',async e=>{const fs=[...e.target.files];e.target.value='';for(const f of fs.slice(0,6-S.refs.length)){try{toast('Subiendo foto…');const b=await achica(f,ASSETS?1600:500);S.refs.push(ASSETS?{id:(await ASSETS.upload(b)).id}:{data:await new Promise(r=>{const x=new FileReader;x.onload=()=>r(x.result);x.readAsDataURL(b)})});toast('Foto agregada')}catch(x){toast(x?.code==='unsupported_type'?x.message:'No se pudo subir esa foto. Probá con JPG o PNG.')}}vForm();borrador()});
async function achica(f,M){const i=await createImageBitmap(f),k=Math.min(1,M/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*k;c.height=i.height*k;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);return new Promise(r=>c.toBlob(r,'image/jpeg',.82))}
$('#form').addEventListener('submit',async e=>{e.preventDefault();if(!B)return;if(S.paso<3){if(pasoOk(S.paso))irPaso(S.paso+1);return}if(!pasoOk(1)||!pasoOk(2)||!pasoOk(3))return;if(!S.turnos.length)return toast('Agregá al menos un horario de turno.');
  const d=leeForm(),now=Date.now();for(const k of['duracion','presupuesto','sena','sesion'])d[k]=+d[k]||0;d.turnos=S.turnos.map(t=>({...t}));d.refs=S.refs.map(r=>({...r}));d.act=now;const b=$('#f-ok');b.disabled=true;let id=S.edit,ok;
  if(id){const o=porId(id);ok=o?await graba(B.upd('solicitudes',id,{...d,rev:(o.rev||1)+1,avisos:o.avisos?.salud?{salud:o.avisos.salud}:{}}),'Enviada a '+nT()):(toast('Esa consulta ya no existe.'),false);if(ok)nota('Reenvié la consulta corregida.',id,S.rol,`${primera(d)} espera tu aprobación`)}
  else{id=nid();const pe=S.ped.find(x=>x.id===S.dePed),fi=pe?.datos?.ficha;ok=await graba(B.set('solicitudes',id,{...d,...(fi?{ficha:fi}:{}),...firma(),rev:1,avisos:{},creado:now}),'Enviada a '+nT());if(ok){nota(pe?'Nueva consulta. El cliente completó el formulario.':'Nueva consulta.',id,S.rol,`${primera(d)} espera tu aprobación`);if(pe)B.del('pedidos',pe.id).catch(()=>{});if(S.deEsp)B.del('espera',S.deEsp).catch(()=>{})}}
  b.disabled=false;if(ok){guarda.set('stencil-borrador',null);$('#dform').close();S.edit=null}});
/* ---------- Cargar otra cosa: retoque, lista de espera y formulario para el cliente ---------- */
const diasW=w=>w.dias?.length?'Puede '+w.dias.map(d=>['domingos','lunes','martes','miércoles','jueves','viernes','sábados'][d]).join(', '):'Puede cualquier día';
const PUB=()=>MU?'':LINK;
function abreX(x){S.ex=x;const h=$('#extra');h._h=null;h.innerHTML='';for(const k in S.sucio)if(k.startsWith('x-'))delete S.sucio[k];if($('#hoja').open)$('#hoja').close();if(!h.open)h.showModal();vExtra();h.scrollTop=0}
const campo=(k,t,v='',x='')=>`<label class="c">${t}<input id="x-${k}" value="${esc(v)}" ${x}></label>`;
const manda=(txt,tel,otros='')=>`<textarea id="x-t" rows="6" aria-label="Mensaje">${esc(txt)}</textarea><div class="acc">${dig(tel).length>7?`<button class="btn p" data-a="xWa" data-v="${esc(dig(tel))}">Abrir WhatsApp</button>`:''}<button class="btn" data-a="xCopiar">Copiar</button>${otros}</div>`;
function vExtra(){
  const x=S.ex;if(!x||!$('#extra').open)return;
  const caja=(t,sub,h)=>pinta('#extra',`<div class="dh"><div><h2>${t}</h2>${sub?`<p>${sub}</p>`:''}</div><button class="x" data-a="xCerrar" aria-label="Cerrar">✕</button></div><div class="db" style="gap:18px">${h}</div>`),op=(a,t,s)=>`<button class="fi" data-a="${a}"><span><b>${t}</b><small>${s}</small></span></button>`;
  if(x.t==='evento'){const e=S.bloq[x.id],pr=e&&!e.titulo;if(x.id&&!e)return $('#extra').close();
    return caja(e?'Editar':'Agregar al calendario','Ese horario queda ocupado y no se ofrece para tatuar.',`${campo('ti','¿Qué es?',e?(e.titulo||S.priv[e.id]?.titulo||''):'','maxlength="60" placeholder="Médico, gimnasio, un turno con Ana"')}<div class="campos">${campo('ef','Día',e?.fecha||S.dia,'type="date"')}${campo('eh','Desde',e?.hora||'','type="time"')}${campo('ez','Hasta',e?.hasta||'','type="time"')}</div>
    <div><label class="k"><input type="checkbox" id="x-ev" ${e&&!pr?'checked':''}>Que ${esc(nA())} vea qué es</label><p class="mut chico" style="margin-top:6px">Si no lo marcás, ${esc(nA())} solo ve “Ocupada”.${S.usu.some(u=>u.rol==='moderador'&&u.activo)?' El moderador sí lo puede ver.':''}</p></div>
    <div class="acc"><button class="btn p" data-a="eventoOk">Guardar</button>${e?`<button class="lnk no" data-a="eventoBorra" data-id="${esc(e.id)}">Borrar</button>`:''}</div>${e?'':'<p class="mut chico">¿Todo el día o varios días? Usá Bloquear este día, abajo en el calendario.</p>'}`)}
  if(x.t==='otras')return caja('Cargar otra cosa','',`<div>${op('retoque','Agendar un retoque','No hace falta que lo apruebe '+esc(nT()))}${op('esperaNueva','Anotar en lista de espera','Para cuando se libere un turno')}${op('link','Mandarle un formulario al cliente','Completa él sus datos y vos los revisás')}</div>`);
  if(x.t==='esperaNueva')return caja('Lista de espera','Cuando se cancele un turno, te aviso a quién ofrecérselo.',`<div class="campos">${campo('n','Nombre')}${campo('w','WhatsApp','','inputmode="tel" placeholder="+54 9 11 …"')}</div>${campo('i','¿Qué quiere hacerse?')}<fieldset><legend style="font:600 16px Figtree,sans-serif">¿Qué días puede? Si no marcás ninguno, cualquiera.</legend><div class="dsem">${[1,2,3,4,5,6,0].filter(d=>S.aj.dias.includes(d)).map(d=>`<label><input type="checkbox" id="x-d${d}">${DIAS[d]}</label>`).join('')}</div></fieldset><div><button class="btn p" data-a="esperaOk">Anotar</button></div>`);
  if(x.t==='esperaVer'){const w=S.esp.find(q=>q.id===x.id);if(!w)return $('#extra').close();return caja(esc(w.cliente),'En lista de espera desde el '+corta(ymd(new Date(w.ts))),`<div><p>${esc(w.idea||'Sin detalle')}</p><p class="mut">${esc(diasW(w))}</p><p class="mut num">${esc(w.contacto)}</p></div>${S.rol==='asistente'?`<div class="acc"><button class="btn p" data-a="esperaTurno" data-id="${esc(w.id)}">Cargar su consulta</button><button class="lnk no" data-a="esperaBorra" data-id="${esc(w.id)}">Sacar de la lista</button></div>`:''}`)}
  if(x.t==='libre'){const s=porId(x.id),t=s&&firme(s)?.turno,l=t?espera_(t):[];if(!l.length)return $('#extra').close();const w=l.find(q=>q.id===x.w)||l[0];
    return caja('Se liberó un turno',`${may(larga(t.fecha))}, ${rango(t.hora,durDe(s))}`,`<div role="radiogroup" aria-label="A quién ofrecérselo"><h3>¿A quién se lo ofrecés?</h3>${l.map(q=>`<label class="op"><input type="radio" name="x-q" data-w="${esc(q.id)}" ${q===w?'checked':''}><span><b>${esc(q.cliente)}</b><span class="mut" style="display:block">${esc(q.idea||'')}</span></span></label>`).join('')}</div>${manda(rellena('espera',w,t),w.contacto,`<button class="btn" data-a="libreSi" data-id="${esc(w.id)}">Lo quiere</button>`)}<button class="lnk" data-a="libreNo" data-id="${esc(s.id)}">Dejarlo libre y no avisarme más</button>`)}
  if(x.t==='link'){const p=S.ped.find(q=>q.id===x.id);
    if(!p)return caja('Formulario para el cliente','Le mandás un link y completa la idea, las fotos y las preguntas de salud.',`<div class="campos">${campo('n','Nombre')}${campo('w','WhatsApp','','inputmode="tel" placeholder="+54 9 11 …"')}</div><div><button class="btn p" data-a="linkOk">Crear formulario</button></div>`);
    const u=PUB();return caja('Formulario de '+esc(primera(p)),u?'Vence a los 14 días. Cuando lo mande, te aparece en Hoy.':'Acá en Claude el link todavía no se le puede mandar a un cliente. Va a funcionar en tu página.',`${u?manda(rellena('link',{...p,link:`${u}?f=${p.id}`}),p.contacto):`<div><button class="btn p" data-a="linkProbar" data-id="${esc(p.id)}">Ver lo que ve el cliente</button></div>`}<button class="lnk no" data-a="linkBorra" data-id="${esc(p.id)}">Anular formulario</button>`)}
  if(x.t==='retoque'){const o=porId(x.de),e=porId(x.edit),y=e||o,du=+(S.sucio['x-du']??e?.duracion??1)||1,l=huecos(du,8,e?.id),h=S.sol.filter(s=>estado(s)==='realizado'&&!s.retoque).sort((a,b)=>b.hecho.ts-a.hecho.ts),t=x.turno,p=t?problemas(t,du,e?.id):[];
    return caja(e?'Cambiar el horario':'Agendar retoque',y?`${esc(y.cliente)}, ${esc(y.zona.toLowerCase())}`:'',`${y?'':`<label class="c">¿Para quién?<select id="x-de"><option value="">Otra persona</option>${h.map(s=>`<option value="${esc(s.id)}">${esc(s.cliente)}, ${esc(s.zona)}</option>`).join('')}</select></label><div class="campos">${campo('n','Nombre')}${campo('w','WhatsApp','','inputmode="tel" placeholder="+54 9 11 …"')}${campo('z','Zona del cuerpo')}</div>`}
    <div class="campos">${campo('du','Duración (horas)',du,'type="number" min=".5" max="8" step=".5"')}${campo('pr','Precio ($)',e?.presupuesto??0,'type="number" min="0"')}</div><p class="mut chico" style="margin-top:-8px">Dejá 0 si no se cobra.</p>
    <div class="pila"><h3>¿Cuándo?</h3>${t?`<div class="op" style="margin:0"><span class="crece num"><b>${may(larga(t.fecha))}, ${rango(t.hora,du)}</b><small class="${p.length?'':'b'}">${p.length?esc(may(p.join('; '))):'Está libre'}</small></span><button class="lnk" data-a="xOtroH">Cambiar</button></div>`:`<div class="huecos" style="margin:0">${l.map(q=>`<button class="btn num" data-a="xHora" data-f="${q.fecha}" data-h="${q.hora}">${corta(q.fecha)}, ${q.hora}</button>`).join('')}</div><details id="x-od"><summary>Poner otra fecha</summary><div class="fila"><input type="date" id="x-f" aria-label="Fecha" class="crece"><input type="time" id="x-h" step="900" aria-label="Hora" class="crece"><button class="btn" data-a="xHora">Usar</button></div></details>`}</div>
    <div class="acc"><button class="btn p" data-a="retoqueGuarda" ${t?'':'disabled'}>${e?'Guardar horario':'Agendar retoque'}</button></div>`)}
}
$('#extra').addEventListener('change',e=>{const i=e.target;if(i.dataset.w){S.ex.w=i.dataset.w;delete S.sucio['x-t'];i.blur();vExtra()}else if(i.id==='x-de'&&i.value){i.blur();S.ex.de=i.value;vExtra()}else if(i.id==='x-du'){i.blur();vExtra()}});
const EXTRA={
  mesP:b=>{const d=fe(S.mesP+'-01');S.mesP=ymd(new Date(d.getFullYear(),d.getMonth()+ +b.dataset.v,1)).slice(0,7);vPlata()},
  evento:(b,id)=>abreX({t:'evento',id}),
  async eventoOk(){const x=S.ex,ti=val('#x-ti'),f=val('#x-ef'),h=val('#x-eh'),z=val('#x-ez'),ve=$('#x-ev').checked;if(!ti||!f||!h||!z)return toast('Completá qué es, el día y el horario.');if(min(z)<=min(h))return toast('La hora de fin tiene que ser después del comienzo.');
    const id=x.id||'e-'+nid(),c=eventos(f).filter(v=>firme(v.s)&&v.e!=='realizado'&&min(h)<v.z&&v.a<min(z));
    if(!ve&&!await graba(B.set('personales',id,{titulo:ti})))return;if(!await graba(B.set('bloqueos',id,{ev:true,fecha:f,hora:h,hasta:z,...(ve?{titulo:ti}:{})})))return;if(ve&&S.priv[id])await graba(B.del('personales',id));
    $('#extra').close();S.dia=S.ancla=f;vCal();toast(c.length?`Guardado. Atención: se superpone con el turno de ${c[0].s.cliente}.`:'Guardado en tu calendario')},
  async eventoBorra(b,id){if(!seguro(b))return;if(await graba(B.del('bloqueos',id),'Borrado')){if(S.priv[id])await graba(B.del('personales',id));$('#extra').close()}},
  otras:()=>abreX({t:'otras'}),xCerrar:()=>$('#extra').close(),esperaNueva:()=>abreX({t:'esperaNueva'}),esperaVer:(b,id)=>abreX({t:'esperaVer',id}),libre:(b,id)=>abreX({t:'libre',id}),link:(b,id)=>abreX({t:'link',id}),
  xCopiar:async()=>{const t=$('#x-t');try{await navigator.clipboard.writeText(t.value);toast('Texto copiado')}catch{t.focus();t.select();toast('Seleccioné el texto: copialo con el menú o el teclado.')}},
  xWa:b=>window.open(`https://wa.me/${b.dataset.v}?text=${encodeURIComponent(val('#x-t'))}`,'_blank','noopener'),
  async esperaOk(){const n=val('#x-n'),w=val('#x-w');if(!n||dig(w).length<8)return toast('Completá el nombre y el WhatsApp.');if(await graba(B.set('espera',nid(),{cliente:n,contacto:w,idea:val('#x-i'),dias:S.aj.dias.filter(d=>$('#x-d'+d)?.checked),ts:Date.now()}),`${n} quedó en lista de espera`))$('#extra').close()},
  async esperaBorra(b,id){if(seguro(b)&&await graba(B.del('espera',id),'Listo, ya no está en la lista'))$('#extra').close()},
  esperaTurno:(b,id)=>{const w=S.esp.find(q=>q.id===id);$('#extra').close();abrirForm({cliente:w.cliente,contacto:w.contacto,idea:w.idea,resumen:`Estaba en lista de espera. ${diasW(w)}.`},null,null,id)},
  libreSi:(b,id)=>{const s=porId(S.ex.id),t=firme(s).turno,w=S.esp.find(q=>q.id===id);$('#extra').close();abrirForm({cliente:w.cliente,contacto:w.contacto,idea:w.idea,resumen:'Estaba en lista de espera y aceptó el turno que se liberó.',duracion:durDe(s),turnos:[t]},null,null,id)},
  async libreNo(b,id){if(await graba(B.upd('solicitudes',id,{esperaVista:Date.now()}),'Listo'))$('#extra').close()},
  async linkOk(){const n=val('#x-n'),w=val('#x-w');if(!n||dig(w).length<8)return toast('Completá el nombre y el WhatsApp.');const id=crypto.randomUUID().replace(/-/g,'');if(await graba(B.set('pedidos',id,{cliente:n,contacto:w,ts:Date.now()})))abreX({t:'link',id})},
  async linkBorra(b,id){if(seguro(b)&&await graba(B.del('pedidos',id),'Formulario anulado'))$('#extra').close()},
  linkProbar:(b,id)=>{const p=S.ped.find(q=>q.id===id);$('#extra').close();abrirCli({p,subir:async f=>ASSETS?{id:(await ASSETS.upload(await achica(f,1600))).id}:{data:await aData(await achica(f,500))},enviar:datos=>B.set('pedidos',id,{cliente:p.cliente,contacto:p.contacto,ts:p.ts,...(p.ejemplo?{ejemplo:true}:{}),datos,listo:Date.now()})})},
  pedido:(b,id)=>{const p=S.ped.find(q=>q.id===id),d=p.datos;abrirForm({...d,resumen:`Completó el formulario.${d.dias?` Puede: ${d.dias}.`:''}`},null,id)},
  async pedidoBorra(b){if(!seguro(b))return;const p=S.ped.find(q=>q.id===S.dePed);if(p&&!await graba(B.del('pedidos',p.id),'Formulario descartado'))return;for(const r of p?.datos?.refs||[])if(r.id)ASSETS?.delete(r.id).catch(()=>{});guarda.set('stencil-borrador',null);$('#dform').close()},
  retoque:(b,id)=>abreX({t:'retoque',de:id}),retoqueMover:(b,id)=>abreX({t:'retoque',edit:id}),sinRetoque:(b,id)=>actua(id,{sinRetoque:true},'Listo','No necesita retoque.').then(()=>$('#hoja').close()),
  retoqueOk:(b,id)=>{const s=porId(id);return actua(id,{senaPaga:{monto:0,medio:'',ts:Date.now()}},'Retoque confirmado','Retoque confirmado.',`Retoque confirmado: ${primera(s)}, ${corta(firme(s).turno.fecha)}`)},
  corrigePago:()=>{S.vs='pago';S.wk=null;S.cierra=['mas-d'];vHoja();$('.paso')?.scrollIntoView({block:'start'})},
  guardaPago:(b,id)=>{const s=porId(id),m=+val('#s-m')||0,k=val('#s-k');return s.hecho?actua(id,{hecho:{...s.hecho,cobrado:m,medio:k}},'Cobro corregido',`Corregí el cobro: ${plata(m)}, ${k.toLowerCase()}.`):actua(id,{senaPaga:{...s.senaPaga,monto:m,medio:k}},'Seña corregida',`Corregí la seña: ${plata(m)}, ${k.toLowerCase()}.`)},
  sacaPago:(b,id)=>{if(!seguro(b))return;const s=porId(id);return s.hecho?actua(id,{hecho:null},'Volvió a confirmado','Lo había cerrado por error. Sigue confirmado.'):actua(id,{senaPaga:null},'Seña quitada, queda sin confirmar','Saqué la seña, la había cargado por error.',`El turno de ${primera(s)} volvió a quedar sin confirmar`)},
  retoqueNo:(b,id)=>actua(id,{senaPaga:null},'Queda sin confirmar','El retoque todavía no está confirmado.'),
  xHora:b=>{const t=b.dataset.f?{fecha:b.dataset.f,hora:b.dataset.h}:{fecha:val('#x-f'),hora:val('#x-h')};if(!t.fecha||!t.hora)return toast('Elegí fecha y hora.');S.ex.turno=t;vExtra()},xOtroH:()=>{S.ex.turno=null;vExtra()},
  async retoqueGuarda(){const x=S.ex,o=porId(x.de),e=porId(x.edit),t=x.turno,du=+val('#x-du')||1,pr=+val('#x-pr')||0,now=Date.now(),q=o||{cliente:val('#x-n'),contacto:val('#x-w'),zona:val('#x-z')};
    if(!e&&(!q.cliente||!q.zona||(!o&&dig(q.contacto).length<8)))return toast('Completá el nombre, el WhatsApp y la zona.');const c=problemas(t,du,e?.id).filter(z=>z.startsWith('se superpone')||z==='ya pasó'||z.startsWith('día bloqueado'));if(c.length)return toast('No se puede: '+c.join('; ')+'.');
    const T=`${corta(t.fecha)}, ${t.hora}`;
    if(e){if(await graba(B.upd('solicitudes',e.id,{turnos:[t],duracion:du,presupuesto:pr,asignado:now,act:now,senaPaga:null,avisos:{}}),'Horario cambiado')){nota(`Cambié el retoque al ${T}.`,e.id,S.rol,`Retoque de ${primera(e)}: ahora es ${T}`);$('#extra').close();abrir(e.id)}return}
    const id=nid();if(await graba(B.set('solicitudes',id,{retoque:true,...(o?{de:o.id}:{}),...(o?.ficha?{ficha:o.ficha}:{}),...firma(),cliente:q.cliente,contacto:q.contacto,zona:q.zona,tamano:o?.tamano||'',color:o?.color||'',idea:o?'Retoque. '+o.idea:'Retoque.',resumen:'Retoque agendado.',refs:[],link:'',presupuesto:pr,sena:0,duracion:du,sesion:1,turnos:[t],rev:1,avisos:{},creado:now,asignado:now,act:now}),'Retoque agendado')){nota(`Agendé el retoque: ${T}.`,id,S.rol,`Retoque agendado: ${primera(q)}, ${T}`);$('#extra').close();abrir(id)}},
  firmar:(b,id)=>abrirFirma(id),verFirma:(b,id)=>verFirma(id),cerrarFirma:b=>{if(!b.dataset.v||seguro(b,'¿Salir?'))$('#firma').close()},limpiaFirma:()=>FI.limpia(),guardaFirma:(b,id)=>guardaFirma(b,id),imprimir:()=>print(),
  cPaso:b=>pasoCli(CL.paso+ +b.dataset.v),cQuita:b=>{CL.refs.splice(b.dataset.v,1);fotosCli()},cCerrar:()=>$('#cli').close(),cEnviar:b=>enviaCli(b)
};
const aData=b=>new Promise(r=>{const x=new FileReader;x.onload=()=>r(x.result);x.readAsDataURL(b)});

/* ---------- Consentimiento: se lee y se firma con el dedo. Una vez firmado no se edita ---------- */
let FI=null;
function abrirFirma(id){
  const s=porId(id),me=s.ficha?.edad&&s.ficha.edad<18,sl=saludDe(s),C=(k,t,x='')=>`<label class="c">${t}<input id="k-${k}" ${x} required></label>`;if($('#hoja').open)$('#hoja').close();
  $('#firma').innerHTML=`<form novalidate><div class="dh"><div><h2>Consentimiento</h2><p>${esc(s.idea.slice(0,90).replace(/\.$/,''))}. ${esc(s.zona)}.</p></div><button type="button" class="x" data-a="cerrarFirma" data-v="1" aria-label="Cerrar">✕</button></div><div class="db">
  <p class="legal">${esc(S.aj.m_consent)}</p><div><b>Lo que contestaste de salud</b><p>${s.ficha?esc(sl.av.join('. ')||'Nada para avisar'):'Todavía no contestaste. Avisanos antes de firmar si tenés alergias, enfermedades o tomás medicación.'}</p></div>
  <div class="campos">${C('n','Tu nombre y apellido',`value="" autocomplete="off"`)}${C('d','DNI','inputmode="numeric" autocomplete="off"')}</div>
  <label class="k"><input type="checkbox" id="k-m" ${me?'checked':''}>Tengo menos de 18 años</label><div class="campos" id="k-tu" ${me?'':'hidden'}>${C('tn','Nombre de tu madre, padre o tutor','autocomplete="off"')}${C('td','DNI de esa persona','inputmode="numeric" autocomplete="off"')}<p class="mut an">Tiene que firmar esa persona, y estar presente.</p></div>
  <div class="pila"><label class="k"><input type="checkbox" id="k-ok">Leí todo y estoy de acuerdo</label><label class="k"><input type="checkbox" id="k-fo">Pueden publicar fotos de mi tatuaje (opcional)</label></div>
  <div><div class="fila"><b class="crece" id="k-qf">${me?'Firma de tu madre, padre o tutor':'Firmá acá con el dedo'}</b><button type="button" class="lnk" data-a="limpiaFirma">Borrar firma</button></div><div class="lienzo"><canvas id="k-c" aria-label="Espacio para firmar"></canvas></div></div>
  <button type="button" class="btn p" data-a="guardaFirma" data-id="${esc(id)}">Firmar</button></div></form>`;
  $('#firma').showModal();$('#firma').scrollTop=0;$('#k-m').addEventListener('change',e=>{$('#k-tu').hidden=!e.target.checked;$('#k-qf').textContent=e.target.checked?'Firma de tu madre, padre o tutor':'Firmá acá con el dedo'});
  const c=$('#k-c'),w=c.clientWidth,h=c.clientHeight,q=devicePixelRatio||1,g=c.getContext('2d');c.width=w*q;c.height=h*q;g.scale(q,q);g.lineWidth=2.6;g.lineCap=g.lineJoin='round';g.strokeStyle='#141414';let l=null;
  FI={w,h,d:'',n:0,limpia(){g.clearRect(0,0,w,h);this.d='';this.n=0}};
  const pt=e=>{const r=c.getBoundingClientRect();return[Math.round(e.clientX-r.left),Math.round(e.clientY-r.top)]};
  c.addEventListener('pointerdown',e=>{e.preventDefault();try{c.setPointerCapture(e.pointerId)}catch{}l=pt(e);FI.d+=`M${l}l0 1`});
  c.addEventListener('pointermove',e=>{if(!l||FI.d.length>14000)return;const p=pt(e),z=Math.hypot(p[0]-l[0],p[1]-l[1]);if(z<2)return;g.beginPath();g.moveTo(...l);g.lineTo(...p);g.stroke();FI.d+=`M${l}L${p}`;FI.n+=z;l=p});
  for(const x of['pointerup','pointercancel'])c.addEventListener(x,()=>{l=null})}
async function guardaFirma(b,id){
  const v=k=>val('#k-'+k),me=$('#k-m').checked;if(!v('n')||dig(v('d')).length<6)return toast('Completá tu nombre y tu DNI.');if(me&&(!v('tn')||dig(v('td')).length<6))return toast('Faltan los datos de tu madre, padre o tutor.');if(!$('#k-ok').checked)return toast('Marcá que leíste y estás de acuerdo.');if(FI.n<60)return toast('Falta la firma.');
  const s=porId(id);b.disabled=true;const ok=await graba(B.upd('solicitudes',id,{consent:{nombre:v('n'),dni:v('d'),...(me?{tutor:{nombre:v('tn'),dni:v('td')}}:{}),fotos:$('#k-fo').checked,texto:S.aj.m_consent,trabajo:`${s.idea.slice(0,300).replace(/\.$/,'')}. ${s.zona}.`,salud:s.ficha?saludDe(s).av.join('. ')||'Nada para avisar':'Sin contestar',trazo:FI.d,w:FI.w,h:FI.h,ts:Date.now()},act:Date.now()}));b.disabled=false;if(!ok)return;
  nota('Firmó el consentimiento.',id);$('#firma').innerHTML=`<div class="db" style="text-align:center;padding-block:90px"><h2>Gracias, ${esc(primera({cliente:v('n')}))}</h2><p>Quedó firmado. Ya podés devolver el celular.</p><div><button class="btn p" data-a="cerrarFirma">Listo</button></div></div>`}
function verFirma(id){const c=porId(id).consent,P=(t,x)=>`<div><b>${t}</b><p>${esc(x)}</p></div>`;
  $('#firma').innerHTML=`<div class="dh"><div><h2>Consentimiento firmado</h2><p>${cuando(c.ts)}</p></div><button class="x" data-a="cerrarFirma" aria-label="Cerrar">✕</button></div><div class="db" style="gap:18px">${P('Trabajo',c.trabajo)}<p class="legal">${esc(c.texto)}</p>${P('Salud',c.salud)}${P(c.tutor?'Se tatúa':'Firma',`${c.nombre}, DNI ${c.dni}`)}${c.tutor?P('Firma como responsable',`${c.tutor.nombre}, DNI ${c.tutor.dni}`):''}${P('Publicar fotos',c.fotos?'Autoriza':'No autoriza')}<div class="lienzo"><svg viewBox="0 0 ${+c.w||600} ${+c.h||190}" role="img" aria-label="Firma"><path d="${esc(c.trazo)}" fill="none" stroke="#141414" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></div>${MU?'':'<div class="noimp"><button class="btn" data-a="imprimir">Imprimir o guardar en PDF</button></div>'}</div>`;$('#firma').showModal();$('#firma').scrollTop=0}

/* ---------- Formulario que completa el cliente ---------- */
let CL=null;
function abrirCli(o){
  CL={...o,paso:1,refs:[]};const p=o.p,C=(k,t,v='',x='',r=1)=>`<label class="c">${t}<input id="c-${k}" value="${esc(v)}" ${x} ${r?'required':''}></label>`;
  $('#cli').innerHTML=`<div class="dh"><div><h1><img src="logo.png" width="96" height="54" alt="Sunset Tattoo Studio"></h1></div>${o.publico?'':'<button class="x" data-a="cCerrar" aria-label="Cerrar">✕</button>'}</div><div class="db"><p class="mut" id="c-nro"></p>
  <div class="pila" data-c="1"><h2>Hola, ${esc(primera(p))}</h2><p>Contanos qué querés hacerte. Son tres pasos cortos.</p>${C('n','Nombre y apellido',p.cliente,'autocomplete="name" maxlength="80"')}${C('w','WhatsApp',p.contacto||'','inputmode="tel" autocomplete="tel" maxlength="40"')}<label class="c">¿Qué días y horarios te sirven?<input id="c-dias" maxlength="200" required placeholder="Ej: martes o jueves a la tarde"></label></div>
  <div class="pila" data-c="2"><h2>Tu tatuaje</h2><label class="c">¿Qué te querés tatuar?<textarea id="c-idea" maxlength="1500" required placeholder="Contanos la idea, el estilo y si va con color"></textarea></label><div class="campos">${C('z','¿En qué parte del cuerpo?','','maxlength="80"')}${C('t','Tamaño aproximado','','maxlength="60" placeholder="5 cm"',0)}</div><label class="c">Fotos de referencia, hasta 4<input type="file" id="c-fotos" accept="image/*" multiple></label><div class="fotos" id="c-refs"></div></div>
  <div class="pila" data-c="3"><h2>Tu salud</h2><p>Es para cuidarte. Lo ve solo el estudio.</p><label class="c" style="max-width:140px">Edad<input id="c-e" type="number" inputmode="numeric" min="1" max="110" required></label><div>${Object.entries(SALUD).map(([q,t])=>`<fieldset class="sal"><legend>${t}</legend><label><input type="radio" name="c-${q}" id="c-${q}0" value="0">No</label><label><input type="radio" name="c-${q}" id="c-${q}1" value="1">Sí</label><input class="cual" id="c-${q}d" maxlength="200" aria-label="Detalle: ${t}" placeholder="¿Cuál?"></fieldset>`).join('')}</div></div>
  </div><div class="pie"><button class="btn" id="c-at" data-a="cPaso" data-v="-1">Atrás</button><button class="btn p" id="c-sg" data-a="cPaso" data-v="1">Siguiente</button><button class="btn p" id="c-ok" data-a="cEnviar">Enviar</button></div>`;
  $('#c-fotos').addEventListener('change',async e=>{const l=[...e.target.files];e.target.value='';for(const f of l.slice(0,4-CL.refs.length))try{toast('Subiendo foto…');const r=await CL.subir(f,CL.refs.length);CL.refs.push({r,v:URL.createObjectURL(f)});toast('Foto agregada')}catch{toast('No se pudo subir esa foto. Probá con otra.')}fotosCli()});
  if(!$('#cli').open)$('#cli').showModal();pasoCli(1)}
function fotosCli(){$('#c-refs').innerHTML=CL.refs.map((x,i)=>`<figure><img class="mini" alt="Foto ${i+1}" src="${x.v}"><button type="button" class="lnk" data-a="cQuita" data-v="${i}">Quitar</button></figure>`).join('')}
function valeCli(n){for(const x of document.querySelectorAll(`#cli [data-c="${n}"] :is(input,textarea)`))if(!x.checkValidity()){x.reportValidity();return false}return true}
function pasoCli(n){if(n>CL.paso&&!valeCli(CL.paso))return;CL.paso=n;for(const x of document.querySelectorAll('#cli [data-c]'))x.hidden=+x.dataset.c!==n;$('#c-nro').textContent=`Paso ${n} de 3`;$('#c-at').hidden=n===1;$('#c-sg').hidden=n===3;$('#c-ok').hidden=n!==3;$('#cli').scrollTop=0}
async function enviaCli(b){if(!valeCli(3))return;const R={};for(const k in SALUD){if($(`#c-${k}0`).checked)R[k]='';else if($(`#c-${k}1`).checked)R[k]=val(`#c-${k}d`)||'Sí';else return toast('Falta contestar: '+SALUD[k].toLowerCase()+'.')}
  const d={cliente:val('#c-n'),contacto:val('#c-w'),dias:val('#c-dias'),idea:val('#c-idea'),zona:val('#c-z'),tamano:val('#c-t'),refs:CL.refs.map(x=>x.r),ficha:{edad:+val('#c-e'),r:R,ts:Date.now()}};b.disabled=true;
  try{await CL.enviar(d);const pu=CL.publico;$('#cli').innerHTML=`<div class="db" style="text-align:center;align-content:center"><h2>¡Gracias, ${esc(primera(d))}!</h2><p>Ya lo recibimos. ${esc(nA())} te escribe por WhatsApp con el precio y los horarios.</p>${pu?'':'<div><button class="btn p" data-a="cCerrar">Volver a la app</button></div>'}</div>`}catch(e){b.disabled=false;toast(e?.message==='vencido'?'Este formulario venció o ya se envió. Escribinos por WhatsApp.':'No se pudo enviar. Revisá la conexión y probá de nuevo.')}}
$('#cli').addEventListener('cancel',e=>{if(CL?.publico)e.preventDefault()});$('#firma').addEventListener('cancel',e=>e.preventDefault());

/* Las fotos se bajan antes: el iPhone solo deja compartir justo después de tocar */
const ARCH={};for(const f of Object.values(FOTOS))fetch(f).then(r=>r.ok?r.blob():null).then(b=>{if(b)ARCH[f]=new File([b],f,{type:'image/jpeg'})}).catch(()=>{});
/* ---------- Acciones ---------- */
const val=i=>$(i)?.value.trim()??'';
async function decision(id,v){
  const s=porId(id),n=val('#d-n'),now=Date.now();let d={v,rev:s.rev,nota:n,ts:now,...firma()},txt;
  if(v==='cambios'&&!n){toast('Escribí qué hay que cambiar.');$('#d-n').focus();return}
  if(v==='aprobado'){const i=document.querySelector('[name=d-t]:checked')?.value,t=i==='x'?{fecha:val('#d-f'),hora:val('#d-h')}:s.turnos[i];if(!t?.fecha||!t.hora)return toast('Elegí fecha y hora.');const du=+val('#d-d')||1;
    const c=problemas(t,du,id).filter(x=>x.startsWith('se superpone')||x==='ya pasó');if(c.length)return toast('No se puede aprobar: '+c.join('; ')+'.');
    d={...d,precio:+val('#d-p')||0,sena:+val('#d-s')||0,duracion:du,turno:{...t}};txt=`Aprobé el turno: ${corta(t.fecha)}, ${t.hora}. ${plata(d.precio)}, seña ${plata(d.sena)}.`}
  else txt=v==='cambios'?'Pedí cambios.':'Rechacé la consulta.';
  if(!await graba(B.set('decisiones',id,d),{aprobado:'Turno aprobado',cambios:'Se lo mandé a '+nA(),rechazado:'Consulta rechazada'}[v]))return;nota(txt+(n?'\n'+n:''),id,'tatuadora',`${S.mod?S.yo.name:nT()} ${{aprobado:'aprobó el turno de',cambios:'pidió un cambio para',rechazado:'no toma la consulta de'}[v]} ${primera(s)}`);
  S.dec[id]=d;const q=pendientes().find(x=>x.id!==id);if(q)abrir(q.id);else $('#hoja').close()}
function seguro(b,t){if(b.dataset.si)return true;const o=b.textContent;b.dataset.si=1;b.textContent=t||'Tocá de nuevo para confirmar';setTimeout(()=>{if(b.isConnected){delete b.dataset.si;b.textContent=o}},3500)}
const actua=async(id,p,ok,t,av)=>{if(await graba(B.upd('solicitudes',id,{...p,act:Date.now()}),ok)){limpia();if(t)nota(t,id,S.rol,av);vHoja();return true}};
const A={
  tab:b=>tab(b.dataset.v),salir,recargar:()=>location.reload(),async acceso(b,id){const v=!!b.dataset.v;if(!v&&!seguro(b))return;const{error}=await SB.from('perfiles').update({activo:v}).eq('id',id);if(error)return toast('No se pudo cambiar. Probá de nuevo.');S.usu=S.usu.map(u=>u.id===id?{...u,activo:v}:u);toast(v?'Ya puede entrar':'Ya no puede entrar');vUsu();globos()},
  async copiarLink(){try{await navigator.clipboard.writeText(LINK);toast('Link copiado')}catch{toast(LINK)}},bio:()=>{$('#menu').open=false;return BIO.activa()?BIO.apagar():puerta('ofrece')},avisos:()=>{$('#menu').open=false;if(!AVI.activo())return AVI.activar().then(barra);toast('Avisos desactivados');return AVI.apagar()},nuevaClave:()=>{$('#menu').open=false;puerta('clave')},volverMio:()=>{S.rol=S.real;S.sucio={};tab('hoy');todo()},nueva:()=>nueva(),nuevaDia:()=>nueva(S.dia),ver:(b,id)=>abrir(id),cerrar:()=>$('#hoja').close(),cerrarForm:()=>{borrador();$('#dform').close()},
  grupo:b=>{S.grupo=b.dataset.v;vSol()},seg:b=>{S.seg=b.dataset.v;vHoy()},todas:()=>{S.todas=1;vHoy()},paso:b=>{const v=b.dataset.v;if(v==='-')irPaso(S.paso-1);else if(v==='+'){if(pasoOk(S.paso))irPaso(S.paso+1)}else irPaso(+v)},vcal:()=>{S.vcal=S.vcal==='mes'?'sem':'mes';S.ancla=S.dia;vCal()},pideCambio:()=>{S.md='cambios';vHoja();$('#d-n').focus()},pideNo:()=>{S.md='rechazar';vHoja();$('#d-n').focus()},volver:()=>{S.md=S.vs=null;delete S.sucio['s-m'];delete S.sucio['s-k'];delete S.sucio['d-n'];vHoja()},cerrarYa:(b,id)=>{S.cierra2=id;S.wk=null;S.cierra=['mas-d'];vHoja()},
  dia:b=>{S.dia=b.dataset.v;delete S.sucio['b-fin'];vCal()},mover:b=>{const n=+b.dataset.v;if(!n)S.ancla=S.dia=hoy();else if(S.vcal==='sem')S.ancla=mas(S.ancla,7*n);else{const d=fe(S.ancla);S.ancla=ymd(new Date(d.getFullYear(),d.getMonth()+n,1))}vCal()},
  async bloquear(){const m=val('#b-mot')||'No disponible',f=val('#b-fin')||S.dia,l=[];for(let k=S.dia;k<=f&&l.length<62;k=mas(k,1))l.push(k);const oc=l.filter(k=>eventos(k).some(v=>firme(v.s)&&v.e!=='realizado')).length;for(const k of l)if(!await graba(B.set('bloqueos',k,{motivo:m})))return;delete S.sucio['b-mot'];delete S.sucio['b-fin'];toast(oc?`Bloqueado. Atención: ${oc} de esos días ya tienen turnos.`:'Bloqueado');nota(`Bloqueé ${l.length>1?`del ${corta(l[0])} al ${corta(l.at(-1))}`:'el '+corta(l[0])}: ${m}.`);vCal()},
  desbloquear:b=>graba(B.del('bloqueos',b.dataset.v),'Día desbloqueado'),
  aprobar:(b,id)=>decision(id,'aprobado'),cambios:(b,id)=>decision(id,'cambios'),rechazar:(b,id)=>decision(id,'rechazado'),
  async reabrir(b,id){if(await graba(B.del('decisiones',id),'Ya podés decidir de nuevo')){delete S.dec[id];limpia();nota('Voy a revisarla de nuevo.',id,'tatuadora');vHoja()}},
  sena:(b,id)=>{const m=+val('#s-m')||0;return actua(id,{senaPaga:{monto:m,medio:val('#s-k'),ts:Date.now()}},'Turno confirmado',`Seña recibida: ${plata(m)}. Turno confirmado.`,`Turno confirmado: ${primera(porId(id))}, ${corta(firme(porId(id)).turno.fecha)}`)},
  hecho:(b,id)=>{const m=+val('#s-m')||0;return actua(id,{hecho:{cobrado:m,medio:val('#s-k'),ts:Date.now()}},'Sesión cerrada',`Sesión realizada. Saldo cobrado: ${plata(m)}.`)},
  cancelar:(b,id)=>{if(seguro(b)){const m=val('#c-m');return actua(id,{cancelado:{motivo:m,ts:Date.now()}},'Turno cancelado, el horario quedó libre',`Turno cancelado: ${m}.`,`Se canceló el turno de ${primera(porId(id))}`).then(()=>{if(libres().some(x=>x.s.id===id))toast('Quedó libre, y hay gente esperando ese día. Está en Hoy.')})}},reactivar:(b,id)=>actua(id,{cancelado:null},'Reactivada','Reactivé la consulta.'),
  async eliminar(b,id){if(!seguro(b))return;const s=porId(id);if(await graba(B.del('solicitudes',id),'Consulta eliminada'))for(const r of s.refs||[])if(r.id)ASSETS?.delete(r.id).catch(()=>{})},
  editar:(b,id)=>{const s=porId(id),f=firme(s);abrirForm(f?{...s,presupuesto:f.precio,sena:f.sena,duracion:f.duracion,turnos:[f.turno]}:s,id)},otra:(b,id)=>{const s=porId(id);abrirForm({...s,turnos:[],urgente:false,sesion:(+s.sesion||1)+1,resumen:`Sesión ${(+s.sesion||1)+1}. ${s.resumen}`})},
  copiar:async()=>{const t=$('#w-t');try{await navigator.clipboard.writeText(t.value);toast('Texto copiado')}catch{t.focus();t.select();toast('Seleccioné el texto: copialo con el menú o el teclado.')}},
  avisado:(b,id)=>{const k=b.dataset.v,s=porId(id);return actua(id,{avisos:{...s.avisos,[k]:Date.now()}},'Marcado como enviado',`Le mandé al cliente: ${plantillas(s).P[k][0].toLowerCase()}.`)},
  promo:b=>{S.promo=+b.dataset.v;S.autoP=false;V('presupuesto').value=b.dataset.q;sugiere();borrador()},verFicha:()=>{S.vs=1;S.cierra=['mas-d'];vHoja();$('.paso')?.scrollIntoView({block:'start'})},
  todoNo:()=>{for(const k in SALUD){$(`#h-${k}0`).checked=true;S.sucio[`h-${k}0`]=true;S.sucio[`h-${k}1`]=false}},
  guardaSalud:(b,id)=>{const R={};for(const k in SALUD){if($(`#h-${k}0`).checked)R[k]='';if($(`#h-${k}1`).checked)R[k]=val(`#h-${k}d`)||'Sí'}const edad=+val('#h-edad')||0;if(!edad&&!Object.keys(R).length)return toast('Marcá lo que contestó.');const f={edad,r:R,ts:Date.now()},hay=saludDe({ficha:f}).av.length;return actua(id,{ficha:f},'Respuestas guardadas','Cargué las respuestas de salud.'+(hay?' Hay algo para revisar.':''),hay?`Revisá la consulta de ${primera(porId(id))}`:'')},
  vioSalud:async(b,id)=>{await actua(id,{saludVista:Date.now()},'Listo','Revisé las respuestas de salud.');$('#hoja').close()},
  copiarTxt:async b=>{try{await navigator.clipboard.writeText(rellena(b.dataset.v));toast('Texto copiado')}catch{toast('No se pudo copiar. Mantené apretado el texto.')}},
  compartir:async b=>{const f=ARCH[b.dataset.v];try{if(f&&navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}$('#foto img').src=b.dataset.v;$('#foto').showModal();toast('Mantené apretada la foto para copiarla o guardarla.')},
  ampliar:b=>{$('#foto img').src=b.firstElementChild.src;$('#foto').showModal()},cerrarFoto:()=>$('#foto').close(),
  hueco:b=>agregaTurno({fecha:b.dataset.f,hora:b.dataset.h}),addTurno:()=>{const f=val('#f-fecha'),h=val('#f-hora');if(!f||!h)return toast('Elegí fecha y hora.');agregaTurno({fecha:f,hora:h})},quitaTurno:b=>{S.turnos.splice(b.dataset.v,1);vForm();borrador()},quitaRef:b=>{S.refs.splice(b.dataset.v,1);vForm();borrador()},
  ...EXTRA,
  responder:(b,id)=>{const m=S.msg.find(x=>x.id===id);S.resp=id;S.sobre=m?.solicitudId||null;tab('chat');vChat();$('#t-chat').focus()},noResp:()=>{S.resp=S.sobre=null;vChat()},hablar:(b,id)=>{$('#hoja').close();S.resp=null;S.sobre=id;tab('chat');vChat();$('#t-chat').focus()},
  async ejemplos(){const E=ejemplos();for(const c in E)for(const id in E[c]){if(c==='ajustes'&&S.hayAj)continue;if(!await graba(B.set(c,id,E[c][id])))return}toast('Ejemplos cargados')},
  async borrarEj(b){if(!seguro(b,'Tocá de nuevo para borrarlos'))return;for(const s of S.sol.filter(x=>x.ejemplo)){if(!await graba(B.del('solicitudes',s.id)))return;if(S.dec[s.id])await graba(B.del('decisiones',s.id))}for(const w of S.esp.filter(x=>x.ejemplo))await graba(B.del('espera',w.id));for(const w of S.ped.filter(x=>x.ejemplo))await graba(B.del('pedidos',w.id));for(const m of S.msg.filter(x=>x.ejemplo||/^ej\d$/.test(x.solicitudId||'')))await graba(B.del('mensajes',m.id));toast('Listo, el sistema quedó vacío. Revisá Precios y reglas antes de empezar.')}
};
document.addEventListener('click',e=>{if(!e.target.closest('#menu')||e.target.closest('#n-guia,#n-plata,#n-usu'))$('#menu').open=false;const b=e.target.closest('[data-a]');if(b&&(B||b.dataset.a in PUERTA||['recargar','salir','cPaso','cQuita','cEnviar'].includes(b.dataset.a)))A[b.dataset.a]?.(b,b.dataset.id)});
$('#rol-s').addEventListener('change',e=>{S.rol=e.target.value;S.sucio={};S.resp=S.sobre=null;vChat.ya=0;S.seg='a';$('#menu').open=false;tab(S.tab==='plata'?'hoy':S.tab);todo()});
$('#q').addEventListener('input',e=>{S.q=e.target.value.trim();vSol()});
$('#guia').addEventListener('submit',async e=>{e.preventDefault();if(!B)return;const a={};for(const k of Object.keys(AJ0)){const x=$('#g-'+k);if(x)a[k]=x.type==='number'?+x.value||0:x.value.trim()}a.dias=[0,1,2,3,4,5,6].filter(d=>$('#g-d'+d).checked);if(min(a.hasta)<=min(a.desde))return toast('La hora de cierre tiene que ser posterior a la de inicio.');if(await graba(B.set('ajustes','estudio',a),'Guardado'))for(const k in S.sucio)if(k.startsWith('g-'))delete S.sucio[k]});
$('#fchat').addEventListener('submit',async e=>{e.preventDefault();const t=$('#t-chat'),x=t.value.trim();if(!x||!B)return;if(S.real&&S.real!==S.rol)return toast('Volvé a tu panel para escribir en el chat.');/* Un signo de pregunta alcanza para que quede pendiente hasta que la otra conteste */
  const otros=S.msg.filter(m=>!m.auto).sort((a,b)=>a.ts-b.ts),u=otros.at(-1),r=S.resp||(u&&!mio(u)&&u.pide&&!u.resuelta?u.id:null),re=S.resp,so=S.sobre||'',p=/\?/.test(x);t.value='';alturaChat();S.resp=S.sobre=null;
  if(!await graba(B.set('mensajes',nid(),{de:S.rol,...firma(),texto:x,solicitudId:so,...(re?{re}:{}),pide:p,ts:Date.now()}))){t.value=x;S.resp=re;S.sobre=so;alturaChat();vChat();return}if(r)B.upd('mensajes',r,{resuelta:true}).catch(()=>{});vChat();$('#msgs').scrollTop=1e9});
const alturaChat=()=>{const t=$('#t-chat');t.style.height='46px';if(t.scrollHeight>48)t.style.height=Math.min(t.scrollHeight+3,140)+'px'};
$('#t-chat').addEventListener('input',alturaChat);
$('#t-chat').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing&&innerWidth>760){e.preventDefault();$('#fchat').requestSubmit()}});

/* ---------- Marco ---------- */
function cortina(){const c=$('#abre');if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;c.hidden=true;void c.offsetWidth;c.hidden=false;clearTimeout(cortina.t);cortina.t=setTimeout(()=>c.hidden=true,2000)}
function tab(t){S.tab=t;for(const v of['hoy','sol','cal','guia','chat','plata','usu']){$('#v-'+v).hidden=v!==t;const b=$('#n-'+v);v===t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current')}if(t==='chat')$('#msgs').scrollTop=1e9;leido();scrollTo(0,0)}
addEventListener('resize',()=>alto());
function globos(){const n=(S.rol==='tatuadora'?pendientes().length+paraVer().length+porFirmar().length:llegaron().length+libres().length+tareas().filter(x=>x.b[0]!=='¿').length)+preguntas(S.rol).length,c=sinLeer();$('#n-hoy span').innerHTML='Hoy'+(n?`<i>${n}</i>`:'');const esp=S.yo?.duena?S.usu.filter(u=>!u.activo&&u.verificado).length:0;$('#menu summary').textContent='Menú'+(esp?` (${esp})`:'');$('#n-usu').textContent='Usuarios'+(esp?` (${esp})`:'');if(APP)(n+c?navigator.setAppBadge?.(n+c):navigator.clearAppBadge?.())?.catch(()=>{});$('#n-chat span').innerHTML='Chat'+(c?`<i>${c}</i>`:'');document.title=(n+c?`(${n+c}) `:'')+'Sunset Tattoo'}
function barra(){
  const otro=S.real==='tatuadora'&&S.rol==='asistente',el=$('#modo'),ej=S.sol.some(s=>s.ejemplo),t={carga:'Conectando con los datos del estudio…',demo:'',error:'No se pudo conectar con los datos compartidos. Revisá la conexión y recargá la página.',lento:'La conexión está tardando. Lo que ves puede estar desactualizado.',db:otro?`Estás viendo el panel de ${esc(nA())}.`:''}[S.modo];$('#yo').innerHTML=ficha(S.yo,S.mod?'Moderador':S.real?rolT(S.real):'Demo');$('#quien').textContent=S.yo?.name||(S.real?rolT(S.real):'');
  const h=t?`<span>${t}</span>${S.modo==='db'&&otro?'<button class="lnk" data-a="volverMio">Volver al mío</button>':''}`:'';if(el._h!==h){el.innerHTML=h;el._h=h}el.hidden=!h;alto();
  $('#rol').hidden=!(S.modo==='demo'||S.real==='tatuadora');$('#rol-s').value=S.rol;$('#n-clave').hidden=!S.real;$('#n-bio').hidden=!S.real||!BIO.hay;$('#n-bio').textContent=BIO.activa()?`Dejar de usar ${BIO.t}`:`Entrar con ${BIO.t}`;$('#n-avi').hidden=!S.real||!AVI.hay;$('#n-avi').textContent=AVI.activo()?'Dejar de recibir avisos':'Activar avisos';$('#n-plata').hidden=S.rol!=='tatuadora';for(const b of document.querySelectorAll('.solo-as'))b.hidden=S.rol!=='asistente'}
function alto(){document.documentElement.style.setProperty('--alto',document.querySelector('.bar').offsetHeight+$('#modo').offsetHeight+'px')}
function todo(){barra();globos();if(S.modo==='carga')return;vHoy();vPlata();vUsu();urls();vSol();vCal();vGuia();vChat();vHoja();vExtra();avisaAca()}
let cola;const pronto=()=>{cancelAnimationFrame(cola);cola=requestAnimationFrame(todo)};
setInterval(()=>{if(S.modo!=='carga')todo()},6e4);

function conecta(modo){
  const lento=setTimeout(()=>{if(S.modo==='carga'){S.modo='lento';todo()}},1e4),recibe=(c,f)=>B.sub(c,(r,m)=>{f(r);S.listo[c]=1;if(S.listo.solicitudes&&S.listo.decisiones&&(!m||!m.fromCache)){clearTimeout(lento);S.modo=modo}pronto()},()=>{clearTimeout(lento);S.modo='error';pronto()});
  const obj=r=>Object.fromEntries(r.map(x=>[x.id,x]));
  if(S.real)recibe('perfiles',r=>{S.usu=r;S.per=Object.fromEntries(r.map(u=>[u.id,{name:u.nombre}]));const yo=r.find(u=>u.id===S.yo.id);if(!yo?.activo){puerta('espera');for(const d of document.querySelectorAll('dialog[open]'))d.close()}});recibe('solicitudes',r=>S.sol=r);recibe('decisiones',r=>S.dec=obj(r));recibe('mensajes',r=>S.msg=r);recibe('bloqueos',r=>S.bloq=obj(r));recibe('personales',r=>S.priv=obj(r));recibe('espera',r=>S.esp=r);recibe('pedidos',r=>S.ped=r);recibe('lecturas',r=>S.lect=obj(r));recibe('ajustes',r=>{const x=r.find(a=>a.id==='estudio');S.hayAj=!!x;S.aj={...AJ0,...x}})}
/* ---------- Paneles de ingreso: los mismos en la página instalada y en Claude ---------- */
/* El sol se completa mientras el teléfono reconoce la cara */
const SOL='<div class="rec" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e58a4c"/><stop offset="1" stop-color="#8a2f52"/></linearGradient><clipPath id="cs"><circle cx="60" cy="60" r="38"/></clipPath></defs><circle class="ra" cx="60" cy="60" r="54"/><g clip-path="url(#cs)"><rect class="so" x="20" y="20" width="80" height="80" fill="url(#gs)"/><path d="M20 66h80M20 74h80M20 83h80M20 92h80" stroke="#161616" stroke-width="3"/></g><path class="ok" d="M44 61l11 11 22-24"/></svg></div>';
function paneles(){
  const L=(v,t)=>`<button type="button" class="lnk" data-a="puerta" data-v="${v}">${t}</button>`,rec=MU?'jazmin@ejemplo.com':guarda.get('stencil-mail')||'',fijo=MU?'readonly':'',
  M=(v='')=>`<label class="c">Mail<input id="p-mail" type="email" autocomplete="username" autocapitalize="none" value="${esc(v)}" ${fijo} required></label>`,
  C=(t,a)=>`<label class="c">${t}<span class="ver"><input id="p-clave" type="password" autocomplete="${MU?'off':a}" minlength="${a==='new-password'?10:1}" ${MU?'value="de-muestra-1" readonly':''} required>${MU?'':'<button type="button" class="lnk" data-a="verClave">Ver</button>'}</span></label>`,F=(id,x,b)=>`<form data-f="${id}">${x}<p class="ojo" id="p-err" role="alert" hidden></p><button class="btn p">${b}</button></form>`,
  R=(v,t,x)=>`<label class="op"><input type="radio" name="p-rol" value="${v}" required><span><b>${t}</b><span class="mut" style="display:block">${x}</span></span></label>`,
  K=(id,b)=>F(id,`<p>Mandamos un código a <b>${esc(puerta.mail||rec)}</b>. Fijate también en spam.</p><label class="c">Código<input id="p-cod" class="cod" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9 ]{6,12}" maxlength="12" ${MU?'value="482913" readonly':''} required></label>`,b),
  tip=!MU&&IOS&&!APP?'<p class="tip"><b>Primero instalá la app.</b> Tocá Compartir y después Agregar a inicio. Abrila desde el ícono nuevo y seguí ahí.</p>':'';
  return{
    bloqueo:()=>`<h2>Hola, ${esc(puerta.nombre||S.yo?.name||nT())}</h2>${SOL}<button class="btn p" data-a="abrirBio">Entrar con ${BIO.t}</button><div style="text-align:center">${L('entrar','Usar mi contraseña')}</div>`,
    ofrece:()=>`<h2>¿Entrar con ${BIO.t}?</h2>${SOL}<p>La próxima vez abrís la app sin escribir la contraseña. Lo podés desactivar desde Menú.</p><button class="btn p" data-a="activar">Activar ${BIO.t}</button><button class="btn" data-a="ahoraNo">Ahora no</button>`,
    avisos:()=>`<h2>¿Te avisamos al celular?</h2><p>${S.rol==='tatuadora'?`Cuando ${esc(nA())} carga una consulta, te escribe o se cancela un turno.`:`Cuando ${esc(nT())} aprueba o pide un cambio, te escribe, o un cliente manda su formulario.`}</p><button class="btn p" data-a="avisosSi">Activar avisos</button><button class="btn" data-a="avisosNo">Ahora no</button>`,
    entrar:()=>`${tip}<h2>Iniciar sesión</h2>${BIO.hay&&BIO.activa()?`<button class="btn p" data-a="abrirBio">Entrar con ${BIO.t}</button>`:''}${F('entrar',M(rec)+C('Contraseña','current-password'),'Entrar')}<button type="button" class="btn" data-a="puerta" data-v="crear">Crear usuario</button><div style="text-align:center">${L('olvide','Olvidé mi usuario o contraseña')}</div>`,
    crear:()=>`${tip}<h2>Crear usuario</h2>${F('crear',`<label class="c">Tu nombre<input id="p-nombre" autocomplete="name" maxlength="60" required></label>`+M(MU?rec:'')+C('Contraseña, 10 caracteres o más','new-password')+'<fieldset><legend>¿Qué hacés en el estudio?</legend>'+R('asistente','Asistente','Cargo consultas y hablo con los clientes')+R('tatuadora','Tatuador o tatuadora','Apruebo los turnos')+'</fieldset>','Crear usuario')}${L('entrar','Ya tengo usuario')}`,
    codigo:()=>`<h2>Verificá tu mail</h2>${K('codigo','Verificar')}<div class="fila"><button type="button" class="lnk" data-a="otroCodigo">Mandar otro código</button>${L('crear','Cambiar el mail')}</div>`,
    olvide:()=>`<h2>Recuperar el acceso</h2><p class="mut">Tu usuario es tu mail. Escribilo y te mandamos un código para poner una contraseña nueva.</p>${F('olvide',M(rec),'Mandarme el código')}<details><summary>No me acuerdo con qué mail</summary><div class="pila"><p>${rec?`En este dispositivo entraste por última vez con <b>${esc(rec)}</b>.`:'En este dispositivo todavía no entró nadie.'}</p><p>${esc(nT())} también puede ver tu mail en Menú, Usuarios.</p></div></details>${L('entrar','Volver')}`,
    codigoClave:()=>`<h2>Escribí el código</h2>${K('codigoClave','Seguir')}<div class="fila"><button type="button" class="lnk" data-a="otroCodigo" data-v="clave">Mandar otro código</button>${L('olvide','Cambiar el mail')}</div>`,
    clave:()=>`<h2>Nueva contraseña</h2>${F('clave',C('Contraseña, 10 caracteres o más','new-password'),'Guardar')}${MU?L('entrar','Volver'):'<button class="lnk" data-a="recargar">Volver</button>'}`}}
function muestraPuerta(h){const p=$('#pu');p.innerHTML=h;p.classList.remove('sube');void p.offsetWidth;p.classList.add('sube');document.body.classList.add('afuera');$('#puerta').hidden=false;$('#puerta').scrollTop=0}

/* ---------- Ingreso con mail y contraseña ----------
   Las cuentas las maneja Supabase; esta página nunca guarda contraseñas.
   El mail se verifica con un código, no con un link: así nadie sale de la app instalada.
   El rol lo elige cada una al registrarse, pero no da acceso: eso lo decide la dueña en Usuarios. */
const IOS=/iPhone|iPad/.test(navigator.userAgent),APP=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
/* Face ID o huella: llave de acceso guardada en el dispositivo. La cara nunca sale del teléfono; la base solo recibe una firma.
   Si está activada, aparece sola al abrir la app y al volver después de 10 minutos. Sin Face ID, la sesión queda abierta igual. */
const BIO={hay:false,t:/iPhone/.test(navigator.userAgent)?'Face ID':'huella o rostro',activa:()=>!!guarda.get('stencil-bio'),abierta(v){try{return v?sessionStorage.setItem('stencil-abierto','1'):!!sessionStorage.getItem('stencil-abierto')}catch{return true}},
  error(e){const n=e?.cause?.name||e?.name,k=e?.code;return n==='NotAllowedError'||n==='AbortError'||k==='ERROR_CEREMONY_ABORTED'?'Se canceló. Probá de nuevo.':k==='passkey_disabled'?`Falta activar ${this.t} en Supabase (paso 5 del LEEME).`:k==='webauthn_credential_not_found'?'Esa llave ya no sirve. Entrá con tu contraseña.':k==='webauthn_credential_exists'||n==='InvalidStateError'?'':`No se pudo usar ${this.t}.`},
  async activar(b){b.disabled=true;$('.rec')?.classList.add('va');const{data,error}=await SB.auth.registerPasskey().catch(error=>({error}));b.disabled=false;const m=error&&this.error(error);if(m){$('.rec')?.classList.remove('va');return toast(m)}guarda.set('stencil-bio',data?.id||'1');this.abierta(1);sigue();toast(`${this.t} activado`)},
  async apagar(){const id=guarda.get('stencil-bio');guarda.set('stencil-bio',null);if(id.length>9)await SB.auth.passkey.delete({passkeyId:id}).catch(()=>{});barra();toast(`${this.t} desactivado`)},
  /* auto: al abrir, sin tocar nada (iOS 17.4 o más nuevo). Si el iPhone no lo permite, queda el botón */
  async entrar(b,auto){$('.rec')?.classList.add('va');const{data,error}=await SB.auth.signInWithPasskey().catch(error=>({error}));if(error){$('.rec')?.classList.remove('va');if(!auto)toast(this.error(error)||'Probá de nuevo.');return}this.abierta(1);if(!guarda.get('stencil-bio'))guarda.set('stencil-bio','1');if(S.yo&&S.yo.id!==data.user?.id)return location.reload();await sesion()},
  bloquear(){puerta('bloqueo');setTimeout(()=>{if(!document.hidden)this.entrar(null,true)},350)}};
let oculta=0;document.addEventListener('visibilitychange',()=>{if(document.hidden)oculta=Date.now();else if(oculta&&Date.now()-oculta>6e5&&S.real&&BIO.activa()&&!document.body.classList.contains('afuera')){for(const d of document.querySelectorAll('dialog[open]'))d.close();BIO.bloquear()}});
/* Avisos al celular (Web Push). En iPhone solo funcionan con la app instalada. Los manda la función "avisar" de Supabase. */
const AVI={hay:'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window&&(!IOS||APP),activo:()=>!!guarda.get('sunset-avisos')&&window.Notification?.permission==='granted',
  bytes:t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),
  async guarda(s){const j=s.toJSON(),{error}=await SB.rpc('guardar_dispositivo',{direccion:j.endpoint,llave:j.keys.p256dh,secreto:j.keys.auth});if(error)throw error},
  async activar(){if(await Notification.requestPermission()!=='granted')return toast(`Los avisos están bloqueados. Activalos en los ajustes ${IOS?'del iPhone, en Notificaciones, Sunset':'del navegador'}.`);
    try{const{data,error}=await SB.functions.invoke('avisar',{body:{clave:true}});if(error||!data?.clave)throw error;await navigator.serviceWorker.register('sw.js');const r=await navigator.serviceWorker.ready,v=await r.pushManager.getSubscription();if(v)await v.unsubscribe();
      await this.guarda(await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:this.bytes(data.clave)}));guarda.set('sunset-avisos','1');toast('Avisos activados')}catch{toast('No se pudieron activar. Revisá el paso 6 del LEEME.')}},
  async sub(){return(await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription()},
  async apagar(){guarda.set('sunset-avisos',null);try{const s=await this.sub();if(s){await SB.rpc('quitar_dispositivo',{direccion:s.endpoint});await s.unsubscribe()}}catch{}barra()},
  async repasa(){if(!this.hay||!this.activo())return;try{const s=await this.sub();if(s)await this.guarda(s);else guarda.set('sunset-avisos',null)}catch{}},
  manda:x=>{SB.functions.invoke('avisar',{body:x}).catch(()=>{})}};
/* Después de entrar: una sola vez, ofrece los avisos */
function sigue(){if(AVI.hay&&!AVI.activo()&&!guarda.get('sunset-avisos-no')&&!entrar.ya)return puerta('avisos');entrar('db')}
const PUERTA={tour:()=>TOUR.abre(),tourSi:()=>TOUR.sigue(),tourNo:()=>$('#tour').close(),entrar:b=>entrar(b.dataset.v),puerta:b=>puerta(b.dataset.v),verClave,otroCodigo,activar:b=>BIO.activar(b),abrirBio:b=>BIO.entrar(b),ahoraNo:()=>{guarda.set('stencil-bio-no','1');sigue()},avisosNo:()=>{guarda.set('sunset-avisos-no','1');entrar('db')},async avisosSi(b){b.disabled=true;await AVI.activar();guarda.set('sunset-avisos-no','1');entrar('db')}};Object.assign(A,PUERTA);
let SB=null;const LINK=location.origin+location.pathname;
const ERR={invalid_credentials:'El mail o la contraseña no coinciden.',user_already_exists:'Ya hay una cuenta con ese mail. Probá entrar.',email_exists:'Ya hay una cuenta con ese mail. Probá entrar.',weak_password:'Elegí una contraseña más larga, de 10 caracteres o más.',same_password:'Tiene que ser distinta de la anterior.',otp_expired:'El código no es correcto o ya venció. Pedí otro.',email_address_not_authorized:'El correo del estudio no está configurado (paso 3 del LEEME).',email_address_invalid:'Ese mail no es válido.',signup_disabled:'La creación de cuentas está desactivada.',over_request_rate_limit:'Demasiados intentos. Esperá unos minutos.',over_email_send_rate_limit:'Esperá un minuto antes de pedir otro código.'};
const MU=false;
function puerta(tipo){
  const E=(v,t,c='btn p')=>`<button class="${c}" data-a="entrar" data-v="${v}">${t}</button>`;
  const X={
    espera:()=>`<h2>Hola, ${esc(S.yo.name)}</h2><p>Tu usuario ya está listo. Falta que ${esc(nT())} te dé acceso desde Menú, Usuarios.</p><button class="btn p" data-a="recargar">Ya me dio acceso</button><button class="lnk" data-a="salir">Salir</button>`,
    aviso:()=>`<h2>Falta un paso</h2><p>${esc(puerta.msg)}</p><button class="btn p" data-a="recargar">Probar de nuevo</button>`,
    demo:()=>`<h2>¿Quién sos?</h2><p class="mut">Demo con datos de ejemplo.</p>${E('tatuadora','Soy la tatuadora')}${E('asistente','Soy la asistente','btn')}`}[tipo];
  muestraPuerta((X||paneles()[tipo])())}
$('#pu').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,b=f.querySelector('.btn'),er=$('#p-err'),mail=$('#p-mail')?.value.trim(),password=$('#p-clave')?.value;er.hidden=true;b.disabled=true;let x;
  const cod=$('#p-cod')?.value.replace(/\s/g,'');
  try{const k=f.dataset.f;
    if(k==='entrar')x=await SB.auth.signInWithPassword({email:mail,password});
    if(k==='crear')x=await SB.auth.signUp({email:mail,password,options:{data:{nombre:$('#p-nombre').value.trim(),rol:f.querySelector('[name=p-rol]:checked').value},emailRedirectTo:LINK}});
    if(k==='codigo')x=await SB.auth.verifyOtp({email:puerta.mail,token:cod,type:'email'});
    if(k==='olvide')x=await SB.auth.resetPasswordForEmail(mail,{redirectTo:LINK});
    if(k==='codigoClave')x=await SB.auth.verifyOtp({email:puerta.mail,token:cod,type:'recovery'});
    if(k==='clave')x=await SB.auth.updateUser({password});
    if(mail)puerta.mail=mail;
    if(x.error?.code==='email_not_confirmed'){SB.auth.resend({type:'signup',email:mail}).catch(()=>{});return puerta('codigo')}
    if(x.error)throw x.error;
    if(k==='olvide')return puerta('codigoClave');
    if(k==='codigoClave')return puerta('clave');
    if(k==='crear'&&x.data.user&&!x.data.user.identities?.length)throw{code:'user_already_exists'};
    if(k==='crear'&&!x.data.session)return puerta('codigo');
    if(k==='clave')toast('Contraseña guardada');BIO.abierta(1);await sesion()}
  catch(y){er.textContent=ERR[y?.code]||'No se pudo. Revisá la conexión y probá de nuevo.';er.hidden=false}b.disabled=false});
function entrar(v){
  if(v!=='db')S.rol=v;cortina();document.body.classList.remove('afuera');$('#puerta').hidden=true;
  if(!entrar.ya){entrar.ya=1;B=v==='db'?nube(SB):local();conecta(v==='db'?'db':'demo');if(v==='db'){AVI.repasa();if(!new URLSearchParams(location.search).get('ver'))TOUR.quizas()}}
  S.desde=Date.now();vChat.ya=0;barra();alto();tab('hoy');todo();const q=new URLSearchParams(location.search).get('ver');if(q){history.replaceState(null,'',LINK);let n=0;const t=setInterval(()=>{if(porId(q))abrir(q);if(porId(q)||++n>20)clearInterval(t)},300)}}
/* Recorrido inicial: aparece una vez por persona en cada equipo; se repite desde el Menú */
const TOUR={i:0,pasos(){const as=S.rol==='asistente',o=esc(as?nT():nA());return[
  [null,`Hola, ${esc(S.yo?.name||(as?nA():nT()))}`,'Te muestro la app en un minuto.','hoy'],
  ...(as?[['#v-hoy [data-a=nueva]','Nueva consulta','Cuando alguien te escribe por WhatsApp, cargalo acá. Después lo revisa '+o+'.','hoy']]:[]),
  ['#n-hoy','Hoy',as?'Es tu lista de cosas para hacer. Tocá una y seguí el paso que te muestra. Los mensajes de WhatsApp ya vienen escritos.':'Acá está lo que tenés que revisar y tu próximo turno. Tocá una consulta para aprobarla, pedir un cambio o decir que no.','hoy'],
  ['#n-cal','Calendario','<span class="es confirmado">Violeta: confirmado</span><br><span class="es aprobado">Verde: asignado, falta confirmar</span><br><span class="es personal">Beige: algo personal</span><br>'+(as?'Tocá un día para ver los turnos.':'Tocá un día para agregar algo tuyo o bloquearlo.'),'cal'],
  ['#n-sol','Clientes','Todas las personas, con sus fotos, precios y mensajes. Podés buscar por nombre o teléfono.','sol'],
  ['#n-chat','Chat',S.mod?'Lo que se escriben la tatuadora y la asistente. Si escribís, lo ven las dos.':`Para hablar con ${o} sin mezclarlo con WhatsApp.`,'chat'],
  ['#menu summary','Menú',(as?'Precios, respuestas para copiar y avisos al celular.':'Lo que cobraste en el mes, tus precios y reglas, los usuarios y los avisos al celular.')+' Desde acá podés volver a ver este recorrido.','hoy']]},
  abre(){$('#menu').open=false;this.i=0;$('#tour').showModal();this.pinta()},
  pinta(){const l=this.pasos(),[q,t,x,v]=l[this.i],fin=this.i===l.length-1;if(S.tab!==v)tab(v);const d=$('#tour'),r=q&&$(q)?.getBoundingClientRect(),H=innerHeight,ab=r&&r.top>H/2;
    d.innerHTML=`<div class="foco" style="${r?.width?`left:${r.left-6}px;top:${r.top-6}px;width:${r.width+12}px;height:${r.height+12}px`:'left:50%;top:50%;width:0;height:0'}"></div><div class="globo" style="${!r?.width?'top:50%;translate:0 -50%':ab?`bottom:${H-r.top+22}px`:`top:${r.bottom+22}px`}${r?.width?`;margin:0;right:auto;left:${Math.max(16,Math.min(r.left+r.width/2-180,innerWidth-376))}px`:''}"><p class="mut chico">${this.i?`${this.i} de ${l.length-1}`:''}</p><h2>${t}</h2><p>${x}</p><div class="fila"><button class="btn p" data-a="tourSi" autofocus>${fin?'Empezar':this.i?'Siguiente':'Ver recorrido'}</button>${fin?'':'<button class="lnk" data-a="tourNo">Saltar</button>'}</div></div>`;d.querySelector('.btn').focus()},
  sigue(){if(++this.i>=this.pasos().length)$('#tour').close();else this.pinta()},
  clave:()=>'stencil-tour-'+(S.yo?.id||''),
  quizas(){let n=0;const t=setInterval(()=>{if(++n>40||guarda.get(this.clave()))return clearInterval(t);if(S.modo!=='db'||n<5||document.body.classList.contains('afuera')||document.querySelector('dialog[open]'))return;clearInterval(t);this.abre()},400)}};
$('#tour').addEventListener('close',()=>{guarda.set(TOUR.clave(),'1');$('#tour').innerHTML='';tab('hoy')});addEventListener('resize',()=>{if($('#tour').open)TOUR.pinta()});
async function sesion(){
  const{data:{session}}=await SB.auth.getSession();if(!session)return puerta('entrar');
  const{data,error}=await SB.from('perfiles').select('*').eq('id',session.user.id).maybeSingle();
  if(error||!data){puerta.msg=error?'No se pudo leer la base de datos. Revisá la conexión, y que hayas corrido 1-base.sql (paso 2 del LEEME).':'Tu cuenta se creó antes de preparar la base. Borrala en Supabase, corré 1-base.sql y volvé a crearla.';return puerta('aviso')}
  S.mod=data.rol==='moderador';S.yo={id:data.id,name:data.nombre,duena:data.duena||S.mod};guarda.set('stencil-mail',session.user.email);S.real=S.rol=S.mod?'tatuadora':data.rol;if(!data.activo)return puerta('espera');
  ASSETS=fotos(SB);if(BIO.activa()&&!BIO.abierta())return BIO.bloquear();if(BIO.hay&&!BIO.activa()&&!guarda.get('stencil-bio-no')&&!entrar.ya)return puerta('ofrece');sigue()}
async function otroCodigo(b){b.disabled=true;setTimeout(()=>b.disabled=false,60000);const{error}=await(b.dataset.v?SB.auth.resetPasswordForEmail(puerta.mail,{redirectTo:LINK}):SB.auth.resend({type:'signup',email:puerta.mail}));toast(error?ERR[error.code]||'No se pudo mandar. Probá de nuevo.':'Te mandamos otro código')}
function verClave(b){const i=$('#p-clave'),v=i.type==='password';i.type=v?'text':'password';b.textContent=v?'Ocultar':'Ver'}
async function salir(){if(!SB){$('#menu').open=false;return puerta('demo')}guarda.set('stencil-borrador',null);await AVI.apagar();try{sessionStorage.clear()}catch{}await SB.auth.signOut({scope:'local'}).catch(()=>{});location.reload()}
navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.ver&&porId(e.data.ver)&&!document.body.classList.contains('afuera'))abrir(e.data.ver)});
/* Link que recibe el cliente: entra sin usuario y solo puede completar su propio formulario, una vez */
const FORM=/^[0-9a-f]{32}$/.exec(new URLSearchParams(location.search).get('f')||'')?.[0];
async function formulario(){
  const{data,error}=await SB.rpc('formulario_ver',{clave:FORM});if(error||!data){puerta.msg='';return muestraPuerta(error?'<h2>No hay conexión</h2><button class="btn p" data-a="recargar">Probar de nuevo</button>':'<h2>Este formulario ya no está disponible</h2><p>Venció o ya lo enviaste. Escribinos por WhatsApp.</p>')}
  $('#pu').innerHTML='';abrirCli({p:data,publico:true,
    async subir(f){const id=`link-${FORM}-${crypto.randomUUID()}.jpg`,{error}=await SB.storage.from('fotos').upload(id,await achica(f,1600),{contentType:'image/jpeg'});if(error)throw error;return{id}},
    async enviar(datos){const{data,error}=await SB.rpc('formulario_enviar',{clave:FORM,datos});if(error)throw error;if(!data)throw Error('vencido');AVI.manda({formulario:FORM})}})}
(async()=>{
  const c=window.STENCIL||{};if(!c.url&&!c.clave)return puerta('demo');
  if(/^sb_secret_/.test(c.clave)){puerta.msg='En config.js está la clave secreta. Cambiala por la publishable y desactivá la secreta en Supabase, porque quedó a la vista.';return puerta('aviso')}
  try{SB=window.supabase.createClient(c.url.replace(/\/+$/,''),c.clave,{auth:{experimental:{passkey:true}}});let rec=false;BIO.hay=!!window.PublicKeyCredential&&(!IOS||APP)&&await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable().catch(()=>false);
    SB.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY'&&!$('#p-cod')){rec=true;setTimeout(()=>puerta('clave'),0)}if(ev==='SIGNED_OUT'&&entrar.ya)location.reload()});
    if(FORM)return formulario();await SB.auth.getSession();setTimeout(()=>{if(!rec)sesion().catch(()=>{puerta.msg='No hay conexión.';puerta('aviso')})},50)}
  catch{puerta.msg='Los datos de config.js no son correctos.';puerta('aviso')}
})();
}
