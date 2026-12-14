/* Interactive timeline: one column per year, scrolling sideways on wide screens and down on phones. */
const TL_UI={
fa:{title:'خط زمان',lead:'تاریخ پورشه از ۱۹۳۱ تا امروز: مدل‌ها، پیروزی‌ها، موتورها و آگهی‌ها، سال به سال.',all:'همه',ms:'رویدادها',road:'مدل‌ها',race:'مسابقه',eng:'موتورها',ads:'آگهی‌ها',jump:'برو به دهه',hint:'بکشید یا اسکرول کنید',lm:'برنده لمان',more:n=>`و ${n} مورد دیگر`},
en:{title:'Timeline',lead:'Porsche history from 1931 to today: cars, victories, engines and advertising, year by year.',all:'All',ms:'Milestones',road:'Models',race:'Racing',eng:'Engines',ads:'Advertising',jump:'Jump to',hint:'Drag or scroll',lm:'Le Mans winner',more:n=>`and ${n} more`},
es:{title:'Cronología',lead:'La historia de Porsche desde 1931: coches, victorias, motores y publicidad, año a año.',all:'Todo',ms:'Hitos',road:'Modelos',race:'Competición',eng:'Motores',ads:'Publicidad',jump:'Ir a',hint:'Arrastra o desplaza',lm:'Ganador de Le Mans',more:n=>`y ${n} más`},
fr:{title:'Chronologie',lead:'L’histoire de Porsche depuis 1931 : voitures, victoires, moteurs et publicité, année après année.',all:'Tout',ms:'Jalons',road:'Modèles',race:'Course',eng:'Moteurs',ads:'Publicité',jump:'Aller à',hint:'Glissez ou faites défiler',lm:'Vainqueur au Mans',more:n=>`et ${n} de plus`},
de:{title:'Zeitleiste',lead:'Porsche-Geschichte seit 1931: Autos, Siege, Motoren und Werbung, Jahr für Jahr.',all:'Alle',ms:'Meilensteine',road:'Modelle',race:'Rennsport',eng:'Motoren',ads:'Werbung',jump:'Springen zu',hint:'Ziehen oder scrollen',lm:'Le-Mans-Sieger',more:n=>`und ${n} weitere`},
fi:{title:'Aikajana',lead:'Porschen historia vuodesta 1931: autot, voitot, moottorit ja mainonta vuosi vuodelta.',all:'Kaikki',ms:'Virstanpylväät',road:'Mallit',race:'Kilpa-autot',eng:'Moottorit',ads:'Mainonta',jump:'Siirry',hint:'Vedä tai vieritä',lm:'Le Mansin voittaja',more:n=>`ja ${n} muuta`},
ar:{title:'الخط الزمني',lead:'تاريخ بورشه منذ 1931: السيارات والانتصارات والمحركات والإعلانات، عامًا بعد عام.',all:'الكل',ms:'محطات',road:'الطرازات',race:'السباقات',eng:'المحركات',ads:'الإعلانات',jump:'انتقل إلى',hint:'اسحب أو مرّر',lm:'الفائز في لومان',more:n=>`و${n} أخرى`}
};
TL_UI['es-MX']=TL_UI.es;
const tl=k=>(TL_UI[LANG]||TL_UI.en)[k];

/* key moments; Le Mans overall wins are added below */
const MILESTONES=[
[1931,{fa:'فردیناند پورشه دفتر طراحی خود را در اشتوتگارت تأسیس می‌کند.',en:'Ferdinand Porsche opens his design office in Stuttgart.'}],
[1939,{fa:'Type 64، اجداد همهٔ پورشه‌ها، برای مسابقهٔ برلین–رم ساخته می‌شود.',en:'The Type 64, ancestor of every Porsche, is built for the Berlin–Rome race.'}],
[1948,{fa:'۳۵۶ «شمارهٔ ۱» رودستر در گموند اتریش ثبت می‌شود؛ اولین خودرو با نام پورشه.',en:'The 356 “No. 1” Roadster is registered in Gmünd, Austria — the first car to carry the Porsche name.'}],
[1950,{fa:'تولید به اشتوتگارت-تسوفن‌هاوزن برمی‌گردد.',en:'Production moves back to Stuttgart-Zuffenhausen.'}],
[1951,{fa:'اولین پیروزی کلاس در لمان با ۳۵۶ SL. فردیناند پورشه درمی‌گذرد.',en:'First class win at Le Mans with the 356 SL. Ferdinand Porsche dies.'}],
[1952,{fa:'نشان پورشه با اسب اشتوتگارت برای اولین بار روی خودروها می‌نشیند.',en:'The Porsche crest with the Stuttgart horse first appears on the cars.'}],
[1954,{fa:'پیروزی‌های کلاس در کاررا پانامریکانا؛ نام «کاررا» از این‌جا می‌آید.',en:'Class wins in the Carrera Panamericana give the world the “Carrera” name.'}],
[1956,{fa:'دهمین هزارمین پورشه ساخته می‌شود. اولین پیروزی کلی در تارگا فلوریو.',en:'The 10,000th Porsche is built. First overall Targa Florio win.'}],
[1962,{fa:'دن گرنی با ۸۰۴ گرندپری فرانسه را می‌برد؛ تنها پیروزی فرمول یک پورشه با شاسی خودش.',en:'Dan Gurney wins the French Grand Prix in the 804 — Porsche’s only F1 win with its own chassis.'}],
[1963,{fa:'۹۱۱ (با نام ۹۰۱) در نمایشگاه فرانکفورت معرفی می‌شود.',en:'The 911, first called 901, is unveiled at the Frankfurt motor show.'}],
[1969,{fa:'۹۱۷ معرفی می‌شود. پورشه قهرمان جهان سازندگان می‌شود.',en:'The 917 is revealed. Porsche wins the world championship for makes.'}],
[1972,{fa:'شرکت به سهامی عام تبدیل می‌شود و خانوادهٔ پورشه از مدیریت روزانه کنار می‌رود.',en:'The company becomes a public limited company; the Porsche family steps back from daily management.'}],
[1974,{fa:'۹۱۱ توربو معرفی می‌شود.',en:'The 911 Turbo is introduced.'}],
[1976,{fa:'۹۲۴ اولین پورشهٔ موتور جلو و آب‌خنک وارد بازار می‌شود.',en:'The 924, the first front-engined, water-cooled Porsche, goes on sale.'}],
[1978,{fa:'۹۲۸ خودروی سال اروپا می‌شود.',en:'The 928 is named European Car of the Year.'}],
[1984,{fa:'نیکی لائودا با موتور TAG-پورشه قهرمان فرمول یک می‌شود.',en:'Niki Lauda wins the Formula One title with the TAG-Porsche engine.'}],
[1986,{fa:'۹۵۹ رالی پاریس–داکار را می‌برد.',en:'The 959 wins the Paris–Dakar rally.'}],
[1993,{fa:'بحران مالی؛ کانسپت باکستر در دیترویت مسیر نجات را نشان می‌دهد.',en:'Financial crisis; the Boxster concept in Detroit shows the way out.'}],
[1996,{fa:'باکستر و یک‌میلیونمین پورشه.',en:'The Boxster arrives, and the one-millionth Porsche is built.'}],
[1998,{fa:'آخرین ۹۱۱ هواخنک از خط تولید خارج می‌شود. فری پورشه درمی‌گذرد.',en:'The last air-cooled 911 leaves the line. Ferry Porsche dies.'}],
[2002,{fa:'کاین، اولین شاسی‌بلند پورشه.',en:'The Cayenne, Porsche’s first SUV.'}],
[2009,{fa:'پانامرا، اولین سدان چهار درِ پورشه.',en:'The Panamera, Porsche’s first four-door saloon.'}],
[2013,{fa:'۹۱۸ اسپایدر هیبریدی؛ ۵۰ سالگی ۹۱۱.',en:'The hybrid 918 Spyder; the 911 turns 50.'}],
[2017,{fa:'یک‌میلیونمین ۹۱۱ ساخته می‌شود.',en:'The one-millionth 911 is built.'}],
[2019,{fa:'تایکان، اولین پورشهٔ تمام‌برقی.',en:'The Taycan, the first all-electric Porsche.'}],
[2023,{fa:'۷۵ سالگی خودروهای اسپرت پورشه.',en:'75 years of Porsche sports cars.'}],
[2024,{fa:'۹۶۳ قهرمانی رانندگان جهان استقامت را می‌برد. ۹۱۱ هیبرید T-Hybrid معرفی می‌شود.',en:'The 963 takes the World Endurance drivers’ title. The 911 T-Hybrid arrives.'}]
];
const LEMANS={1970:'917 K',1971:'917 K',1976:'936',1977:'936',1979:'935 K3',1981:'936',1982:'956',1983:'956',1984:'956',1985:'956',1986:'962 C',1987:'962 C',1994:'962 LM',1996:'WSC-95',1997:'WSC-95',1998:'911 GT1-98',2015:'919 Hybrid',2016:'919 Hybrid',2017:'919 Hybrid'};

let tlShow='', tlDrag=null;
/* on phones the page itself scrolls */
addEventListener('scroll',()=>{if(document.getElementById('track'))window.tlProg?.()},{passive:true});
/* dragging the track with the mouse; registered once for the whole page */
addEventListener('pointermove',e=>{if(!tlDrag)return;const dx=e.clientX-tlDrag.x;if(Math.abs(dx)>4){tlDrag.moved=true;tlDrag.el.classList.add('grab')}tlDrag.el.scrollLeft=tlDrag.s-dx});
addEventListener('pointerup',()=>{if(!tlDrag)return;const d=tlDrag;tlDrag=null;d.el.classList.remove('grab');
  if(d.moved)d.el.addEventListener('click',e=>{e.preventDefault();e.stopPropagation()},{capture:true,once:true})});
function timeline(){
  const yrs={}, add=(y,item)=>{y=+y;if(y)(yrs[y]??=[]).push(item)};
  MILESTONES.forEach(([y,t])=>add(y,{k:'ms',t}));
  for(const y in LEMANS)add(y,{k:'lm',car:LEMANS[y]});
  D.models.forEach(m=>add(m.start,{k:m.kind==='road'?'road':'race',m}));
  PARTS.filter(p=>p.kind==='engine').forEach(p=>add(p.years.slice(0,4),{k:'eng',p}));
  D.media.forEach((x,i)=>{if(x.year&&x.thumb)add(x.year,{k:'ads',x,i})});
  const kinds=['ms','road','race','eng','ads'];
  const groupOf=k=>k==='lm'?'race':k;
  const years=Object.keys(yrs).map(Number).sort((a,b)=>a-b);
  const decades=[...new Set(years.map(y=>Math.floor(y/10)*10))];
  const shot=(src,alt='')=>src?`<img loading="lazy" src="${url(src)}" alt="${esc(alt)}">`:'';
  const item=e=>{
    if(e.k==='ms')return `<p class="tl-ms">${esc(e.t[LANG]||e.t.en)}</p>`;
    if(e.k==='lm')return `<p class="tl-lm"><b>${tl('lm')}</b><bdi>${esc(e.car)}</bdi></p>`;
    if(e.k==='road'||e.k==='race'){const c=cover(e.m);return `<a class="tl-car ${e.k}" href="#/model/${e.m.id}">${c?shot(c.thumb):'<span></span>'}<span dir="auto">${esc(tr(e.m.name))}</span></a>`}
    if(e.k==='eng'){const ph=partPhotos(e.p)[0];return `<a class="tl-eng" href="#/engine/${e.p.id}">${ph?shot(ph.src):''}<span dir="auto">${esc(pname(e.p))}</span></a>`}
    return `<button class="tl-ad" data-media="${e.i}">${shot(e.x.thumb)}<span dir="auto">${esc(e.x.title)}</span></button>`;
  };
  const col=y=>{
    const l=yrs[y].filter(e=>!tlShow||groupOf(e.k)===tlShow);
    if(!l.length)return '';
    l.sort((a,b)=>['ms','lm','road','race','eng','ads'].indexOf(a.k)-['ms','lm','road','race','eng','ads'].indexOf(b.k));
    const cut=8, extra=l.length-cut;
    return `<section class="tl-year${y%10===0?' dec':''}" data-y="${y}" dir="${isRTL()?'rtl':'ltr'}"><h3>${y}</h3><div class="tl-items">${l.slice(0,cut).map(item).join('')}${extra>0?`<button class="tl-more">${tl('more')(extra)}</button><div class="tl-rest" hidden>${l.slice(cut).map(item).join('')}</div>`:''}</div></section>`;
  };
  app.innerHTML=`<h1>${tl('title')}</h1><p class="lead">${tl('lead')}</p>
  <div class="chips tl-filter">${['',...kinds].map(k=>`<button class="chip ${k===tlShow?'on':''}" data-f="${k}">${k?tl(k):tl('all')}</button>`).join('')}</div>
  <div class="tl-bar"><div class="chips tl-jump" aria-label="${tl('jump')}">${decades.map(d=>`<button class="chip" data-d="${d}">${d}</button>`).join('')}</div>
  <div class="tl-nav" dir="ltr"><button class="tl-btn" data-s="-1" aria-label="${t('prev')}">←</button><button class="tl-btn" data-s="1" aria-label="${t('next')}">→</button></div></div>
  <div class="tl-track" id="track" dir="ltr">${years.map(col).join('')}</div>
  <div class="tl-progress"><span id="tlp"></span></div><p class="credit tl-hint">${tl('hint')}</p>`;
  const tr_=app.querySelector('#track'), wide=()=>matchMedia('(min-width:760px)').matches;
  /* the axis always runs left to right, oldest first, as on a ruler */
  const prog=()=>{const max=tr_.scrollWidth-tr_.clientWidth;app.querySelector('#tlp').style.width=(max>0?tr_.scrollLeft/max*100:0)+'%';
    const x=tr_.scrollLeft+80, cur=wide()?[...tr_.children].find(c=>c.offsetLeft+c.offsetWidth>x):[...tr_.children].find(c=>c.getBoundingClientRect().bottom>140);
    if(cur){const d=Math.floor(cur.dataset.y/10)*10;app.querySelectorAll('[data-d]').forEach(b=>b.classList.toggle('on',+b.dataset.d===d))}};
  tr_.addEventListener('scroll',prog,{passive:true});
  window.tlProg=prog;
  tr_.addEventListener('wheel',e=>{if(!wide()||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;const max=tr_.scrollWidth-tr_.clientWidth;
    if((e.deltaY<0&&tr_.scrollLeft<=0)||(e.deltaY>0&&tr_.scrollLeft>=max-1))return;e.preventDefault();tr_.scrollLeft+=e.deltaY},{passive:false});
  tr_.addEventListener('pointerdown',e=>{if(!wide()||e.pointerType!=='mouse'||e.button)return;tlDrag={el:tr_,x:e.clientX,s:tr_.scrollLeft,moved:false}});
  app.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>tr_.scrollBy({left:+b.dataset.s*tr_.clientWidth*.8,behavior:'smooth'}));
  app.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const c=[...tr_.children].find(c=>+c.dataset.y>=+b.dataset.d);if(!c)return;
    if(wide())tr_.scrollTo({left:c.offsetLeft-tr_.offsetLeft,behavior:'smooth'});else scrollTo({top:c.getBoundingClientRect().top+scrollY-140,behavior:'smooth'})});
  app.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{tlShow=b.dataset.f;timeline()});
  app.querySelectorAll('.tl-more').forEach(b=>b.onclick=()=>{b.nextElementSibling.hidden=false;b.remove()});
  bindMedia(); prog();
}
