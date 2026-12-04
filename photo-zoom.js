(() => {
const en=document.documentElement.lang==='en';
const dialog=document.createElement('dialog');
dialog.style.cssText='padding:0;border:0;background:transparent;color:white;width:100vw;height:100vh;max-width:100vw;max-height:100vh;margin:auto;overflow:auto';
dialog.setAttribute('aria-label',en?'Photo viewer':'Просмотр фотографии');
const style=document.createElement('style');style.textContent='dialog.site-photo-viewer::backdrop{background:rgba(0,0,0,.94)}';document.head.append(style);
dialog.className='site-photo-viewer';
const close=document.createElement('button');close.textContent='×';close.setAttribute('aria-label',en?'Close':'Закрыть');close.style.cssText='position:fixed;top:16px;right:20px;z-index:2;background:#222;color:white;border:1px solid #777;border-radius:50%;font-size:30px;width:48px;height:48px;cursor:pointer';
const full=document.createElement('img');full.style.cssText='display:block;margin:auto;max-width:96vw;max-height:94vh;object-fit:contain;cursor:zoom-in';
dialog.append(close,full);document.body.append(dialog);
function open(img){full.src=img.currentSrc||img.src;full.alt=img.alt;full.style.maxWidth='96vw';full.style.maxHeight='94vh';full.style.cursor='zoom-in';dialog.showModal();close.focus();}
close.onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close();};
full.onclick=()=>{const zoom=full.style.maxWidth==='none';full.style.maxWidth=zoom?'96vw':'none';full.style.maxHeight=zoom?'94vh':'none';full.style.cursor=zoom?'zoom-in':'zoom-out';};
document.querySelectorAll('main img').forEach(img=>{
 if(img.closest('dialog,.project-card,.listing-card,.featured-carousel,[data-lightbox],button')||img.closest('a')&&!/\.(webp|png|jpe?g|gif)(\?|$)/i.test(img.closest('a').href))return;
 img.style.cursor='zoom-in';img.tabIndex=0;img.setAttribute('role','button');img.setAttribute('aria-label',(en?'Enlarge photo: ':'Увеличить фотографию: ')+img.alt);
 img.addEventListener('click',e=>{e.preventDefault();open(img);});img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(img);}});
});
})();