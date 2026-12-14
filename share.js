/* Share button for model pages. On phones it opens the phone's own share sheet (which already
   lists Telegram, WhatsApp and the rest); elsewhere a small menu with Telegram, WhatsApp, X and
   copy link. The shared address is always the public one, also when the museum is opened from disk. */
const SHARE_UI={
fa:{share:'اشتراک‌گذاری',copy:'کپی لینک',copied:'لینک کپی شد'},
en:{share:'Share',copy:'Copy link',copied:'Link copied'},
es:{share:'Compartir',copy:'Copiar enlace',copied:'Enlace copiado'},
fr:{share:'Partager',copy:'Copier le lien',copied:'Lien copié'},
de:{share:'Teilen',copy:'Link kopieren',copied:'Link kopiert'},
fi:{share:'Jaa',copy:'Kopioi linkki',copied:'Linkki kopioitu'},
ar:{share:'مشاركة',copy:'نسخ الرابط',copied:'تم نسخ الرابط'}
};
SHARE_UI['es-MX']=SHARE_UI.es;
const sh=k=>(SHARE_UI[LANG]||SHARE_UI.en)[k];
const PUBLIC_SITE='https://aminsajedii.github.io/porsche-digital-museum/';

const SHARE_ICONS={
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 15V3m-4.5 4.5L12 3l4.5 4.5"/><path d="M8 11H6v10h12V11h-2"/></svg>',
  telegram:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.4 3.6 2.9 10.7c-1.1.4-1.1 1.9 0 2.2l4.6 1.5 1.7 5.4c.3.9 1.4 1.2 2.1.5l2.5-2.4 4.8 3.5c.8.6 2 .2 2.2-.8l3.1-14.9c.3-1.2-.9-2.2-2-1.7zM9.9 14.3l-.6 3.9-1.4-4.6 9.3-6z"/></svg>',
  whatsapp:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.6" d="M12 2.8a9.2 9.2 0 0 0-7.9 13.9L3 21l4.4-1.1A9.2 9.2 0 1 0 12 2.8z"/><path fill="currentColor" d="M8.7 7.4c.2-.4.5-.4.8-.4h.5c.2 0 .4 0 .5.4l.8 1.8c.1.3 0 .5-.1.6l-.5.7c-.2.2-.2.4 0 .6a7 7 0 0 0 2.6 2.4c.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.8.8c.3.1.4.3.4.5 0 .5-.2 1.3-.9 1.7-.6.4-1.6.6-3.1 0a9.7 9.7 0 0 1-4.6-4.3c-.6-1.2-.4-2.4.2-3z"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.3L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg>',
  link:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L12 5.6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></svg>',
  done:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'
};

/* the address of the page on the public site */
function shareUrl(){
  if(HOSTED){const c=document.querySelector('link[rel=canonical]');if(c)return c.href}
  return PUBLIC_SITE+toPath(curRoute()).slice(BASE.length);
}
function shareButton(){
  return `<div class="share"><button type="button" class="share-btn" aria-haspopup="true" aria-expanded="false">${SHARE_ICONS.share}<span>${sh('share')}</span></button>
  <div class="share-menu" role="menu" hidden>
    <a role="menuitem" data-net="telegram" target="_blank" rel="noopener">${SHARE_ICONS.telegram}<span>Telegram</span></a>
    <a role="menuitem" data-net="whatsapp" target="_blank" rel="noopener">${SHARE_ICONS.whatsapp}<span>WhatsApp</span></a>
    <a role="menuitem" data-net="x" target="_blank" rel="noopener">${SHARE_ICONS.x}<span>X</span></a>
    <button type="button" role="menuitem" data-net="copy">${SHARE_ICONS.link}<span>${sh('copy')}</span></button>
  </div></div>`;
}
/* wire the button inside root; text is what accompanies the link, e.g. "Porsche 911 T 2.4" */
function bindShare(root,text){
  const box=root.querySelector('.share'); if(!box)return;
  const btn=box.querySelector('.share-btn'), menu=box.querySelector('.share-menu');
  const open=o=>{menu.hidden=!o;btn.setAttribute('aria-expanded',o)};
  btn.onclick=async()=>{
    const url=shareUrl();
    if(navigator.share&&matchMedia('(pointer:coarse)').matches){
      try{await navigator.share({title:text,text,url})}catch{} return;
    }
    const u=encodeURIComponent(url), tx=encodeURIComponent(text);
    menu.querySelector('[data-net=telegram]').href=`https://t.me/share/url?url=${u}&text=${tx}`;
    menu.querySelector('[data-net=whatsapp]').href=`https://wa.me/?text=${encodeURIComponent(text+' '+url)}`;
    menu.querySelector('[data-net=x]').href=`https://x.com/intent/tweet?text=${tx}&url=${u}`;
    open(menu.hidden);
  };
  menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>open(false)));
  const copy=menu.querySelector('[data-net=copy]');
  copy.onclick=async()=>{
    const url=shareUrl();
    try{await navigator.clipboard.writeText(url)}catch{
      const ta=Object.assign(document.createElement('textarea'),{value:url});document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();
    }
    copy.innerHTML=`${SHARE_ICONS.done}<span>${sh('copied')}</span>`;copy.classList.add('done');
    setTimeout(()=>{copy.innerHTML=`${SHARE_ICONS.link}<span>${sh('copy')}</span>`;copy.classList.remove('done');open(false)},1600);
  };
  const away=e=>{if(!box.isConnected){document.removeEventListener('click',away);return}if(!box.contains(e.target))open(false)};
  document.addEventListener('click',away);
  box.addEventListener('keydown',e=>{if(e.key==='Escape'){open(false);btn.focus()}});
}
