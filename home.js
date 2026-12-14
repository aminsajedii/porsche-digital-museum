/* Home page: the hero, then one section for each part of the museum, each linking onward. */
const HOME_UI={
fa:{explore:'در این موزه',n:{road:'مدل خیابانی',race:'مسابقه‌ای و کانسپت',photos:'عکس',ads:'آگهی، بروشور و فیلم',eng:'موتور',gear:'گیربکس',lm:'پیروزی در لمان'},
 modelsE:'مدل‌ها',modelsT:'همهٔ پورشه‌های خیابانی، از ۳۵۶ تا تایکان',modelsD:'هر مدل صفحهٔ خودش را دارد: عکس‌های کامل خودرو، مشخصات فنی، رنگ‌بندی و آگهی‌های همان دوره.',allModels:'همهٔ مدل‌ها',
 tlE:'خط زمان',tlT:'نود و چند سال پورشه، سال به سال',tlD:'مدل‌ها، پیروزی‌ها، موتورها و آگهی‌ها روی یک خط زمان؛ از دفتر طراحی ۱۹۳۱ تا ۹۱۱ هیبریدی.',tlCta:'مرور خط زمان',
 raceE:'مسابقه',raceT:'از ۵۵۰ اسپایدر تا ۹۶۳',raceD:'خودروهایی که نام پورشه را در لمان، تارگا فلوریو و داکار ساختند؛ با ۱۹ پیروزی کلی در لمان.',raceCta:'خودروهای مسابقه‌ای',
 conE:'کانسپت و خاص',conT:'رؤیاها و نمونه‌های اولیه',conD:'از Type 64 در ۱۹۳۹ تا میشن X؛ خودروهایی که آینده را نشان دادند، حتی آن‌هایی که هرگز ساخته نشدند.',conCta:'کانسپت‌ها',
 techE:'فنی',techT:'قلب و دست‌های پورشه',engD:'از چهار سیلندر هواخنک تا موتورهای برقی ۸۰۰ ولتی، با داستان هر کدام.',gearD:'از گیربکس بدون سینکرونایزر تا PDK و گیربکس دو دندهٔ تایکان.',
 adsE:'آگهی‌ها',adsT:'پورشه چطور خودش را معرفی کرد',adsD:'پوسترها، بروشورها و فیلم‌های تبلیغاتی، مرتب‌شده بر اساس سال.',adsCta:'همهٔ آگهی‌ها',
 doE:'در موزه چه کار می‌شود کرد',do:[['رنگ را عوض کن','هر مدل را در رنگ‌های کارخانه‌ای دوره‌اش ببین؛ با عکس واقعی یا نمای استودیو.'],['پوستر بساز','از هر عکس یک پوستر A4 با سه طرح بساز و PNG یا PDF بگیر.'],['به ۸ زبان','موزه را به فارسی، انگلیسی، آلمانی، فرانسوی، اسپانیایی، فنلاندی و عربی ببین.']],tryIt:'امتحان کن',
 aboutE:'درباره',aboutT:'یک موزهٔ شخصی، از سر عشق',aboutD:'این مجموعه را یک عاشق پورشه جمع کرده است. داستانش را بخوانید.',aboutCta:'دربارهٔ من'},
en:{explore:'Inside the museum',n:{road:'road models',race:'racing and concept cars',photos:'photos',ads:'ads, brochures and films',eng:'engines',gear:'gearboxes',lm:'Le Mans wins'},
 modelsE:'Models',modelsT:'Every road Porsche, from the 356 to the Taycan',modelsD:'Each model has its own page: whole-car photos, specifications, period colours and the advertising of its day.',allModels:'All models',
 tlE:'Timeline',tlT:'Ninety-odd years of Porsche, year by year',tlD:'Cars, victories, engines and advertising on one line — from the 1931 design office to the hybrid 911.',tlCta:'Explore the timeline',
 raceE:'Racing',raceT:'From the 550 Spyder to the 963',raceD:'The cars that made the name at Le Mans, the Targa Florio and the Dakar — with 19 overall Le Mans wins.',raceCta:'Racing cars',
 conE:'Concepts & specials',conT:'Dreams and prototypes',conD:'From the 1939 Type 64 to the Mission X: cars that showed the future, even the ones never built.',conCta:'Concepts',
 techE:'Technology',techT:'The heart and hands of a Porsche',engD:'From air-cooled fours to 800-volt electric motors, each with its story.',gearD:'From the unsynchronised box to PDK and the Taycan’s two-speed.',
 adsE:'Advertising',adsT:'How Porsche introduced itself',adsD:'Posters, brochures and films, sorted by year.',adsCta:'All advertising',
 doE:'What you can do here',do:[['Change the colour','See any model in its period factory colours, as a real photo or a studio view.'],['Make a poster','Turn any photo into an A4 poster in three designs, as PNG or PDF.'],['Eight languages','Read the museum in Persian, English, German, French, Spanish, Finnish and Arabic.']],tryIt:'Try it',
 aboutE:'About',aboutT:'A private museum, made out of love',aboutD:'This collection was gathered by one Porsche enthusiast. Read the story.',aboutCta:'About me'},
es:{explore:'En el museo',n:{road:'modelos de calle',race:'coches de carreras y conceptos',photos:'fotos',ads:'anuncios, folletos y películas',eng:'motores',gear:'cajas de cambios',lm:'victorias en Le Mans'},
 modelsE:'Modelos',modelsT:'Todos los Porsche de calle, del 356 al Taycan',modelsD:'Cada modelo tiene su página: fotos completas, especificaciones, colores de época y su publicidad.',allModels:'Todos los modelos',
 tlE:'Cronología',tlT:'Más de noventa años de Porsche, año a año',tlD:'Coches, victorias, motores y publicidad en una sola línea, de la oficina de 1931 al 911 híbrido.',tlCta:'Ver la cronología',
 raceE:'Competición',raceT:'Del 550 Spyder al 963',raceD:'Los coches que forjaron el nombre en Le Mans, la Targa Florio y el Dakar, con 19 victorias absolutas en Le Mans.',raceCta:'Coches de carreras',
 conE:'Conceptos y especiales',conT:'Sueños y prototipos',conD:'Del Type 64 de 1939 al Mission X: coches que mostraron el futuro.',conCta:'Conceptos',
 techE:'Técnica',techT:'El corazón y las manos de un Porsche',engD:'De los bóxer de cuatro cilindros a los motores eléctricos de 800 voltios.',gearD:'De la caja sin sincronizar al PDK y la caja de dos marchas del Taycan.',
 adsE:'Publicidad',adsT:'Cómo se presentó Porsche',adsD:'Carteles, folletos y películas, ordenados por año.',adsCta:'Toda la publicidad',
 doE:'Qué puedes hacer aquí',do:[['Cambia el color','Mira cada modelo en sus colores de fábrica de época.'],['Crea un póster','Convierte cualquier foto en un póster A4 con tres diseños, en PNG o PDF.'],['Ocho idiomas','Lee el museo en persa, inglés, alemán, francés, español, finés y árabe.']],tryIt:'Pruébalo',
 aboutE:'Acerca de',aboutT:'Un museo privado, hecho con amor',aboutD:'Esta colección la reunió un apasionado de Porsche. Lee la historia.',aboutCta:'Sobre mí'},
fr:{explore:'Dans le musée',n:{road:'modèles de route',race:'voitures de course et concepts',photos:'photos',ads:'publicités, brochures et films',eng:'moteurs',gear:'boîtes de vitesses',lm:'victoires au Mans'},
 modelsE:'Modèles',modelsT:'Toutes les Porsche de route, de la 356 à la Taycan',modelsD:'Chaque modèle a sa page : photos, caractéristiques, couleurs d’époque et publicité.',allModels:'Tous les modèles',
 tlE:'Chronologie',tlT:'Plus de quatre-vingt-dix ans de Porsche',tlD:'Voitures, victoires, moteurs et publicité sur une seule ligne, du bureau d’études de 1931 à la 911 hybride.',tlCta:'Parcourir la chronologie',
 raceE:'Course',raceT:'De la 550 Spyder à la 963',raceD:'Les voitures qui ont fait le nom au Mans, à la Targa Florio et au Dakar, avec 19 victoires au Mans.',raceCta:'Voitures de course',
 conE:'Concepts et séries spéciales',conT:'Rêves et prototypes',conD:'De la Type 64 de 1939 à la Mission X : des voitures qui montraient l’avenir.',conCta:'Concepts',
 techE:'Technique',techT:'Le cœur et les mains d’une Porsche',engD:'Des quatre-cylindres à air aux moteurs électriques 800 volts.',gearD:'De la boîte non synchronisée au PDK et à la boîte deux rapports de la Taycan.',
 adsE:'Publicité',adsT:'Comment Porsche s’est présentée',adsD:'Affiches, brochures et films, classés par année.',adsCta:'Toute la publicité',
 doE:'Ce que vous pouvez faire',do:[['Changez la couleur','Voyez chaque modèle dans ses teintes d’usine d’époque.'],['Créez une affiche','Transformez une photo en affiche A4, trois designs, en PNG ou PDF.'],['Huit langues','Le musée en persan, anglais, allemand, français, espagnol, finnois et arabe.']],tryIt:'Essayer',
 aboutE:'À propos',aboutT:'Un musée privé, fait par passion',aboutD:'Cette collection a été réunie par un passionné de Porsche. Lisez son histoire.',aboutCta:'À propos de moi'},
de:{explore:'Im Museum',n:{road:'Straßenmodelle',race:'Renn- und Konzeptfahrzeuge',photos:'Fotos',ads:'Anzeigen, Prospekte und Filme',eng:'Motoren',gear:'Getriebe',lm:'Le-Mans-Siege'},
 modelsE:'Modelle',modelsT:'Jeder Straßen-Porsche, vom 356 bis zum Taycan',modelsD:'Jedes Modell hat eine eigene Seite: Fotos, technische Daten, zeitgenössische Farben und Werbung.',allModels:'Alle Modelle',
 tlE:'Zeitleiste',tlT:'Über neunzig Jahre Porsche, Jahr für Jahr',tlD:'Autos, Siege, Motoren und Werbung auf einer Linie – vom Konstruktionsbüro 1931 bis zum Hybrid-911.',tlCta:'Zur Zeitleiste',
 raceE:'Rennsport',raceT:'Vom 550 Spyder bis zum 963',raceD:'Die Autos, die den Namen in Le Mans, bei der Targa Florio und der Dakar machten – mit 19 Gesamtsiegen in Le Mans.',raceCta:'Rennwagen',
 conE:'Konzepte & Sondermodelle',conT:'Träume und Prototypen',conD:'Vom Type 64 von 1939 bis zum Mission X: Autos, die die Zukunft zeigten.',conCta:'Konzepte',
 techE:'Technik',techT:'Herz und Hände eines Porsche',engD:'Vom luftgekühlten Vierzylinder bis zum 800-Volt-Elektromotor.',gearD:'Vom unsynchronisierten Getriebe bis PDK und Zweigang-Getriebe des Taycan.',
 adsE:'Werbung',adsT:'Wie Porsche sich vorstellte',adsD:'Plakate, Prospekte und Filme, nach Jahr sortiert.',adsCta:'Alle Werbung',
 doE:'Was Sie hier tun können',do:[['Farbe wechseln','Jedes Modell in seinen zeitgenössischen Werksfarben.'],['Poster gestalten','Aus jedem Foto ein A4-Poster in drei Designs, als PNG oder PDF.'],['Acht Sprachen','Das Museum auf Persisch, Englisch, Deutsch, Französisch, Spanisch, Finnisch und Arabisch.']],tryIt:'Ausprobieren',
 aboutE:'Über',aboutT:'Ein privates Museum, aus Leidenschaft',aboutD:'Diese Sammlung hat ein Porsche-Liebhaber zusammengetragen. Lesen Sie die Geschichte.',aboutCta:'Über mich'},
fi:{explore:'Museossa',n:{road:'katumallia',race:'kilpa- ja konseptiautoa',photos:'kuvaa',ads:'mainosta, esitettä ja elokuvaa',eng:'moottoria',gear:'vaihteistoa',lm:'Le Mansin voittoa'},
 modelsE:'Mallit',modelsT:'Jokainen katu-Porsche, 356:sta Taycaniin',modelsD:'Jokaisella mallilla on oma sivu: kuvat, tekniset tiedot, aikakauden värit ja mainonta.',allModels:'Kaikki mallit',
 tlE:'Aikajana',tlT:'Yli yhdeksänkymmentä vuotta Porschea',tlD:'Autot, voitot, moottorit ja mainonta yhdellä janalla – vuoden 1931 suunnittelutoimistosta hybridi-911:een.',tlCta:'Avaa aikajana',
 raceE:'Kilpa-autot',raceT:'550 Spyderista 963:een',raceD:'Autot, jotka tekivät nimen Le Mansissa, Targa Floriolla ja Dakarissa – 19 Le Mansin kokonaisvoittoa.',raceCta:'Kilpa-autot',
 conE:'Konseptit',conT:'Unelmia ja prototyyppejä',conD:'Vuoden 1939 Type 64:stä Mission X:ään: autoja, jotka näyttivät tulevaisuuden.',conCta:'Konseptit',
 techE:'Tekniikka',techT:'Porschen sydän ja kädet',engD:'Ilmajäähdytteisistä neloseista 800 voltin sähkömoottoreihin.',gearD:'Synkronoimattomasta vaihteistosta PDK:hon ja Taycanin kaksivaihteiseen.',
 adsE:'Mainonta',adsT:'Miten Porsche esitteli itsensä',adsD:'Julisteet, esitteet ja elokuvat vuoden mukaan.',adsCta:'Kaikki mainonta',
 doE:'Mitä täällä voi tehdä',do:[['Vaihda väriä','Katso mallia aikakautensa tehdasväreissä.'],['Tee juliste','Tee kuvasta A4-juliste kolmella tyylillä, PNG tai PDF.'],['Kahdeksan kieltä','Museo persiaksi, englanniksi, saksaksi, ranskaksi, espanjaksi, suomeksi ja arabiaksi.']],tryIt:'Kokeile',
 aboutE:'Tietoa',aboutT:'Yksityinen museo, rakkaudesta',aboutD:'Kokoelman on koonnut yksi Porsche-harrastaja. Lue tarina.',aboutCta:'Minusta'},
ar:{explore:'داخل المتحف',n:{road:'طرازًا للطرق',race:'سيارة سباق ومفهومية',photos:'صورة',ads:'إعلانًا وكتيبًا وفيلمًا',eng:'محركًا',gear:'ناقل حركة',lm:'فوزًا في لومان'},
 modelsE:'الطرازات',modelsT:'كل سيارات بورشه للطرق، من 356 إلى تايكان',modelsD:'لكل طراز صفحته: صور كاملة، مواصفات، ألوان حقبته وإعلاناتها.',allModels:'كل الطرازات',
 tlE:'الخط الزمني',tlT:'أكثر من تسعين عامًا من بورشه',tlD:'السيارات والانتصارات والمحركات والإعلانات على خط واحد، من مكتب التصميم عام 1931 إلى 911 الهجينة.',tlCta:'استكشف الخط الزمني',
 raceE:'السباقات',raceT:'من 550 سبايدر إلى 963',raceD:'السيارات التي صنعت الاسم في لومان وتارغا فلوريو وداكار، مع 19 فوزًا مطلقًا في لومان.',raceCta:'سيارات السباق',
 conE:'المفاهيم والخاصة',conT:'أحلام ونماذج أولية',conD:'من Type 64 عام 1939 إلى Mission X: سيارات أظهرت المستقبل.',conCta:'المفاهيم',
 techE:'التقنية',techT:'قلب بورشه ويداها',engD:'من المحركات الرباعية المبردة بالهواء إلى المحركات الكهربائية بجهد 800 فولت.',gearD:'من الناقل غير المتزامن إلى PDK وناقل تايكان ذي السرعتين.',
 adsE:'الإعلانات',adsT:'كيف قدّمت بورشه نفسها',adsD:'ملصقات وكتيبات وأفلام مرتبة حسب السنة.',adsCta:'كل الإعلانات',
 doE:'ما يمكنك فعله هنا',do:[['غيّر اللون','شاهد أي طراز بألوان المصنع في حقبته.'],['اصنع ملصقًا','حوّل أي صورة إلى ملصق A4 بثلاثة تصاميم، PNG أو PDF.'],['ثماني لغات','المتحف بالفارسية والإنجليزية والألمانية والفرنسية والإسبانية والفنلندية والعربية.']],tryIt:'جرّبه',
 aboutE:'حول',aboutT:'متحف خاص، صُنع بحب',aboutD:'جمع هذه المجموعة عاشق واحد لبورشه. اقرأ القصة.',aboutCta:'عني'}
};
HOME_UI['es-MX']=HOME_UI.es;
const hu=k=>(HOME_UI[LANG]||HOME_UI.en)[k];

function home(){
  const road=D.models.filter(m=>m.kind==='road'), race=D.models.filter(m=>m.kind==='race'), con=D.models.filter(m=>m.kind==='concept');
  const pick=(l,res)=>res.map(r=>l.find(m=>new RegExp(r).test(m.name)&&m.photos.length)).find(Boolean)||l.find(m=>m.photos.length);
  const hero=pick(road,['RS 2.7','Turbo 3.0 \\(930','Carrera GT','^959']);
  const raceCar=pick(race,['^917','^956','^935']), conCar=pick(con,['Mission X','Type 64','918 Spyder','Mission E']), demo=hero;
  const img=(m,cls='')=>m&&cover(m)?`<img class="${cls}" loading="lazy" src="${url(cover(m).src)}" alt="${esc(tr(m.name))}">`:'';
  const N=hu('n'), photos=D.models.reduce((s,m)=>s+m.photos.length,0), wins=Object.keys(LEMANS).length;
  const nums=[[road.length,N.road,'#/models'],[race.length+con.length,N.race,'#/racing'],[photos,N.photos,'#/models'],[D.media.length,N.ads,'#/ads'],
    [PARTS.filter(p=>p.kind==='engine').length,N.eng,'#/engines'],[PARTS.filter(p=>p.kind==='gearbox').length,N.gear,'#/gearboxes'],[wins,N.lm,'#/timeline']];
  const famCard=f=>{const l=road.filter(m=>m.family===f), m=l.find(x=>x.photos.length)||l[0];
    return tile('#/models/'+encodeURIComponent(f),cover(m)?.src,tr(f),t('since')(Math.min(...l.map(x=>x.start)),l.length))};
  const arr=isRTL()?'←':'→';
  const more=(href,label)=>`<a class="more" href="${href}">${label}<span aria-hidden="true">${arr}</span></a>`;
  const arrows=id=>`<span class="rail-nav" dir="ltr"><button type="button" data-rail="${id}" data-d="-1" aria-label="←">←</button><button type="button" data-rail="${id}" data-d="1" aria-label="→">→</button></span>`;
  const head=(eyebrow,title,desc,href,label,rail)=>`<div class="h-head"><div>${eyebrow?`<p class="eyebrow">${eyebrow}</p>`:''}<h2>${title}</h2>${desc?`<p class="lead">${desc}</p>`:''}</div>
    <div class="h-acts">${href?more(href,label):''}${rail?arrows(rail):''}</div></div>`;
  const tlPick=[[1948,/^356/],[1963,/^911|^901/],[1974,/Turbo/],[1996,/Boxster/],[2019,/Taycan/]].map(([y,re])=>{
    const ms=MILESTONES.find(m=>m[0]===y); if(!ms)return null;
    const c=road.filter(m=>re.test(m.name)&&m.photos.length).sort((a,b)=>Math.abs(a.start-y)-Math.abs(b.start-y))[0];
    return [y,ms[1],c]}).filter(Boolean);
  const engP=PARTS.find(p=>p.id==='e917'), gearP=PARTS.find(p=>p.id==='gPDK8');
  const partImg=p=>partPhotos(p)[0]?.src;
  const ads=D.media.filter(x=>x.thumb&&+x.year&&x.type!=='یوتیوب').sort((a,b)=>(+a.year||0)-(+b.year||0));
  const adPick=Array.from({length:12},(_,i)=>ads[Math.floor(i/12*ads.length)]).filter((x,i,a)=>x&&a.indexOf(x)===i);
  const D_=hu('do');
  const langs=Object.values(LANGS).map(l=>l.name).filter((x,i,a)=>a.indexOf(x)===i);
  const sw=['#c8102e','#f2b705','#1f4e9c','#1d5b3a','#e2661a','#bfc3c7','#17181c'];
  const vis=[
    `<div class="v-sw">${sw.map(c=>`<i style="background:${c}"></i>`).join('')}</div>`,
    `<div class="v-po"><span>${img(demo)}<em>${window.WORDMARK?`<img src="${window.WORDMARK}" alt="">`:'PORSCHE'}</em></span></div>`,
    `<div class="v-la">${langs.map(l=>`<span>${esc(l)}</span>`).join('')}</div>`];

  app.innerHTML=`<section class="hero">${hero?`<img src="${url(cover(hero).src)}" alt="">`:''}<div><h1>${t('title')}</h1>
  <p>${t('stats')(road.length,D.models.length-road.length)}</p><a class="btn light" href="#/models">${t('enter')}</a></div></section>

  <section class="h-nums" aria-label="${hu('explore')}">${nums.map(([n,l,h])=>`<a href="${h}"><b>${n.toLocaleString(LANG==='fa'?'en':LANG)}</b><span>${l}</span></a>`).join('')}</section>

  <section class="h-sec">${head(hu('modelsE'),hu('modelsT'),hu('modelsD'),'#/models',hu('allModels'),'railFam')}
  <div class="tiles rail h-rail" id="railFam">${FAMILIES.map(famCard).join('')}</div></section>

  <section class="h-race">${img(raceCar)}<div class="in"><div class="tx"><p class="eyebrow">${hu('raceE')}</p><h2>${hu('raceT')}</h2><p>${hu('raceD')}</p>
  <a class="btn light" href="#/racing">${hu('raceCta')}</a></div><a class="big" href="#/timeline"><b>${wins}</b><span>${N.lm}</span></a></div></section>

  <section class="h-sec h-tl">${head(hu('tlE'),hu('tlT'),hu('tlD'),'#/timeline',hu('tlCta'))}
  <a class="tl-mini" href="#/timeline" dir="ltr">${tlPick.map(([y,m,c])=>`<div dir="${isRTL()?'rtl':'ltr'}"><span class="ph">${img(c)}</span><i></i><b>${y}</b><p>${esc(m[LANG]||m.en)}</p></div>`).join('')}</a></section>

  <section class="feature rev"><a class="f-img" href="#/concepts">${img(conCar)}</a>
  <div class="f-text"><p class="eyebrow">${hu('conE')}</p><h2>${hu('conT')}</h2><p class="lead">${hu('conD')}</p><a class="btn ghost" href="#/concepts">${hu('conCta')}</a></div></section>

  <section class="h-band">${head(hu('techE'),hu('techT'),'')}
  <div class="tiles duo">${tile('#/engines',partImg(engP),pu('engines'),hu('engD'))}${tile('#/gearboxes',partImg(gearP),t('gearboxes'),hu('gearD'))}</div></section>

  <section class="h-band dark">${head(hu('adsE'),hu('adsT'),hu('adsD'),'#/ads',hu('adsCta'),'railAds')}
  <div class="h-ads" id="railAds">${adPick.map(x=>`<button data-media="${D.media.indexOf(x)}"><img loading="lazy" src="${url(x.thumb)}" alt=""><span>${esc(x.year||'')}</span></button>`).join('')}</div></section>

  <section class="h-sec">${head('',hu('doE'),'')}
  <div class="h-do">${D_.map(([ti,d],i)=>`<a href="#/model/${demo?.id||''}">${vis[i]||''}<div><h3>${ti}</h3><p>${d}</p><span class="more">${hu('tryIt')}<span aria-hidden="true">${arr}</span></span></div></a>`).join('')}</div></section>

  <section class="h-about"><p class="eyebrow">${hu('aboutE')}</p><h2>${hu('aboutT')}</h2><p>${hu('aboutD')}</p><a class="btn ghost" href="#/about">${hu('aboutCta')}</a></section>`;
  bindMedia();
  app.querySelectorAll('[data-rail]').forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.rail);
    el.scrollBy({left:b.dataset.d*el.clientWidth*.8,behavior:'smooth'})});
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
    app.querySelectorAll('.h-sec,.h-race,.feature,.h-band,.h-about').forEach(el=>{el.classList.add('rv');io.observe(el)});
  }
}
