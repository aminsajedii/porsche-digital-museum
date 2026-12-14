/* Mexican Spanish: the Spain version with local vocabulary */
(()=>{
  const mx=s=>s.replace(/\bcoches\b/g,'autos').replace(/\bCoches\b/g,'Autos').replace(/\bcoche\b/g,'auto').replace(/\bCoche\b/g,'Auto')
    .replace(/Caja de cambios/g,'Transmisión').replace(/Cajas de cambios/g,'Transmisiones').replace(/\bmarchas\b/g,'velocidades')
    .replace(/Berlina/g,'Sedán').replace(/berlina/g,'sedán').replace(/descapotable/g,'convertible').replace(/Paragolpes/g,'Defensas').replace(/Vídeo/g,'Video').replace(/Llantas|llantas/g,'rines').replace(/Catálogo/g,'Folleto').replace(/catálogos/g,'folletos')
    .replace(/([Ss]edán) deportiva/g,'$1 deportivo').replace(/Sedán larga/g,'Sedán largo').replace(/Primera sedán/g,'Primer sedán').replace(/Una sedán/g,'Un sedán').replace(/automática/g,'automática');
  const ui={...ES.ui};
  for(const k in ui)if(typeof ui[k]==='string')ui[k]=mx(ui[k]);
  ui.meText=ES.ui.meText.map(mx);
  ui.similar=(n,c)=>`${n} foto(s) de un color parecido (${c}); no es necesariamente el color de agencia.`;
  addLang('es-MX',{...ES,name:'Español (México)',map:mx(ES.map).replace('9|Transmisión','9|Transmisión').replace(/^181\|.*$/m,'181|911 (línea principal)'),ui,stories:ES.stories.map(mx),
    extra:{...ES.extra,'Cabriolet':'Convertible','SUV':'Camioneta SUV'},p:{...ES.p,about:'aprox. ',today:' a la fecha'}});
  LANGS.es.name='Español (España)';
})();
