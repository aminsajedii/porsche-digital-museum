/* Poster maker: a photo + model name + Porsche wordmark in three designs, downloadable as PNG or PDF. */
(()=>{
const TEXT={
  fa:{make:'ساخت پوستر',title:'پوستر',style:'طرح',s:['استودیو','شب','کلاسیک'],crestH:'نشان',png:'دانلود تصویر (PNG)',pdf:'دانلود PDF',crest:'افزودن نشان از کامپیوتر',nocrest:'حذف نشان',wait:'در حال ساخت پوستر…',fail:'ساخت پوستر ممکن نشد.',size:'A4 · ۲۰۰۰ × ۲۸۲۸ پیکسل'},
  en:{make:'Make poster',title:'Poster',style:'Design',s:['Studio','Night','Heritage'],crestH:'Crest',png:'Download image (PNG)',pdf:'Download PDF',crest:'Add a crest from your computer',nocrest:'Remove crest',wait:'Making the poster…',fail:'The poster could not be made.',size:'A4 · 2000 × 2828 px'},
  es:{make:'Crear póster',title:'Póster',style:'Diseño',s:['Estudio','Noche','Clásico'],crestH:'Escudo',png:'Descargar imagen (PNG)',pdf:'Descargar PDF',crest:'Añadir un escudo desde tu ordenador',nocrest:'Quitar escudo',wait:'Creando el póster…',fail:'No se pudo crear el póster.',size:'A4 · 2000 × 2828 px'},
  'es-MX':{make:'Crear póster',title:'Póster',style:'Diseño',s:['Estudio','Noche','Clásico'],crestH:'Escudo',png:'Descargar imagen (PNG)',pdf:'Descargar PDF',crest:'Agregar un escudo desde tu computadora',nocrest:'Quitar escudo',wait:'Creando el póster…',fail:'No se pudo crear el póster.',size:'A4 · 2000 × 2828 px'},
  fr:{make:'Créer une affiche',title:'Affiche',style:'Design',s:['Studio','Nuit','Héritage'],crestH:'Écusson',png:'Télécharger l’image (PNG)',pdf:'Télécharger le PDF',crest:'Ajouter un écusson depuis votre ordinateur',nocrest:'Retirer l’écusson',wait:'Création de l’affiche…',fail:'Impossible de créer l’affiche.',size:'A4 · 2000 × 2828 px'},
  de:{make:'Poster erstellen',title:'Poster',style:'Design',s:['Studio','Nacht','Klassik'],crestH:'Wappen',png:'Bild herunterladen (PNG)',pdf:'PDF herunterladen',crest:'Wappen vom Computer hinzufügen',nocrest:'Wappen entfernen',wait:'Poster wird erstellt…',fail:'Das Poster konnte nicht erstellt werden.',size:'A4 · 2000 × 2828 px'},
  fi:{make:'Tee juliste',title:'Juliste',style:'Tyyli',s:['Studio','Yö','Klassikko'],crestH:'Vaakuna',png:'Lataa kuva (PNG)',pdf:'Lataa PDF',crest:'Lisää vaakuna tietokoneelta',nocrest:'Poista vaakuna',wait:'Julistetta tehdään…',fail:'Julistetta ei voitu tehdä.',size:'A4 · 2000 × 2828 px'},
  ar:{make:'إنشاء ملصق',title:'ملصق',style:'التصميم',s:['استوديو','ليلي','كلاسيكي'],crestH:'الشعار',png:'تنزيل الصورة (PNG)',pdf:'تنزيل PDF',crest:'إضافة شعار من جهازك',nocrest:'إزالة الشعار',wait:'جارٍ إنشاء الملصق…',fail:'تعذّر إنشاء الملصق.',size:'A4 · 2000 × 2828 بكسل'}
};
const T=k=>(TEXT[LANG]||TEXT.en)[k];
const W=2000,H=2828,M=130;
/* printed at the foot of every poster, so a shared poster leads back to the museum */
const SITE_URL='aminsajedii.github.io/porsche-digital-museum';
const SANS='"Porsche Next","Helvetica Neue",Vazirmatn,"SF Arabic",Arial,Tahoma,sans-serif';
const COND='"Porsche Next","Arial Narrow","Helvetica Neue",Vazirmatn,"SF Arabic",Arial,sans-serif';
const ICON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="3" width="14" height="18"/><path d="M8 13l3-3 3 3 2-2"/><path d="M8 17h8"/></svg>';
const DOWN='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 4v11m-5-5l5 5 5-5M5 20h14"/></svg>';
/* keeps Latin names and year ranges in their own order inside right-to-left text */
const iso=s=>'⁨'+s+'⁩';
const latin=s=>/^[\u0000-ɏ -⁯]*$/.test(s);
const key=p=>p.thumb.split('/').pop().replace(/\.\w+$/,'');
const script=src=>new Promise((ok,fail)=>{const s=document.createElement('script');s.src=src;s.onload=()=>{s.remove();ok()};s.onerror=fail;document.head.appendChild(s)});
const image=async src=>{const i=new Image();i.src=src;await i.decode();return i};
const store={get:k=>{try{return localStorage.getItem(k)}catch{return null}},set:(k,v)=>{try{v?localStorage.setItem(k,v):localStorage.removeItem(k)}catch{}}};

/* ---------- drawing helpers ---------- */
function text(x,s,px,py,o){
  let {size,weight=400,color,font=SANS,align='center',max=W-2*M,track=0,upper=false}=o;
  s=String(s); if(upper&&latin(s))s=s.toUpperCase();
  x.fillStyle=color;x.textAlign=align;
  if('letterSpacing' in x)x.letterSpacing=(track&&latin(s)?track:0)+'px';
  for(;;){x.font=`${weight} ${size}px ${font}`;if(x.measureText(s).width<=max||size<=22)break;size-=2}
  x.fillText(iso(s),px,py,max);
  if('letterSpacing' in x)x.letterSpacing='0px';
  return size;
}
function tinted(img,w,h,color){
  const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);const g=c.getContext('2d');
  g.drawImage(img,0,0,w,h);g.globalCompositeOperation='source-in';g.fillStyle=color;g.fillRect(0,0,c.width,c.height);return c;
}
const MARK_R=96.377953/921.25983;
const wordmark=(x,a,left,top,w,color)=>x.drawImage(tinted(a.mark,w,w*MARK_R,color),left,top);
function crest(x,a,cx,top,h){ if(!a.crest)return 0; const w=Math.min(h*a.crest.width/a.crest.height,h*1.8),ch=w*a.crest.height/a.crest.width;x.drawImage(a.crest,cx-w/2,top,w,ch);return ch; }
/* photo filling a frame of the given width; the height follows the photo within limits */
function place(x,photo,fx,fy,fw,minH,maxH){
  const h=Math.max(Math.min(minH,maxH),Math.min(maxH,fw*photo.height/photo.width));
  const s=Math.max(fw/photo.width,h/photo.height), sw=fw/s, sh=h/s;
  x.drawImage(photo,(photo.width-sw)/2,(photo.height-sh)/2,sw,sh,fx,fy,fw,h);return h;
}
const frameH=(photo,fw,minH,maxH)=>Math.max(Math.min(minH,maxH),Math.min(maxH,fw*photo.height/photo.width));
function specs(x,figs,y,o){
  const n=figs.length, col=(W-2*M)/n;
  figs.forEach((f,i)=>{
    const k=o.rtl?n-1-i:i;
    let px,align;
    if(o.center){px=M+col*k+col/2;align='center'}
    else if(o.rtl){px=W-M-col*i-(i?48:0);align='right'}
    else{px=M+col*i+(i?48:0);align='left'}
    if(i&&o.rule){x.fillStyle=o.rule;const lx=o.center?M+col*i:o.rtl?W-M-col*i:M+col*i;x.fillRect(lx-1,y-96,2,150)}
    text(x,f[0],px,y,{size:96,weight:o.weight||300,color:o.ink,font:o.font,align,max:col-70});
    text(x,f[1],px,y+58,{size:30,color:o.mute,align,max:col-70,track:o.track||0,upper:o.upper});
  });
}
const info=(m,p)=>{
  const fam=tr(m.family||''), gen=m.gen?tr(m.gen):'';
  return {name:tr(m.name), label:[fam,gen!==fam?gen:''].filter(Boolean).join('  ·  '), years:years(m),
    figs:[[m.ps,t('ps')],[m.acc,t('acc')],[m.vmax,t('vmax')]].filter(f=>f[0]),
    credit:`${t('photographer')}: ${iso(p.artist+' · '+p.license)}`};
};

/* ---------- the three designs ---------- */
const DESIGNS=[
function studio(x,a,d,rtl){
  const ink='#010205',mute='#6b6d70',line='#d8d8db',S=rtl?W-M:M,E=rtl?M:W-M,sa=rtl?'right':'left',ea=rtl?'left':'right';
  x.fillStyle='#fff';x.fillRect(0,0,W,H);
  let top=130; const ch=crest(x,a,W/2,100,170); if(ch)top=100+ch+50;
  wordmark(x,a,(W-560)/2,top,560,ink); top+=560*MARK_R;
  const nameY=d.figs.length?H-480:H-210, textTop=nameY-300;
  const zone=[top+90,textTop-70], ph=frameH(a.photo,W-2*M,900,zone[1]-zone[0]);
  place(x,a.photo,M,zone[0]+(zone[1]-zone[0]-ph)/2,W-2*M,900,zone[1]-zone[0]);
  x.fillStyle='#d5001c';x.fillRect(rtl?W-M-96:M,nameY-262,96,8);
  text(x,d.label,S,nameY-176,{size:36,color:mute,align:sa,track:5,upper:true,max:1100});
  text(x,d.years,E,nameY-176,{size:36,color:mute,align:ea,max:560});
  text(x,d.name,S,nameY,{size:150,weight:300,color:ink,align:sa});
  if(d.figs.length){x.fillStyle=line;x.fillRect(M,H-400,W-2*M,2);specs(x,d.figs,H-258,{rtl,ink,mute,rule:line});x.fillStyle=line;x.fillRect(M,H-150,W-2*M,2)}
  text(x,d.credit,S,H-84,{size:26,color:'#9a9ca0',align:sa,max:1060});
  text(x,SITE_URL,E,H-84,{size:26,color:mute,align:ea,max:700});
},
function night(x,a,d,rtl){
  const bg='#0e0e12',ink='#fbfcff',mute='#afb0b3',line='#3a3b40';
  x.fillStyle=bg;x.fillRect(0,0,W,H);
  const nameY=d.figs.length?H-520:H-250, zone=[330,nameY-230];
  const ph=frameH(a.photo,W,1100,zone[1]-zone[0]), py=zone[0]+(zone[1]-zone[0]-ph)/2;
  place(x,a.photo,0,py,W,1100,zone[1]-zone[0]);
  for(const [y0,y1] of [[py-2,py+340],[py+ph+2,py+ph-460]]){const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,bg);g.addColorStop(1,'rgba(14,14,18,0)');x.fillStyle=g;x.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0))}
  let top=140; const ch=crest(x,a,W/2,90,170); if(ch)top=90+ch+44;
  wordmark(x,a,(W-640)/2,top,640,ink);
  text(x,[d.label,d.years].filter(Boolean).join('  ·  '),W/2,nameY-170,{size:36,color:mute,track:6,upper:true});
  text(x,d.name,W/2,nameY,{size:156,weight:200,color:ink});
  x.fillStyle='#d5001c';x.fillRect(W/2-48,nameY+70,96,6);
  if(d.figs.length)specs(x,d.figs,H-270,{rtl,ink,mute,center:true,rule:line,weight:200});
  text(x,d.credit,W/2,H-118,{size:26,color:'#6b6d70'});
  text(x,SITE_URL,W/2,H-68,{size:26,color:mute});
},
function heritage(x,a,d,rtl){
  const paper='#efe9dc',ink='#1a1a1a',mute='#5e5a52',S=rtl?W-M:M,E=rtl?M:W-M,sa=rtl?'right':'left',ea=rtl?'left':'right';
  const accent={red:'#d5001c',orange:'#d9601a',yellow:'#e0a800',green:'#1f5b3a',blue:'#1c3f7a',pink:'#b0286a'}[a.color]||'#d5001c';
  x.fillStyle=paper;x.fillRect(0,0,W,H);
  const token=d.name.split(/[\s\/(]/)[0]||d.name;
  x.font=`700 1000px ${COND}`; const mt=x.measureText(token);
  const size=Math.min(900,1000*(W-2*M)/mt.width), asc=(mt.actualBoundingBoxAscent||720)*size/1000;
  const fw=W-2*M, ph=frameH(a.photo,fw,900,1350), below=d.figs.length?760:520;
  const used=asc*.72+ph+below, y0=Math.max(120,(H-260-used)/2+40);
  x.fillStyle=accent;x.textAlign='center';x.font=`700 ${size}px ${COND}`;x.fillText(token,W/2,y0+asc,fw);
  const py=y0+asc*.72; place(x,a.photo,M,py,fw,900,1350);
  let y=py+ph+60;
  x.fillStyle=accent;x.fillRect(M,y,fw,16);x.fillStyle=ink;x.fillRect(M,y+28,fw,4);
  y+=190;
  text(x,d.name,S,y,{size:128,weight:700,color:ink,font:COND,align:sa,upper:true,max:fw-520});
  text(x,d.years,E,y,{size:56,weight:700,color:accent,font:COND,align:ea,max:480});
  text(x,d.label,S,y+70,{size:34,color:mute,align:sa,track:6,upper:true});
  if(d.figs.length)specs(x,d.figs,y+250,{rtl,ink,mute,font:COND,weight:700,track:3,upper:true});
  const cw=a.crest?Math.min(150*a.crest.width/a.crest.height,260):0;
  if(a.crest)x.drawImage(a.crest,rtl?W-M-cw:M,H-270,cw,cw*a.crest.height/a.crest.width);
  wordmark(x,a,rtl?W-M-520-(cw?cw+40:0):M+(cw?cw+40:0),H-190,520,ink);
  text(x,d.credit,E,H-140,{size:26,color:mute,align:ea,max:900});
  text(x,SITE_URL,E,H-92,{size:26,color:ink,align:ea,max:900});
}];

/* ---------- window ---------- */
const el=document.createElement('div');
el.id='poster';el.hidden=true;el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');
el.innerHTML=`<div class="sheet"><button class="x">✕</button>
  <div class="view"><p class="msg" role="status"></p><canvas width="${W}" height="${H}"></canvas></div>
  <aside><p class="eyebrow"></p><h2 dir="auto"></h2><p class="sub"></p>
    <h3 class="hs"></h3><div class="styles">${DESIGNS.map((_,i)=>`<button data-s="${i}"><canvas width="240" height="339"></canvas><span></span></button>`).join('')}</div>
    <h3 class="hc"></h3><label class="link add"><span></span><input type="file" accept="image/*" hidden></label><button class="link del"></button>
    <div class="actions"><button class="pds png">${DOWN}<span></span></button><button class="pds ghost pdf">${DOWN}<span></span></button><p class="size"></p></div>
  </aside></div>`;
document.body.appendChild(el);
const $=s=>el.querySelector(s), canvas=$('.view canvas'), close=()=>{el.hidden=true;job++;document.documentElement.style.overflow=''};
let current=null, job=0, assets=null, crestNow=store.get('crest'), style=Math.min(+store.get('posterStyle')||0,DESIGNS.length-1);

function render(i,target){
  const x=target.getContext('2d'),{m,p}=current,rtl=isRTL();
  x.textBaseline='alphabetic';x.direction=rtl?'rtl':'ltr';x.imageSmoothingQuality='high';
  DESIGNS[i](x,assets,info(m,p),rtl);
}
function paint(){
  render(style,canvas);
  el.querySelectorAll('[data-s]').forEach(b=>{const on=+b.dataset.s===style;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
}
function thumbs(){
  const tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;
  el.querySelectorAll('[data-s]').forEach(b=>{render(+b.dataset.s,tmp);const c=b.querySelector('canvas'),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(tmp,0,0,c.width,c.height)});
}
async function draw(){
  const id=++job,{p}=current;
  el.classList.add('busy');$('.msg').textContent=T('wait');$('.png').disabled=$('.pdf').disabled=true;
  try{
    const k=key(p);
    // online the photo itself can be drawn; from disk the browser only allows the bundled copy
    const src=HOSTED?url(p.src):(window.PD?.[k]||(await script('posterdata/'+k+'.js'),window.PD[k]));
    if(!window.WORDMARK)await script('wordmark.js');
    const [photo,mark,cr]=await Promise.all([image(src),image(window.WORDMARK),crestNow?image(crestNow).catch(()=>null):null]);
    if(id!==job)return;
    assets={photo,mark,crest:cr,color:p.color};
    paint();thumbs();
    $('.msg').textContent='';el.classList.remove('busy');$('.png').disabled=$('.pdf').disabled=false;
  }catch(e){console.error(e);if(id===job)$('.msg').textContent=T('fail');}
}

function save(blob,ext){
  const a=document.createElement('a'), name=current.m.name.replace(/[^A-Za-z0-9.()-]+/g,' ').trim()||'poster';
  a.href=URL.createObjectURL(blob);a.download=`Porsche ${name} poster.${ext}`;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),10000);
}
/* A one-page A4 PDF holding the poster as a JPEG — no library needed. */
function pdf(){
  const bin=atob(canvas.toDataURL('image/jpeg',.94).split(',')[1]);
  const jpg=Uint8Array.from(bin,c=>c.charCodeAt(0)), enc=new TextEncoder(), parts=[], at=[];
  let len=0;
  const put=v=>{const b=typeof v==='string'?enc.encode(v):v;parts.push(b);len+=b.length};
  const obj=(n,body)=>{at[n]=len;put(`${n} 0 obj\n`);body();put('\nendobj\n')};
  const pw=595.28,ph=841.89,cmd=`q ${pw} 0 0 ${ph} 0 0 cm /P Do Q`;
  put('%PDF-1.4\n');
  obj(1,()=>put('<</Type/Catalog/Pages 2 0 R>>'));
  obj(2,()=>put('<</Type/Pages/Kids[3 0 R]/Count 1>>'));
  obj(3,()=>put(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${pw} ${ph}]/Resources<</XObject<</P 4 0 R>>>>/Contents 5 0 R>>`));
  obj(4,()=>{put(`<</Type/XObject/Subtype/Image/Width ${W}/Height ${H}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${jpg.length}>>\nstream\n`);put(jpg);put('\nendstream')});
  obj(5,()=>put(`<</Length ${cmd.length}>>\nstream\n${cmd}\nendstream`));
  const xref=len;
  put('xref\n0 6\n0000000000 65535 f \n'+at.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join(''));
  put(`trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF`);
  return new Blob(parts,{type:'application/pdf'});
}

function labels(){
  const {m}=current;
  $('.eyebrow').textContent=T('title');$('aside h2').textContent=tr(m.name);$('.sub').textContent=years(m);
  $('.hs').textContent=T('style');$('.hc').textContent=T('crestH');
  el.querySelectorAll('[data-s] span').forEach((s,i)=>s.textContent=T('s')[i]);
  $('.png span').textContent=T('png');$('.pdf span').textContent=T('pdf');$('.add span').textContent=T('crest');
  $('.del').textContent=T('nocrest');$('.del').hidden=!crestNow;$('.add').hidden=!!crestNow;$('.size').textContent=T('size');
  $('.x').setAttribute('aria-label',t('close'));
}
$('.x').onclick=close;
el.onclick=e=>{if(e.target===el)close()};
el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{style=+b.dataset.s;store.set('posterStyle',String(style));if(assets)paint()});
$('.png').onclick=()=>canvas.toBlob(b=>save(b,'png'),'image/png');
$('.pdf').onclick=()=>save(pdf(),'pdf');
/* the chosen crest is kept in this browser only */
$('input').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{crestNow=r.result;store.set('crest',crestNow);labels();draw()};r.readAsDataURL(f);e.target.value=''};
$('.del').onclick=()=>{crestNow=null;store.set('crest',null);labels();draw()};
addEventListener('keydown',e=>{if(!el.hidden){if(e.key==='Escape')close();e.stopImmediatePropagation()}},true);
addEventListener('hashchange',close);

window.posterButton=()=>`<button class="pbtn">${ICON}<span>${T('make')}</span></button>`;
window.openPoster=(m,p)=>{current={m,p};assets=null;el.hidden=false;document.documentElement.style.overflow='hidden';labels();draw();$('.x').focus()};
})();
