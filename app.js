const D=window.MUSEUM, app=document.getElementById('app');
const byId=Object.fromEntries(D.models.map(m=>[m.id,m]));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const url=p=>p.split('/').map(encodeURIComponent).join('/').replace(/%20/g,' ');
/* Addresses. Opened from disk the museum uses #/page/arg links. Online (GitHub Pages) every page has a
   real address such as /en/model/m12-911-carrera-rs-2-7/ so search engines can index it; links are
   written as #/… everywhere and rewritten here. English lives at the root, other languages under /xx/. */
const HOSTED=location.protocol!=='file:';
const BASE=new URL('.',document.baseURI).pathname;
const slug=s=>String(s).normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const langSeg=l=>l==='en'?'':l.toLowerCase()+'/';
function toPath(h,lang=LANG){
  const [,page='',arg='']=h.split('/'); let p='';
  if(page){p=page+'/';
    if(arg){let a=decodeURIComponent(arg), name='';
      if(page==='model')name=byId[a]?.name;
      else if(page==='engine'||page==='gearbox')name=window.PARTS?.find(x=>x.id===a)?.name;
      else if(page==='models')a=slug(a);
      const sl=name?slug(name):''; p+=a+(sl?'-'+sl:'')+'/';}}
  return BASE+langSeg(lang)+p;
}
/* the current page as #/page/arg; online it also takes the language from the address */
function curRoute(){
  if(!HOSTED||location.hash.startsWith('#/'))return location.hash;
  let rel=decodeURI(location.pathname); rel=rel.startsWith(BASE)?rel.slice(BASE.length):rel.replace(/^\//,'');
  const seg=rel.split('/').filter(x=>x&&x!=='index.html');
  const lc=Object.keys(LANGS).find(c=>c!=='en'&&c.toLowerCase()===seg[0]);
  LANG=lc?(seg.shift(),lc):'en';
  let [page='',arg='']=seg;
  if(['model','engine','gearbox'].includes(page))arg=arg.split('-')[0];
  if(page==='models'&&arg)arg=encodeURIComponent(FAMILIES.find(f=>slug(f)===arg)||'');
  return '#/'+page+(arg?'/'+arg:'');
}
function linkify(root){
  if(!HOSTED||!root.querySelectorAll)return;
  const fix=a=>{a.dataset.r=a.getAttribute('href');a.setAttribute('href',toPath(a.dataset.r))};
  if(root.matches('a[href^="#/"]'))fix(root);
  root.querySelectorAll('a[href^="#/"]').forEach(fix);
}

const FAMILIES=[...new Set(D.models.filter(m=>m.kind==='road').map(m=>m.family))];
const years=m=>m.kind!=='road'?tr(m.specs[0]?.[1]||''):`${m.start} – ${m.end||t('today')}`;

const blank=()=>`<span class="blank">${t('noImage')}</span>`;
const cover=m=>m.photos.find(p=>p.angle==='front')||m.photos.find(p=>!['interior','engine'].includes(p.angle))||m.photos[0];
const pic=m=>{const c=cover(m);return `<div class="pic">${c?`<img loading="lazy" src="${url(c.thumb)}" alt="${esc(tr(m.name))}">`:blank()}</div>`};
const tile=(href,img,title,sub)=>`<a class="tile" href="${href}">${img?`<img loading="lazy" src="${url(img)}" alt="">`:''}<div><h3 dir="auto">${esc(title)}</h3>${sub?`<p>${sub}</p>`:''}</div></a>`;
const card=m=>`<a class="card" href="#/model/${m.id}">${pic(m)}<div class="t"><h3 dir="auto">${esc(tr(m.name))}</h3><p>${esc(years(m))}${m.ps?` · <span class="ltr">${m.ps} PS</span>`:''}${m.photos.length?' · '+t('photos')(m.photos.length):''}</p></div></a>`;

/* home() lives in home.js */

const filt={q:'',family:'',decade:''};
function list(kind,title){
  const all=D.models.filter(m=>m.kind===kind);
  const decades=[...new Set(all.filter(m=>m.start).map(m=>Math.floor(m.start/10)*10))].sort();
  app.innerHTML=`<h1>${title}</h1><div class="tools"><input id="q" placeholder="${t('search')}" value="${esc(filt.q)}">
  ${kind==='road'?`<select id="fam"><option value="">${t('allFam')}</option>${FAMILIES.map(f=>`<option value="${esc(f)}" ${f===filt.family?'selected':''}>${esc(tr(f))}</option>`).join('')}</select>`:''}</div>
  <div class="chips">${['',...decades].map(d=>`<button class="chip ${String(d)===filt.decade?'on':''}" data-d="${d}">${d?t('decade')(d):t('allYears')}</button>`).join('')}</div>
  <p class="credit" id="count"></p><div id="story" class="story"></div><div class="grid" id="grid"></div>`;
  const draw=()=>{
    const q=filt.q.toLowerCase(), fam=kind==='road'?filt.family:'';
    const r=all.filter(m=>(!q||(m.name+' '+m.family+' '+m.gen+' '+tr(m.name)+' '+tr(m.family)).toLowerCase().includes(q))&&(!fam||m.family===fam)
      &&(!filt.decade||(m.start<=+filt.decade+9&&(kind!=='road'?m.start>=+filt.decade:(m.end||2026)>=+filt.decade))));
    app.querySelector('#grid').innerHTML=r.map(card).join('');
    app.querySelector('#count').textContent=t('count')(r.length);
    app.querySelector('#story').innerHTML=fam&&story(fam)?`<p>${esc(story(fam))}</p><br>`:'';
  };
  app.querySelector('#q').oninput=e=>{filt.q=e.target.value;draw()};
  const s=app.querySelector('#fam'); if(s)s.onchange=e=>{filt.family=e.target.value;draw()};
  app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{filt.decade=b.dataset.d;app.querySelectorAll('[data-d]').forEach(x=>x.classList.toggle('on',x===b));draw()});
  draw();
}

/* which palette eras apply to a model, by family and production years */
function palette(m){
  const a=m.start,b=m.end||2026,over=(x,y)=>a<=y&&b>=x;
  return D.colors.filter(c=>{const e=c.era;
    if(e.startsWith('356'))return m.family==='356';
    if(m.family==='356')return false;
    if(e.startsWith('911 / 912 کلاسیک'))return over(1964,1973);
    if(e.includes('دهه ۷۰'))return over(1969,1979);
    if(e.startsWith('911 / 924'))return over(1975,1991);
    if(e.startsWith('964'))return over(1990,1996);
    if(e.startsWith('996'))return over(1998,2011);
    if(e.startsWith('991'))return over(2012,2020);
    if(e.startsWith('992'))return b>=2020&&!/Taycan|Electric/.test(m.family);
    if(e.startsWith('Taycan'))return /Taycan|Macan/.test(m.family)&&b>=2020;
    return true;});
}
const family=(hex)=>{ if(!hex)return null; const [r,g,b]=[0,2,4].map(i=>parseInt(hex.slice(i,i+2),16)/255);
  const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn,s=mx?d/mx:0;
  if(s<.2)return mx>.85?'white':mx<.2?'black':'silver';
  let h=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4; h*=60;
  return h<12||h>=345?'red':h<38?'orange':h<68?'yellow':h<170?'green':h<255?'blue':'pink';};
/* paints whose look does not follow from their hex */
const FIX={'Ivory':'white','Slate Grey':'silver','Ice Grey Metallic':'silver','Crayon (Chalk)':'silver','Gentian Blue Metallic':'blue','Frozen Blue Metallic':'blue','Frozen Berry Metallic':'pink','Provence':'pink','Volcano Grey Metallic':'silver','Jet Black Metallic':'black','Agate Grey Metallic':'silver','Seal Grey Metallic':'silver'};

function mediaCard(x){
  const meta=`<p>${esc(tr(x.type))}${x.year?' · '+x.year:''}</p>`;
  if(x.type==='یوتیوب')return `<a class="card media" href="${x.url}" target="_blank" rel="noopener"><div class="pic"><img loading="lazy" src="https://i.ytimg.com/vi/${x.vid}/hqdefault.jpg" alt=""></div><div class="t"><h3 dir="auto">${esc(x.title)}</h3><p>▶ ${t('youtube')} · ${t('channel')} <bdi>${esc(x.channel)}</bdi> <span class="badge">${t(x.official?'official':'unofficial')}</span></p></div></a>`;
  if(x.embed)return `<div class="card media"><iframe loading="lazy" src="${x.embed}" title="${esc(x.title)}" allow="fullscreen" allowfullscreen></iframe><div class="t"><h3 dir="auto">${esc(x.title)}</h3>${meta}</div></div>`;
  if(x.files[0].endsWith('.mp4'))return `<div class="card media"><video controls preload="none" src="${url(x.files[0])}"></video><div class="t"><h3 dir="auto">${esc(x.title)}</h3>${meta}</div></div>`;
  return `<button class="card media" style="border:0;font:inherit;cursor:pointer;text-align:start;padding:0;color:inherit" data-media="${D.media.indexOf(x)}"><div class="pic">${x.thumb?`<img loading="lazy" src="${url(x.thumb)}" alt="">`:'PDF'}</div><div class="t"><h3 dir="auto">${esc(x.title)}</h3>${meta}<p>${x.files.length>1?t('pages')(x.files.length):''}</p></div></button>`;
}
function bindMedia(){app.querySelectorAll('[data-media]').forEach(b=>b.onclick=()=>{const x=D.media[b.dataset.media];
  if(x.files[0].endsWith('.pdf'))window.open(url(x.files[0]),'_blank');
  else lightbox(x.files.map(f=>({src:f,caption:`${esc(x.title)} · <a href="${x.source}" target="_blank" rel="noopener">${t('source')}</a><br>${lg('ads')}`})),0)})}

const credit=p=>`${esc(p.title.replace(/\.\w+$/,''))} — ${t('photographer')}: ${esc(p.artist)} · ${esc(p.license)} · <a href="${p.page}" target="_blank" rel="noopener">${t('source')}</a><br>${lg('photos')}`;
function model(id){
  const m=byId[id]; if(!m)return home();
  const sib=D.models.filter(x=>x.kind===m.kind&&x.family===m.family), i=sib.indexOf(m);
  const back=m.kind==='road'?['#/models/'+encodeURIComponent(m.family),tr(m.family)]:m.kind==='race'?['#/racing',t('racing')]:['#/concepts',t('concepts')];
  const angles=[...new Set(m.photos.map(p=>p.angle))];
  const med=D.media.filter(x=>x.models.includes(m.id));
  const cols=m.kind==='road'?palette(m):[];
  const fig=[[m.ps,t('ps')],[m.acc,t('acc')],[m.vmax,t('vmax')]].filter(f=>f[0]);
  app.innerHTML=`<p class="crumbs"><a href="${back[0]}">${isRTL()?'→':'←'} <bdi>${esc(back[1])}</bdi></a></p><h1 dir="auto">${esc(tr(m.name))}</h1>
  <div class="titlebar"><p class="lead">${esc(years(m))}${m.gen?' · '+esc(tr(m.gen)):''}${m.note?' · '+esc(tr(m.note)):''}</p>${shareButton()}</div>
  <div class="stage" id="stage"></div><p class="credit" id="cred"></p>
  <div class="chips" id="angles"></div><div class="strip" id="strip"></div>
  ${fig.length?`<div class="figures">${fig.map(f=>`<div><b>${esc(f[0])}</b><span>${f[1]}</span></div>`).join('')}</div>`:''}
  <h2>${t('specs')}</h2><dl>${m.specs.map(([k,v])=>`<div><dt>${tr(k)}</dt><dd><bdi>${esc(tr(v))}</bdi></dd></div>`).join('')}</dl>
  ${cols.length?`<h2>${t('colors')}</h2><div class="config"><div class="paint" id="paint"></div><div><div class="swatches">${cols.map((c,k)=>`<button class="sw ${c.hex?'':'pts'}" data-c="${k}" style="${c.hex?'background:#'+c.hex:''}" title="${esc(c.name)}" aria-label="${esc(c.name)}"></button>`).join('')}</div><div id="cinfo" style="margin-top:20px"></div></div></div>
  <p class="credit">${t('colorNote')}</p>`:''}
  ${story(m.family)?`<h2>${t('story')(`<bdi>${esc(tr(m.family))}</bdi>`)}</h2><p class="story">${esc(story(m.family))}</p>`:''}
  <h2>${t('media')}</h2>${med.length?`<div class="grid">${med.map(mediaCard).join('')}</div>`:`<p class="lead">${t('noMedia')}</p>`}
  <div class="chips pager">${i>0?`<a class="chip" href="#/model/${sib[i-1].id}">${isRTL()?'→':'←'} <bdi>${esc(tr(sib[i-1].name))}</bdi></a>`:'<span></span>'}${i<sib.length-1?`<a class="chip" href="#/model/${sib[i+1].id}"><bdi>${esc(tr(sib[i+1].name))}</bdi> ${isRTL()?'←':'→'}</a>`:''}</div>`;
  bindShare(app,`${SEO_UI[LANG]?.brand||'Porsche'} ${tr(m.name)} (${years(m)})`);
  bindMedia();

  let angle='', cur=0;
  const shown=()=>m.photos.filter(p=>!angle||p.angle===angle);
  const gallery=()=>{
    const l=shown(), p=l[cur];
    app.querySelector('#stage').innerHTML=p?`<img src="${url(p.src)}" alt="${esc(tr(m.name))}">${posterButton()}`:blank();
    app.querySelector('#cred').innerHTML=p?credit(p):t('noPhoto');
    app.querySelector('#strip').innerHTML=l.length>1?l.map((x,k)=>`<button class="${k===cur?'on':''}" data-k="${k}"><img loading="lazy" src="${url(x.thumb)}" alt=""></button>`).join(''):'';
    app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{cur=+b.dataset.k;gallery()});
    if(p)app.querySelector('#stage .pbtn').onclick=()=>openPoster(m,p);
    const im=app.querySelector('#stage img'); if(im)im.onclick=()=>lightbox(l.map(x=>({src:x.src,caption:credit(x),poster:()=>openPoster(m,x)})),cur);
  };
  if(angles.length>1){
    app.querySelector('#angles').innerHTML=['',...angles].map(a=>`<button class="chip ${a===''?'on':''}" data-a="${a}">${a?t('angle')[a]:t('allAngles')}</button>`).join('');
    app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{angle=b.dataset.a;cur=0;app.querySelectorAll('[data-a]').forEach(x=>x.classList.toggle('on',x===b));gallery()});
  }
  gallery();

  if(cols.length){
    let mode='', custom='#7a1f2b';
    const choose=k=>{
      const c=cols[k], fam=FIX[c.name]||family(c.hex), hex=c.hex?'#'+c.hex:custom;
      app.querySelectorAll('[data-c]').forEach(b=>b.classList.toggle('on',+b.dataset.c===k));
      const hits=m.photos.filter(p=>p.color&&p.color===fam);
      const view=!m.studio?'photo':!hits.length?'studio':mode||'photo';
      const paint=app.querySelector('#paint');
      const tabs=m.studio&&hits.length?`<div class="chips">${['photo','studio'].map(v=>`<button class="chip ${v===view?'on':''}" data-v="${v}">${t(v==='photo'?'realPhoto':'studio')}</button>`).join('')}</div>`:'';
      if(view==='studio'){
        paint.innerHTML=`<canvas class="shot" width="1200" height="750" role="img" aria-label="${esc(tr(m.name))} – ${esc(c.name)}"></canvas>${tabs}
          ${c.hex?'':`<label class="chip">${t('custom')} <input type="color" id="pick" value="${custom}"></label>`}
          <p class="credit">${t('studioNote')} <a href="${m.studio.page}" target="_blank" rel="noopener">${esc(m.studio.title.replace(/\.\w+$/,''))}</a> — ${esc(m.studio.artist)} · ${esc(m.studio.license)}</p>`;
        const cv=paint.querySelector('canvas'); studio(m.studio.id,cv,hex);
        const pk=paint.querySelector('#pick'); if(pk)pk.oninput=()=>{custom=pk.value;studio(m.studio.id,cv,custom)};
      }else if(hits.length){
        paint.innerHTML=`<img class="shot" src="${url(hits[0].src)}" alt=""><div class="chips">${hits.length>1?hits.map((p,j)=>`<button class="chip ${j?'':'on'}" data-h="${j}">${t('photoN')(j+1)}</button>`).join(''):''}</div>${tabs}`;
        paint.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{paint.querySelector('.shot').src=url(hits[+b.dataset.h].src);paint.querySelectorAll('[data-h]').forEach(x=>x.classList.toggle('on',x===b))});
      }else paint.innerHTML=`<div class="chipcard" style="background:${hex}"></div><p class="credit">${t('noColor')}</p>`;
      paint.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{mode=b.dataset.v;choose(k)});
      app.querySelector('#cinfo').innerHTML=`<h3 dir="auto">${esc(c.name)}</h3><p class="credit">${esc(tr(c.type))} · ${esc(tr(c.era))}${hits.length?`<br>${t('similar')(hits.length,t('color')[fam])}`:''}</p>`;
    };
    app.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>choose(+b.dataset.c));
    choose(Math.max(0,cols.findIndex(c=>m.photos.some(p=>p.color===(FIX[c.name]||family(c.hex))))));
  }
}

/* Studio view: a cut-out of a real photo, with only the paint recoloured.
   Each model's image and paint mask load as a small script, so it also works from a local file. */
const studioCache={};
function loadStudio(id){
  return studioCache[id]||(studioCache[id]=new Promise((ok,fail)=>{
    const sc=document.createElement('script'); sc.src='studio/'+id+'.js'; sc.onerror=fail;
    sc.onload=async()=>{
      const d=window.STUDIO[id];
      const pixels=async src=>{const i=new Image();i.src=src;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const x=c.getContext('2d');x.drawImage(i,0,0);return x.getImageData(0,0,c.width,c.height)};
      ok({img:await pixels(d.img),mask:(await pixels(d.mask)).data,ref:Math.min(Math.max(d.ref,40),215)});
    };
    document.head.appendChild(sc);
  }));
}
async function studio(id,canvas,hex){
  canvas.dataset.want=hex;
  const d=await loadStudio(id);
  if(canvas.dataset.want!==hex)return;
  const T=[1,3,5].map(i=>Math.max(parseInt(hex.slice(i,i+2),16),16));
  const light=(T[0]*.3+T[1]*.59+T[2]*.11)>170, src=d.img.data, out=new ImageData(new Uint8ClampedArray(src),d.img.width,d.img.height), o=out.data;
  const lut=[0,1,2].map(ch=>Float32Array.from({length:256},(_,L)=>L<=d.ref?T[ch]*Math.pow(L/d.ref,light?.55:.9):T[ch]+(255-T[ch])*Math.pow((L-d.ref)/(255-d.ref),1.3)*.9));
  for(let i=0;i<o.length;i+=4){
    const a=d.mask[i]/255; if(!a)continue;
    const L=Math.round(src[i]*.3+src[i+1]*.59+src[i+2]*.11);
    for(let ch=0;ch<3;ch++)o[i+ch]=src[i+ch]*(1-a)+lut[ch][L]*a;
  }
  canvas.width=out.width;canvas.height=out.height;canvas.getContext('2d').putImageData(out,0,0);
}

let mtype='';
function adsPage(){
  const types=[...new Set(D.media.map(x=>x.type))];
  app.innerHTML=`<h1>${t('adsTitle')}</h1><p class="lead">${t('adsLead')}</p><p class="legal">${lg('ads')}</p><div class="chips">${['',...types].map(ty=>`<button class="chip ${ty===mtype?'on':''}" data-t="${ty}">${ty?tr(ty):t('all')}</button>`).join('')}</div><div class="grid">${D.media.filter(x=>!mtype||x.type===mtype).map(mediaCard).join('')}</div>`;
  app.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{mtype=b.dataset.t;adsPage()});
  bindMedia();
}
function about(){
  app.innerHTML=`<h1>${t('meTitle')}</h1><section class="me">
  <div class="story">${t('meText').map((p,i)=>`<p class="${i?'':'big'}">${p}</p>`).join('')}</div></section>
  <h2>${t('aboutTitle')}</h2><p class="story">${t('aboutText')}</p>
  <h2 id="copyright">${lg('aboutT')}</h2><div class="story legal-full">${lg('about').map(p=>`<p>${p}</p>`).join('')}<p><a href="https://github.com/aminsajedii/porsche-digital-museum/issues" target="_blank" rel="noopener" dir="ltr">GitHub Issues ↗</a></p></div>`;
}

let box={list:[],i:0};
const bx=document.getElementById('box');
function show(){const x=box.list[box.i];bx.querySelector('img').src=url(x.src);bx.querySelector('figcaption').innerHTML=`<span class="credit">${x.caption} · ${box.i+1}/${box.list.length}</span>${x.poster?`<br>${posterButton()}`:''}`;const b=bx.querySelector('figcaption button');if(b)b.onclick=x.poster}
function lightbox(list,i){box={list,i};bx.hidden=false;show()}
const step=d=>{box.i=(box.i+d+box.list.length)%box.list.length;show()};
bx.querySelector('.x').onclick=()=>bx.hidden=true;
bx.querySelector('.next').onclick=()=>step(1);
bx.querySelector('.prev').onclick=()=>step(-1);
addEventListener('keydown',e=>{if(bx.hidden)return;if(e.key==='Escape')bx.hidden=true;const f=isRTL()?1:-1;if(e.key==='ArrowLeft')step(f);if(e.key==='ArrowRight')step(-f)});

function route(){
  const was=LANG, [,page='',arg='']=curRoute().split('/');
  if(LANG!==was)applyLang();
  bx.hidden=true; menu(false);
  const sect={engine:'engines',gearbox:'gearboxes',model:''}[page]??page;
  document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',(a.dataset.r||a.getAttribute('href'))==='#/'+sect));
  if(page==='models'){if(arg){filt.family=decodeURIComponent(arg);filt.q='';filt.decade=''}list('road',t('models'))}
  else if(page==='racing'){filt.q='';filt.decade='';list('race',t('raceTitle'))}
  else if(page==='concepts'){filt.q='';filt.decade='';list('concept',t('conceptTitle'))}
  else if(page==='model')model(arg);
  else if(page==='ads')adsPage();
  else if(page==='timeline')timeline();
  else if(page==='engines')partsPage('engine');
  else if(page==='engine')partPage('engine',arg);
  else if(page==='gearboxes')partsPage('gearbox');
  else if(page==='gearbox')partPage('gearbox',arg);
  else if(page==='about')about();
  else home();
  window.seo?.(page,decodeURIComponent(arg));
  scrollTo(0,0);
}
const story=f=>(LANG==='fa'?window.STORIES:LANG==='en'?STORIES_EN:EXTRA_STORIES[LANG])[f];
function applyLang(){
  const h=document.documentElement; h.lang=LANG; h.dir=LANGS[LANG].dir;
  document.title=t('title');
  document.querySelectorAll('[data-i]').forEach(e=>e.textContent=e.dataset.i==='footer'?lg('footer'):e.dataset.i==='engines'?pu('engines'):e.dataset.i==='timeline'?tl('title'):t(e.dataset.i));
  document.getElementById('lang').value=LANG;
  bx.querySelector('.prev').textContent=isRTL()?'›':'‹';
  bx.querySelector('.next').textContent=isRTL()?'‹':'›';
  mbtn.setAttribute('aria-label',LANG==='fa'?'منو':LANG==='ar'?'القائمة':'Menu');
  document.querySelectorAll('a[data-r]').forEach(a=>a.setAttribute('href',toPath(a.dataset.r)));
  for(const k of ['close','prev','next'])bx.querySelector(k==='close'?'.x':'.'+k).setAttribute('aria-label',t(k));
}
/* phone menu */
const head=document.querySelector('header'), mbtn=head.querySelector('.menu');
function menu(open){head.classList.toggle('open',open);mbtn.setAttribute('aria-expanded',open);document.documentElement.classList.toggle('lock',open)}
mbtn.onclick=()=>menu(!head.classList.contains('open'));
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const sel=document.getElementById('lang');
sel.innerHTML=Object.entries(LANGS).map(([c,l])=>`<option value="${c}">${l.name}</option>`).join('');
sel.onchange=()=>{const r=curRoute();LANG=sel.value;localStorage.setItem('lang',LANG);const y=scrollY;
  if(HOSTED)history.pushState(null,'',toPath(r));
  applyLang();route();scrollTo(0,y)};
addEventListener('hashchange',()=>{if(HOSTED&&location.hash.startsWith('#/'))history.replaceState(null,'',toPath(location.hash));route()});
if(HOSTED){
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(linkify))).observe(document.body,{childList:true,subtree:true});
  linkify(document.body);
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[data-r]');
    if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault(); if(a.href!==location.href)history.pushState(null,'',a.href); route();
  });
  addEventListener('popstate',route);
}
/* ?lang=en opens the museum in English */
const q=new URLSearchParams(location.search).get('lang');
if(HOSTED){
  const saved=LANG;
  if(location.hash.startsWith('#/'))history.replaceState(null,'',toPath(location.hash,LANGS[q]?q:'en'));
  else if(LANGS[q])history.replaceState(null,'',toPath(curRoute(),q));
  curRoute();
  // the bare home address follows the visitor's last language; search engines see English there
  if(LANG==='en'&&location.pathname===BASE&&!LANGS[q]&&saved!=='en'&&LANGS[saved]){LANG=saved;history.replaceState(null,'',toPath('#/'))}
}else if(LANGS[q])LANG=q;
if(!LANGS[LANG])LANG='en';
document.querySelectorAll('img.wm').forEach(i=>i.src=window.WORDMARK);
applyLang(); route();
