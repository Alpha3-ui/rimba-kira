'use strict';
let pendingInstall=null, installedNow=false, cachedOK=false, noticeTimer;
const standalone=window.matchMedia('(display-mode: standalone)');
const ongoing=()=>installedNow||standalone.matches||!!navigator.standalone;
const mobileIcon='<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 18.5h4M9 10l2 2 4-4"/></svg>';
const shareIcon='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.5 10.5l7-4M8.5 13.5l7 4"/></svg>';
function shareButton(compact=false){
 return '<button type="button" class="share'+(compact?' compact':'')+'" data-web="share" aria-label="Kongsi pautan">'+shareIcon+(compact?'':'Kongsi')+'</button>'
}
function installButton(){
 return '<button class="btn install" data-web="install" type="button"'+(ongoing()?' hidden':'')+'>'+mobileIcon+'Pasang Rimba Kira</button>'
}
function updateInstallUI(){
 document.querySelectorAll('[data-web=install]').forEach(btn=>btn.hidden=ongoing());
 const tip=document.getElementById('netState');
 if(tip)tip.textContent=cachedOK?'Sedia dimainkan tanpa internet':'';
 const direct=document.getElementById('direct');
 if(direct)direct.hidden=!pendingInstall
}
function notifyPlayer(t){
 const toast=document.getElementById('notice');toast.textContent=t;toast.hidden=false;
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{toast.hidden=true},3700)
}
function how(){
 const sheet=document.getElementById('help');
 const apple=/iPhone|iPad|iPod/i.test(navigator.userAgent);
 const inside=/FBAN|FBAV|Instagram|; wv\)|Line\//i.test(navigator.userAgent);
 sheet.querySelector('.support').innerHTML='<h2>Pasang Rimba Kira</h2>'+
 (apple?'<p>Buka pautan ini dalam Safari. Tekan <b>Kongsi</b>, pilih <b>Tambah ke Skrin Utama</b> dan tekan <b>Tambah</b>.</p>':
 '<ol><li>Buka pautan ini dalam <b>Chrome</b> pada telefon Android.</li><li>Tekan menu <b>⋮</b> di penjuru atas.</li><li>Pilih <b>Pasang apl</b> atau <b>Tambah pada skrin utama</b> dan sahkan pemasangan.</li></ol>'+
 (inside?'<p>Jika dibuka dalam aplikasi lain, salin pautan dan tampal dalam Chrome.</p>':''))+
 '<button class="btn install" id="direct" data-web="install" hidden>Pasang sekarang</button><button class="btn light" data-web="copy">Salin pautan</button>';
 updateInstallUI();if(!sheet.open)sheet.showModal()
}
async function install(){
 if(ongoing())return;
 if(!pendingInstall){how();return}
 const ev=pendingInstall;pendingInstall=null;
 const d=document.getElementById('help');if(d.open)d.close();
 try{
  await ev.prompt();const result=await ev.userChoice;
  if(result.outcome==='accepted')notifyPlayer('Pemasangan dimulakan.')
 }catch(e){how()}
}
async function share(copyOnly=false){
 const url=new URL('./',location.href).href;
 if(!copyOnly&&navigator.share){
  try{await navigator.share({title:'Rimba Kira', text:'Jom main Rimba Kira! Latihan Matematik Tahun 2 dan kuiz sifir.',url});return}
  catch(e){if(e.name==='AbortError')return}
 }
 const d=document.getElementById('help');
 try{await navigator.clipboard.writeText(url);if(d.open)d.close();notifyPlayer('Pautan disalin.')}catch(e){
  d.querySelector('.support').innerHTML='<h2>Kongsi Rimba Kira</h2><p>Tekan lama pada pautan ini untuk menyalinnya.</p><input aria-label="Pautan permainan" readonly>';
  if(!d.open)d.showModal();const input=d.querySelector('input');input.value=url;input.select()
 }
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();pendingInstall=e;updateInstallUI()});
window.addEventListener('appinstalled',()=>{installedNow=true;pendingInstall=null;updateInstallUI();notifyPlayer('Rimba Kira sudah dipasang!')});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-web]');if(!b)return;
 if(b.dataset.web==='install')install();else share(b.dataset.web==='copy')
});
window.addEventListener('DOMContentLoaded',()=>{
 document.getElementById('closeHow').onclick=()=>document.getElementById('help').close();
 if(navigator.serviceWorker)navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).then(()=>navigator.serviceWorker.ready).then(()=>{cachedOK=true;updateInstallUI()}).catch(()=>{cachedOK=false});
});

