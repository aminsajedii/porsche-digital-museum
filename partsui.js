/* Engine and gearbox pages. Loaded before app.js; uses its helpers when called. */
const PART_UI={
fa:{engines:'موتورها',gearboxes:'گیربکس‌ها',enginesLead:'همهٔ موتورهایی که پورشه از ۱۹۴۸ تا امروز ساخته است؛ از چهار سیلندر هواخنک ۳۵۶ تا موتورهای برقی ۸۰۰ ولتی.',gearsLead:'از گیربکس بدون سینکرونایزر اولین ۳۵۶ تا PDK و گیربکس دو دندهٔ تایکان.',usedIn:'مدل‌هایی که از آن استفاده کردند',usedNote:'فهرست بر اساس نسل‌هاست و ممکن است کامل یا دقیق نباشد.',about:'داستان',details:'مشخصات',enOnly:'',noPartPhoto:'عکس آزادی از این مورد پیدا نشد.',all:'همه',road:'خیابانی',race:'مسابقه‌ای',electric:'برقی و هیبرید',
 f:{intro:'سال معرفی',disp:'حجم',ps:'قدرت (PS)',gears:'تعداد دنده',synchro:'سینکرونایزر',pattern:'الگوی دنده',nm:'گشتاور (Nm)',clutchPedal:'پدال کلاچ',balance:'توزیع وزن',manual:'حالت دستی',clutches:'کلاچ‌ها',win:'اولین پیروزی',shift:'زمان تعویض دنده',base:'پایه',platform:'پلتفرم',volt:'ولتاژ سیستم',
  layout:'چیدمان',cooling:'خنک‌کاری',valves:'سوپاپ‌ها',power:'قدرت',fuel:'سوخت‌رسانی',design:'طراح',lube:'روغن‌کاری',induct:'تنفس',ign:'جرقه',block:'بلوک',client:'سفارش‌دهنده',origin:'ریشه',rpm:'حداکثر دور',position:'محل موتور',hybrid:'هیبرید',battery:'باتری',type:'نوع',used:'به کار رفته در',clutch:'کلاچ',auto:'اتوماتیک',control:'کنترل',feature:'ویژگی',maker:'سازنده',lockout:'قفل دنده',first:'دندهٔ یک',second:'دندهٔ دو',built:'ساخت'}},
en:{engines:'Engines',gearboxes:'Gearboxes',enginesLead:'Every engine Porsche has built since 1948, from the 356’s air-cooled four to 800-volt electric motors.',gearsLead:'From the first 356’s unsynchronised gearbox to PDK and the Taycan’s two-speed.',usedIn:'Models that used it',usedNote:'Listed by generation; may be incomplete or approximate.',about:'The story',details:'Specifications',enOnly:'',noPartPhoto:'No freely licensed photo of this was found.',all:'All',road:'Road',race:'Racing',electric:'Electric & hybrid',
 f:{intro:'Introduced',disp:'Displacement',ps:'Power (PS)',gears:'Gears',synchro:'Synchromesh',pattern:'Shift pattern',nm:'Torque (Nm)',clutchPedal:'Clutch pedal',balance:'Weight balance',manual:'Manual mode',clutches:'Clutches',win:'First win',shift:'Shift time',base:'Based on',platform:'Platform',volt:'System voltage',
  layout:'Layout',cooling:'Cooling',valves:'Valvetrain',power:'Power',fuel:'Fuel system',design:'Designer',lube:'Lubrication',induct:'Aspiration',ign:'Ignition',block:'Block',client:'Client',origin:'Origin',rpm:'Rev limit',position:'Position',hybrid:'Hybrid',battery:'Battery',type:'Type',used:'Used in',clutch:'Clutch',auto:'Automatic',control:'Control',feature:'Feature',maker:'Maker',lockout:'Lockout',first:'First gear',second:'Second gear',built:'Build'}},
es:{engines:'Motores',enginesLead:'Todos los motores que Porsche ha construido desde 1948, del cuatro cilindros refrigerado por aire del 356 a los motores eléctricos de 800 voltios.',gearsLead:'De la caja sin sincronizar del primer 356 al PDK y la caja de dos marchas del Taycan.',usedIn:'Modelos que lo usaron',usedNote:'Por generación; puede ser incompleto o aproximado.',about:'La historia',details:'Especificaciones',enOnly:'Texto disponible solo en inglés.',noPartPhoto:'No se encontró una foto con licencia libre.',
 f:{intro:'Lanzamiento',disp:'Cilindrada',ps:'Potencia (CV)',gears:'Marchas',synchro:'Sincronizado',pattern:'Patrón de cambio',nm:'Par (Nm)',clutchPedal:'Pedal de embrague',balance:'Reparto de peso',manual:'Modo manual',clutches:'Embragues',win:'Primera victoria',shift:'Tiempo de cambio',base:'Basada en',platform:'Plataforma',volt:'Tensión',layout:'Disposición',cooling:'Refrigeración',valves:'Distribución',power:'Potencia',fuel:'Alimentación',design:'Diseñador',lube:'Lubricación',induct:'Aspiración',ign:'Encendido',block:'Bloque',client:'Cliente',origin:'Origen',rpm:'Régimen máximo',position:'Posición',hybrid:'Híbrido',battery:'Batería',type:'Tipo',used:'Usado en',clutch:'Embrague',auto:'Automático',control:'Mando',feature:'Característica',maker:'Fabricante',lockout:'Bloqueo',first:'Primera',second:'Segunda',built:'Construcción'}},
fr:{engines:'Moteurs',enginesLead:'Tous les moteurs construits par Porsche depuis 1948, du quatre-cylindres à air de la 356 aux moteurs électriques 800 volts.',gearsLead:'De la boîte non synchronisée de la première 356 au PDK et à la boîte deux rapports de la Taycan.',usedIn:'Modèles équipés',usedNote:'Par génération ; peut être incomplet ou approximatif.',about:'L’histoire',details:'Caractéristiques',enOnly:'Texte disponible en anglais uniquement.',noPartPhoto:'Aucune photo sous licence libre trouvée.',
 f:{intro:'Lancement',disp:'Cylindrée',ps:'Puissance (ch)',gears:'Rapports',synchro:'Synchronisation',pattern:'Grille',nm:'Couple (Nm)',clutchPedal:'Pédale d’embrayage',balance:'Répartition',manual:'Mode manuel',clutches:'Embrayages',win:'Première victoire',shift:'Temps de passage',base:'Base',platform:'Plateforme',volt:'Tension',layout:'Architecture',cooling:'Refroidissement',valves:'Distribution',power:'Puissance',fuel:'Alimentation',design:'Concepteur',lube:'Lubrification',induct:'Admission',ign:'Allumage',block:'Bloc',client:'Client',origin:'Origine',rpm:'Régime max.',position:'Position',hybrid:'Hybride',battery:'Batterie',type:'Type',used:'Utilisé sur',clutch:'Embrayage',auto:'Automatique',control:'Commande',feature:'Particularité',maker:'Fabricant',lockout:'Verrouillage',first:'Première',second:'Deuxième',built:'Construction'}},
de:{engines:'Motoren',enginesLead:'Alle Motoren, die Porsche seit 1948 gebaut hat – vom luftgekühlten Vierzylinder des 356 bis zu den 800-Volt-Elektromotoren.',gearsLead:'Vom unsynchronisierten Getriebe des ersten 356 bis zu PDK und dem Zweigang-Getriebe des Taycan.',usedIn:'Modelle mit diesem Aggregat',usedNote:'Nach Generation; eventuell unvollständig oder ungenau.',about:'Die Geschichte',details:'Technische Daten',enOnly:'Text nur auf Englisch verfügbar.',noPartPhoto:'Kein frei lizenziertes Foto gefunden.',
 f:{intro:'Einführung',disp:'Hubraum',ps:'Leistung (PS)',gears:'Gänge',synchro:'Synchronisierung',pattern:'Schaltschema',nm:'Drehmoment (Nm)',clutchPedal:'Kupplungspedal',balance:'Gewichtsverteilung',manual:'Manueller Modus',clutches:'Kupplungen',win:'Erster Sieg',shift:'Schaltzeit',base:'Basis',platform:'Plattform',volt:'Systemspannung',layout:'Bauart',cooling:'Kühlung',valves:'Ventiltrieb',power:'Leistung',fuel:'Gemischaufbereitung',design:'Konstrukteur',lube:'Schmierung',induct:'Aufladung',ign:'Zündung',block:'Block',client:'Auftraggeber',origin:'Herkunft',rpm:'Höchstdrehzahl',position:'Einbaulage',hybrid:'Hybrid',battery:'Batterie',type:'Typ',used:'Verwendet in',clutch:'Kupplung',auto:'Automatik',control:'Bedienung',feature:'Besonderheit',maker:'Hersteller',lockout:'Sperre',first:'Erster Gang',second:'Zweiter Gang',built:'Auslegung'}},
fi:{engines:'Moottorit',enginesLead:'Kaikki Porschen moottorit vuodesta 1948 – 356:n ilmajäähdytteisestä nelosesta 800 voltin sähkömoottoreihin.',gearsLead:'Ensimmäisen 356:n synkronoimattomasta vaihteistosta PDK:hon ja Taycanin kaksivaihteiseen.',usedIn:'Mallit, joissa sitä käytettiin',usedNote:'Sukupolven mukaan; voi olla puutteellinen.',about:'Tarina',details:'Tekniset tiedot',enOnly:'Teksti saatavilla vain englanniksi.',noPartPhoto:'Vapaasti lisensoitua kuvaa ei löytynyt.',
 f:{intro:'Esittely',disp:'Iskutilavuus',ps:'Teho (hv)',gears:'Vaihteet',synchro:'Synkronointi',pattern:'Vaihdekaavio',nm:'Vääntö (Nm)',clutchPedal:'Kytkinpoljin',balance:'Painojakauma',manual:'Käsivalinta',clutches:'Kytkimet',win:'Ensimmäinen voitto',shift:'Vaihtoaika',base:'Pohja',platform:'Alusta',volt:'Jännite',layout:'Rakenne',cooling:'Jäähdytys',valves:'Venttiilikoneisto',power:'Teho',fuel:'Polttoainejärjestelmä',design:'Suunnittelija',lube:'Voitelu',induct:'Ahdus',ign:'Sytytys',block:'Lohko',client:'Tilaaja',origin:'Alkuperä',rpm:'Maksimikierrokset',position:'Sijainti',hybrid:'Hybridi',battery:'Akku',type:'Tyyppi',used:'Käytössä',clutch:'Kytkin',auto:'Automaatti',control:'Ohjaus',feature:'Ominaisuus',maker:'Valmistaja',lockout:'Esto',first:'Ykkönen',second:'Kakkonen',built:'Rakenne'}},
ar:{engines:'المحركات',enginesLead:'كل المحركات التي صنعتها بورشه منذ 1948، من المحرك الرباعي المبرد بالهواء في 356 إلى المحركات الكهربائية بجهد 800 فولت.',gearsLead:'من ناقل الحركة غير المتزامن في أول 356 إلى PDK وناقل تايكان ذي السرعتين.',usedIn:'الطرازات التي استخدمته',usedNote:'حسب الجيل؛ قد تكون القائمة غير كاملة.',about:'القصة',details:'المواصفات',enOnly:'النص متوفر بالإنجليزية فقط.',noPartPhoto:'لم يتم العثور على صورة بترخيص حر.',
 f:{intro:'سنة الظهور',disp:'السعة',ps:'القوة (حصان)',gears:'عدد السرعات',synchro:'التزامن',pattern:'نمط التبديل',nm:'عزم الدوران (نيوتن متر)',clutchPedal:'دواسة القابض',balance:'توزيع الوزن',manual:'الوضع اليدوي',clutches:'القوابض',win:'أول فوز',shift:'زمن التبديل',base:'مبني على',platform:'المنصة',volt:'جهد النظام',layout:'التصميم',cooling:'التبريد',valves:'الصمامات',power:'القوة',fuel:'نظام الوقود',design:'المصمم',lube:'التزييت',induct:'التنفس',ign:'الإشعال',block:'الكتلة',client:'الجهة الطالبة',origin:'الأصل',rpm:'أقصى دوران',position:'الموضع',hybrid:'هجين',battery:'البطارية',type:'النوع',used:'استخدم في',clutch:'القابض',auto:'أوتوماتيكي',control:'التحكم',feature:'ميزة',maker:'الصانع',lockout:'قفل',first:'السرعة الأولى',second:'السرعة الثانية',built:'البنية'}}
};
PART_UI['es-MX']={...PART_UI.es,f:{...PART_UI.es.f,ps:'Potencia (hp)'}};
const pu=k=>(PART_UI[LANG]||PART_UI.en)[k]??PART_UI.en[k];
const pf=k=>(PART_UI[LANG]||PART_UI.en).f[k]??PART_UI.en.f[k]??k;
const pv=v=>typeof v==='string'?v:(v[LANG]||v.en);
const ptext=p=>p.text[LANG]||p.text.en;
const partPhotos=p=>(window.PARTPHOTOS||{})[p.id]||[];
/* 'm1-m7,r2' -> model objects */
function partModels(p){
  const out=[];
  for(const part of p.models.split(',')){
    const [a,b]=part.split('-'), pre=a[0], from=+a.slice(1), to=b?+b.slice(1):from;
    for(let n=from;n<=to;n++){const m=byId[pre+n]; if(m)out.push(m)}
  }
  return out;
}
const pname=p=>LANG==='fa'&&p.nameFa?p.nameFa:p.name;
const partList=kind=>window.PARTS.filter(p=>p.kind===kind);
const partHref=p=>`#/${p.kind}/${p.id}`;
const partFigs=p=>p.figs.filter(f=>!/^[a-z]/.test(f[0]));

function partTile(p){
  const ph=partPhotos(p)[0];
  return `<a class="tile part" href="${partHref(p)}">${ph?`<img loading="lazy" src="${url(ph.src)}" alt="">`:`<span class="code" dir="ltr">${esc(p.code.split(/ \/ | – /)[0])}</span>`}
  <div><h3 dir="auto">${esc(pname(p))}</h3><p><bdi>${esc(p.years)}</bdi> · <bdi>${esc(partFigs(p).map(f=>f[0]).join(' · '))}</bdi></p></div></a>`;
}
function partsPage(kind){
  const l=partList(kind), title=kind==='engine'?pu('engines'):t('gearboxes');
  app.innerHTML=`<h1>${title}</h1><p class="lead">${pu(kind==='engine'?'enginesLead':'gearsLead')}</p><p class="legal">${lg('parts')}</p>
  <p class="credit" style="margin-top:12px">${t('count')(l.length)}</p><div class="tiles parts">${l.map(partTile).join('')}</div>`;
}
function partPage(kind,id){
  const l=partList(kind), i=l.findIndex(p=>p.id===id), p=l[i];
  if(!p)return partsPage(kind);
  const photos=partPhotos(p), used=partModels(p), figs=partFigs(p);
  const listHref=kind==='engine'?'#/engines':'#/gearboxes', listName=kind==='engine'?pu('engines'):t('gearboxes');
  const cr=x=>`${esc(x.title.replace(/\.\w+$/,''))} — ${t('photographer')}: ${esc(x.artist)} · ${esc(x.license)} · <a href="${x.page}" target="_blank" rel="noopener">${t('source')}</a><br>${lg('photos')}`;
  app.innerHTML=`<p class="crumbs"><a href="${listHref}">${isRTL()?'→':'←'} ${listName}</a></p>
  <p class="eyebrow" dir="ltr">${esc(p.code)}</p><h1 dir="auto">${esc(pname(p))}</h1><p class="lead"><bdi>${esc(p.years)}</bdi></p>
  <div class="stage part" id="stage"></div><p class="credit" id="cred"></p><div class="strip" id="strip"></div>
  <div class="figures">${figs.map(f=>`<div><b dir="ltr">${esc(f[0])}</b><span>${pf(f[1])}</span></div>`).join('')}<div><b dir="ltr">${esc(p.years.split(' – ')[0])}</b><span>${pf('intro')}</span></div></div>
  <div class="partbody"><div><h2>${pu('about')}</h2>${!p.text[LANG]?`<p class="credit">${pu('enOnly')}</p>`:''}<div class="story">${ptext(p).map(x=>`<p>${esc(x)}</p>`).join('')}</div></div>
  <div><h2>${pu('details')}</h2><dl class="one">${p.facts.map(([k,v])=>`<div><dt>${pf(k)}</dt><dd><bdi>${esc(pv(v))}</bdi></dd></div>`).join('')}</dl></div></div>
  ${used.length?`<h2>${pu('usedIn')}</h2><p class="credit" style="margin:-16px 0 20px">${pu('usedNote')}</p><div class="grid">${used.map(card).join('')}</div>`:''}
  <div class="chips pager">${i>0?`<a class="chip" href="${partHref(l[i-1])}">${isRTL()?'→':'←'} <bdi>${esc(pname(l[i-1]))}</bdi></a>`:'<span></span>'}${i<l.length-1?`<a class="chip" href="${partHref(l[i+1])}"><bdi>${esc(pname(l[i+1]))}</bdi> ${isRTL()?'←':'→'}</a>`:''}</div>`;
  let cur=0;
  const show=()=>{
    const x=photos[cur];
    app.querySelector('#stage').innerHTML=x?`<img src="${url(x.src)}" alt="${esc(pname(p))}">`:`<div class="noph"><span dir="ltr">${esc(p.code.split(/ \/ | – /)[0])}</span><small>${pu('noPartPhoto')}</small></div>`;
    app.querySelector('#cred').innerHTML=x?cr(x):'';
    app.querySelector('#strip').innerHTML=photos.length>1?photos.map((y,k)=>`<button class="${k===cur?'on':''}" data-k="${k}"><img loading="lazy" src="${url(y.src)}" alt=""></button>`).join(''):'';
    app.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{cur=+b.dataset.k;show()});
    const im=app.querySelector('#stage img'); if(im)im.onclick=()=>lightbox(photos.map(y=>({src:y.src,caption:cr(y)})),cur);
  };
  show();
}
