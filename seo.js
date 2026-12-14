/* Search engines and link previews: after every page render, seo() writes the page's title,
   description, canonical address, language alternates, Open Graph tags and schema.org data.
   The published site names its real address in <meta name="site-origin">. */
const SEO_UI={
fa:{tag:'همهٔ پورشه‌ها از ۱۹۴۸ تا امروز',home:'عکس، مشخصات فنی، رنگ‌های کارخانه‌ای، موتورها، گیربکس‌ها، خط زمان تعاملی و آگهی‌های قدیمی پورشه.',
  model:(n,y,ps,k)=>`پورشه ${n} (${y})${ps?`، ${ps} اسب بخار`:''}: مشخصات فنی${k?`، ${k} عکس از کل خودرو`:''}، رنگ‌های کارخانه‌ای و آگهی‌های همان دوره.`,
  fam:(f,k,y)=>`همهٔ ${k} مدل پورشه ${f} از ${y} تا امروز؛ با عکس، مشخصات فنی، رنگ‌ها و داستان این خانواده.`,brand:'پورشه'},
en:{tag:'every Porsche since 1948',home:'Photos, specifications, factory colours, engines, gearboxes, an interactive timeline and vintage Porsche advertising.',
  model:(n,y,ps,k)=>`Porsche ${n} (${y})${ps?`, ${ps} PS`:''}: specifications${k?`, ${k} whole-car photos`:''}, factory colours and period advertising.`,
  fam:(f,k,y)=>`All ${k} Porsche ${f} models since ${y}: photos, specifications, colours and the story of the family.`,brand:'Porsche'},
es:{tag:'todos los Porsche desde 1948',home:'Fotos, especificaciones, colores de fábrica, motores, cajas de cambios, una línea de tiempo interactiva y publicidad clásica de Porsche.',
  model:(n,y,ps,k)=>`Porsche ${n} (${y})${ps?`, ${ps} CV`:''}: especificaciones${k?`, ${k} fotos del coche completo`:''}, colores de fábrica y publicidad de la época.`,
  fam:(f,k,y)=>`Los ${k} modelos Porsche ${f} desde ${y}: fotos, especificaciones, colores y la historia de la familia.`,brand:'Porsche'},
fr:{tag:'toutes les Porsche depuis 1948',home:'Photos, caractéristiques, couleurs d’usine, moteurs, boîtes de vitesses, une frise interactive et des publicités Porsche d’époque.',
  model:(n,y,ps,k)=>`Porsche ${n} (${y})${ps?`, ${ps} ch`:''} : caractéristiques${k?`, ${k} photos de la voiture entière`:''}, couleurs d’usine et publicités d’époque.`,
  fam:(f,k,y)=>`Les ${k} modèles Porsche ${f} depuis ${y} : photos, caractéristiques, couleurs et histoire de la famille.`,brand:'Porsche'},
de:{tag:'jeder Porsche seit 1948',home:'Fotos, technische Daten, Werksfarben, Motoren, Getriebe, eine interaktive Zeitleiste und historische Porsche-Werbung.',
  model:(n,y,ps,k)=>`Porsche ${n} (${y})${ps?`, ${ps} PS`:''}: technische Daten${k?`, ${k} Fotos des ganzen Autos`:''}, Werksfarben und Werbung aus der Zeit.`,
  fam:(f,k,y)=>`Alle ${k} Porsche-${f}-Modelle seit ${y}: Fotos, technische Daten, Farben und die Geschichte der Baureihe.`,brand:'Porsche'},
fi:{tag:'jokainen Porsche vuodesta 1948',home:'Kuvat, tekniset tiedot, tehdasvärit, moottorit, vaihteistot, interaktiivinen aikajana ja vanhat Porsche-mainokset.',
  model:(n,y,ps,k)=>`Porsche ${n} (${y})${ps?`, ${ps} hv`:''}: tekniset tiedot${k?`, ${k} kuvaa koko autosta`:''}, tehdasvärit ja aikansa mainokset.`,
  fam:(f,k,y)=>`Kaikki ${k} Porsche ${f} -mallia vuodesta ${y}: kuvat, tekniset tiedot, värit ja mallisarjan tarina.`,brand:'Porsche'},
ar:{tag:'كل سيارات بورشه منذ 1948',home:'صور ومواصفات وألوان المصنع والمحركات وعلب التروس وخط زمني تفاعلي وإعلانات بورشه القديمة.',
  model:(n,y,ps,k)=>`بورشه ${n} (${y})${ps?`، ${ps} حصانًا`:''}: المواصفات${k?`، ${k} صورة للسيارة كاملة`:''}، ألوان المصنع وإعلانات تلك الحقبة.`,
  fam:(f,k,y)=>`جميع طرازات بورشه ${f} الـ${k} منذ ${y}: صور ومواصفات وألوان وقصة العائلة.`,brand:'بورشه'}
};
SEO_UI['es-MX']=SEO_UI.es;
const LOCALE={fa:'fa_IR',en:'en_US',es:'es_ES','es-MX':'es_MX',fr:'fr_FR',de:'de_DE',fi:'fi_FI',ar:'ar_AR'};

window.seo=function(page,arg){
  // an unknown address shows the home page, so describe it as such
  if(!['models','racing','concepts','model','ads','timeline','engines','engine','gearboxes','gearbox','about'].includes(page)||(page==='model'&&!byId[arg]))page=arg='';
  const S=SEO_UI[LANG]||SEO_UI.en, site=t('title');
  const ORIGIN=document.querySelector('meta[name=site-origin]')?.content||location.origin;
  const abs=u=>ORIGIN+new URL(u,document.baseURI).pathname;
  const clip=s=>{s=String(s).replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();return s.length>160?s.slice(0,157).replace(/\s+\S*$/,'')+'…':s};
  const h1=app.querySelector('h1')?.textContent.trim()||site;
  const route='#/'+page+(arg?'/'+encodeURIComponent(arg):'');
  const crumbs=[[site,'#/']];
  let title=`${h1} | ${site}`, desc='', img='', type='website', ld=null;

  if(!page){title=`${site} – ${S.tag}`;desc=`${t('stats')(D.models.filter(m=>m.kind==='road').length,D.models.filter(m=>m.kind!=='road').length)}. ${S.home}`;
    ld={'@type':'WebSite',name:site,url:abs(toPath('#/')),inLanguage:LANG};}
  else if(page==='model'&&byId[arg]){const m=byId[arg], name=tr(m.name), y=years(m);
    title=`${S.brand} ${name} (${y}) | ${site}`;desc=S.model(name,y,m.ps,m.photos.length);
    if(cover(m))img=cover(m).src;type='article';
    const sec=m.kind==='road'?[tr(m.family),'#/models/'+encodeURIComponent(m.family)]:m.kind==='race'?[t('raceTitle'),'#/racing']:[t('conceptTitle'),'#/concepts'];
    crumbs.push(sec,[name,route]);
    ld={'@type':'Car',name:`Porsche ${m.name}`,brand:{'@type':'Brand',name:'Porsche'},manufacturer:{'@type':'Organization',name:'Porsche'},
      description:desc,url:abs(toPath(route)),...(m.start?{productionDate:String(m.start)}:{}),...(img?{image:abs(img)}:{}),
      ...(m.vmax?{speed:{'@type':'QuantitativeValue',value:+m.vmax||m.vmax,unitCode:'KMH'}}:{})};}
  else if(page==='models'&&arg){const l=D.models.filter(m=>m.kind==='road'&&m.family===arg);
    title=`${S.brand} ${tr(arg)} | ${site}`;desc=S.fam(tr(arg),l.length,Math.min(...l.map(m=>m.start)));crumbs.push([t('models'),'#/models'],[tr(arg),route]);}
  else if((page==='engine'||page==='gearbox')&&window.PARTS){const p=PARTS.find(x=>x.id===arg);
    const list=page==='engine'?['#/engines',pu('engines')]:['#/gearboxes',t('gearboxes')];
    if(p){title=`${h1} – ${list[1]} | ${site}`;desc=ptext(p);img=partPhotos(p)[0]?.src||'';type='article';crumbs.push([list[1],list[0]],[h1,route]);}}
  else{desc={models:hu('modelsD'),racing:hu('raceD'),concepts:hu('conD'),ads:hu('adsD'),timeline:hu('tlD'),engines:pu('enginesLead'),gearboxes:hu('gearD'),about:hu('aboutD')}[page]||'';
    crumbs.push([h1,route]);}
  if(!desc)desc=app.querySelector('.lead,p')?.textContent||S.home;
  desc=clip(desc);
  if(!img){const i=app.querySelector('img[src]:not([src^="data:"])');img=i?i.getAttribute('src'):'';}

  const head=document.head;
  const tag=(sel,make)=>head.querySelector(sel)||head.appendChild(make());
  const meta=(attr,key,val)=>{const m=tag(`meta[${attr}="${key}"]`,()=>{const e=document.createElement('meta');e.setAttribute(attr,key);return e});m.setAttribute('content',val)};
  document.title=title;
  meta('name','description',desc);
  const canon=abs(toPath(route));
  tag('link[rel=canonical]',()=>Object.assign(document.createElement('link'),{rel:'canonical'})).href=canon;
  head.querySelectorAll('link[hreflang]').forEach(l=>l.remove());
  [...Object.keys(LANGS),'x-default'].forEach(c=>{const l=document.createElement('link');l.rel='alternate';l.hreflang=c;
    l.href=abs(toPath(route,c==='x-default'?'fa':c));head.appendChild(l)});
  meta('property','og:type',type);meta('property','og:site_name',site);meta('property','og:title',title);
  meta('property','og:description',desc);meta('property','og:url',canon);meta('property','og:locale',LOCALE[LANG]||'en_US');
  meta('name','twitter:card',img?'summary_large_image':'summary');
  if(img)meta('property','og:image',abs(img));else head.querySelector('meta[property="og:image"]')?.remove();
  const graph=[...(ld?[ld]:[]),...(crumbs.length>1?[{'@type':'BreadcrumbList',itemListElement:crumbs.map(([n,r],i)=>({'@type':'ListItem',position:i+1,name:n,item:abs(toPath(r))}))}]:[])];
  tag('script#ld',()=>Object.assign(document.createElement('script'),{id:'ld',type:'application/ld+json'})).textContent=JSON.stringify({'@context':'https://schema.org','@graph':graph});
};
