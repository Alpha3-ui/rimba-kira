'use strict';
let pendingInstall=null, installedNow=false, cachedOK=false, noticeTimer;
const standalone=window.matchMedia('(display-mode: standalone)');
const ongoing=()=>installedNow||standalone.matches||!!navigator.standalone;
const mobileIcon='<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="3"/><path d="M10 18.5h4M9 10l2 2 4-4"/></svg>';
const shareIcon='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.5 10.5l7-4M8.5 13.5l7 4"/></svg>';
function shareButton(compact=false){
 return '<button type="button" class="share'+(compact?' compact':'')+'" data-web="share" aria-label="Kongsi pautan">'+shareIcon+(compact?'':'Kongsi')+'</button>'
}
const desktopIcon='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4m0-15v8m-3-3 3 3 3-3"/></svg>';
const ios=/iPhone|iPad|iPod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const phone=ios||/Android|Mobile/i.test(navigator.userAgent)||navigator.userAgentData?.mobile;
function installButton(compact=false){
 const label=compact?'Pasang':phone?'Pasang Rimba Kira':'Pasang di komputer';
 return '<button class="btn install'+(compact?' mini':'')+'" data-web="install" type="button"'+(ongoing()?' hidden':'')+'>'+(phone?mobileIcon:desktopIcon)+label+'</button>';
}
function phoneCard(){
 return '<aside class="phoneCard"><h2>'+mobileIcon+'Pasang di telefon</h2>'+
  '<img alt="Kod QR untuk membuka Rimba Kira di telefon" src="./rimba-qr.svg" width="205" height="205">'+
  '<p>Imbas kod QR dengan kamera telefon, kemudian tekan <b>Pasang Rimba Kira</b>.</p></aside>';
}
function updateInstallUI(){
 document.querySelectorAll('[data-web=install]').forEach(btn=>btn.hidden=ongoing());
 const offer=document.querySelector('.phoneCard');
 if(offer)offer.hidden=ongoing();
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
 const ua=navigator.userAgent;
 const embedded=/FBAN|FBAV|Instagram|; wv\)|Line\//i.test(ua);
 const safari=/Safari/i.test(ua)&&!/Chrome|Chromium|Edg|CriOS/i.test(ua);
 let steps;
 if(ios){
  steps=['Buka pautan ini dalam <b>Safari</b>.','Tekan <b>Kongsi</b>, kemudian <b>Tambah ke Skrin Utama</b>.','Hidupkan <b>Buka sebagai Apl</b> jika dipaparkan. Tekan <b>Tambah</b>.'];
 }else if(phone){
  steps=[embedded?'Tekan <b>Salin pautan</b> di bawah dan tampalkan dalam <b>Chrome</b>.':'Buka pautan dalam <b>Chrome</b> dan tekan menu <b>⋮</b>.','Pilih <b>Tambah pada skrin utama</b> atau <b>Pasang apl</b>.','Tekan <b>Pasang</b> untuk mengesahkan.'];
 }else if(safari && /Macintosh/.test(ua)){
  steps=['Dalam Safari, buka menu <b>Fail</b> (File).','Pilih <b>Tambah ke Dock</b> (Add to Dock).','Klik <b>Tambah</b> untuk menyimpan Rimba Kira.'];
 }else{
  steps=['Buka pautan ini dalam <b>Chrome</b> atau <b>Microsoft Edge</b>.','Klik ikon <b>Pasang</b> di sebelah kanan bar alamat.','Klik <b>Pasang</b> (Install) untuk mengesahkan.'];
 }
 sheet.querySelector('.support').innerHTML='<h2>'+(phone?'Pasang di telefon':'Pasang di komputer')+'</h2>'+
  '<ol>'+steps.map(s=>'<li>'+s+'</li>').join('')+'</ol>'+
  (!phone&&!safari?'<p>Dalam Chrome, anda juga boleh pilih <b>⋮ → Cast, save, and share → Install page as app</b>.</p>':'')+
  '<button class="btn install" id="direct" data-web="install" hidden>Pasang sekarang</button><button class="btn light" data-web="copy">Salin pautan</button>';
 updateInstallUI();
 if(!sheet.open)sheet.showModal();
}
async function install(){
 if(ongoing())return;
 if(!pendingInstall){how();return}
 const ev=pendingInstall;pendingInstall=null;
 const d=document.getElementById('help');if(d.open)d.close();
 try{
  await ev.prompt();const result=await ev.userChoice;
  if(result.outcome==='accepted'&&!installedNow)notifyPlayer('Pemasangan dimulakan.')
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
 startReleaseChecks();
});


// Keep the version shown on screen separate from the worker serving the next launch.
let releaseState = navigator.onLine ? 'checking' : 'offline';
let readyRelease = '', announcedRelease = '', releaseTimer;
let workerRegistration, checkingRelease = false;
const releaseLabels = {
 checking: 'Menyemak…', downloading: 'Memuat turun…', current: 'Terkini',
 offline: 'Luar talian', failed: 'Cuba semula', unsupported: 'Semak versi'
};
const releaseSymbols = {
 current: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
 ready: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 offline: '<path d="m3 3 18 18M2 9q2-2 5-3m4-1q6 0 11 4M5 13q3-3 6-3m-3 7q4-4 8 0M12 20h.1"/>',
 sync: '<path d="M20 5v6h-6M4 19v-6h6M4.5 9A8 8 0 0 1 20 11M4 13a8 8 0 0 0 15.5 2"/>'
};

function releaseNotice(message){
 const el=document.getElementById('releaseNotice');
 clearTimeout(releaseTimer);
 el.hidden=false;
 el.textContent=message;
 releaseTimer=setTimeout(()=>{el.hidden=true},5000);
}

function renderRelease(id){
 document.getElementById('releaseNotice').hidden=true;
 if(id!=='home' && id!=='profile')return;
 const chip=document.createElement('button');
 chip.type='button';
 chip.id='versionChip';
 chip.innerHTML='<span class="vNumber">Versi '+RIMBA_VERSION+'</span>'+
  '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"></svg>'+
  '<span class="vStatus" role="status"></span>';
 chip.onclick=()=>{
  if(readyRelease){location.reload();return}
  checkRelease(true);
 };
 if(id==='profile'){
  const entrance=document.querySelector('.entrance');
  if(!phone&&!ongoing())entrance.insertAdjacentHTML('beforeend',phoneCard());
  entrance.append(chip);
 }else{
  const tools=document.createElement('div');
  tools.className='homeTools';
  tools.append(chip);
  tools.insertAdjacentHTML('beforeend',installButton(true));
  document.getElementById('app').append(tools);
 }
 paintRelease();
}

function paintRelease(){
 const chip=document.getElementById('versionChip');
 if(!chip)return;
 const phase=readyRelease?'ready':releaseState;
 const label=readyRelease?'Kemas kini ke '+readyRelease:releaseLabels[phase];
 chip.dataset.phase=phase;
 if(chip.parentElement.classList.contains('homeTools'))chip.parentElement.classList.toggle('updating',!!readyRelease);
 chip.querySelector('.vStatus').textContent=label;
 chip.querySelector('svg').innerHTML=releaseSymbols[phase]||releaseSymbols.sync;
 chip.setAttribute('aria-label','Versi '+RIMBA_VERSION+'. '+label+(readyRelease?'':'. Semak kemas kini'));
 chip.title=readyRelease?label:'Semak kemas kini';
 if(readyRelease && readyRelease!==announcedRelease){
  announcedRelease=readyRelease;
  releaseNotice('Versi '+readyRelease+' tersedia! Tekan Kemas kini di bawah.');
 }
}

function setReleaseState(phase){
 releaseState=phase;
 paintRelease();
}

function workerVersion(worker){
 return new Promise((resolve,reject)=>{
  const channel=new MessageChannel();
  const timer=setTimeout(()=>{channel.port1.close();reject(new Error('No release response'))},5000);
  channel.port1.onmessage=event=>{
   clearTimeout(timer);
   channel.port1.close();
   resolve(event.data);
  };
  worker.postMessage('get-release',[channel.port2]);
 });
}

// A downloaded update can be used offline. Never reload an exercise or interrupt a timer.
async function readActiveWorker(){
 const worker=navigator.serviceWorker.controller;
 if(!worker)return;
 const version=await workerVersion(worker);
 if(worker!==navigator.serviceWorker.controller)return;
 cachedOK=true;
 updateInstallUI();
 readyRelease=version===RIMBA_VERSION?'':version;
 paintRelease();
}

function watchDownload(){
 const worker=workerRegistration.installing;
 if(!worker)return;
 setReleaseState('downloading');
 worker.addEventListener('statechange',()=>{
  if(worker.state==='redundant' && releaseState==='downloading'){
   setReleaseState(navigator.onLine?'failed':'offline');
  }
 });
}

async function checkRelease(manual=false){
 if(!('serviceWorker' in navigator)){
  setReleaseState('unsupported');
  if(manual)releaseNotice('Buka Rimba Kira dalam Chrome untuk menyemak kemas kini.');
  return;
 }
 if(!navigator.onLine){
  setReleaseState('offline');
  if(manual)releaseNotice('Sambung ke internet untuk menyemak kemas kini.');
  return;
 }
 if(checkingRelease||workerRegistration?.installing)return;
 checkingRelease=true;
 setReleaseState('checking');
 try{
  if(!workerRegistration){
   workerRegistration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'});
   workerRegistration.addEventListener('updatefound',watchDownload);
   watchDownload();
  }
  if(!workerRegistration.installing)await workerRegistration.update();
  if(workerRegistration.installing || workerRegistration.waiting)return;
  await readActiveWorker();
  if(!navigator.serviceWorker.controller)return;
  setReleaseState(navigator.onLine?'current':'offline');
  if(manual&&!readyRelease&&releaseState==='current'){
   releaseNotice('Versi '+RIMBA_VERSION+' ialah versi terkini.');
  }
 }catch{
  setReleaseState(navigator.onLine?'failed':'offline');
  if(manual)releaseNotice('Semakan gagal. Semak sambungan internet dan cuba lagi.');
 }finally{
  checkingRelease=false;
 }
}

function startReleaseChecks(){
 try{
  const key=saveKey+':lastRelease';
  const previous=localStorage.getItem(key);
  const upgraded=previous?previous!==RIMBA_VERSION:!!localStorage.getItem(saveKey);
  localStorage.setItem(key,RIMBA_VERSION);
  if(upgraded)releaseNotice('Berjaya dikemas kini ke versi '+RIMBA_VERSION+'!');
 }catch{}
 if('serviceWorker' in navigator){
  navigator.serviceWorker.addEventListener('controllerchange',async()=>{
   try{
    await readActiveWorker();
    if(!workerRegistration?.installing)setReleaseState(navigator.onLine?'current':'offline');
   }catch{setReleaseState(navigator.onLine?'failed':'offline')}
  });
  if(navigator.serviceWorker.controller)readActiveWorker().catch(()=>{});
 }
 window.addEventListener('offline',()=>setReleaseState('offline'));
 window.addEventListener('online',()=>checkRelease());
 const checkIfVisible=()=>{if(!document.hidden)checkRelease()};
 document.addEventListener('visibilitychange',checkIfVisible);
 window.addEventListener('pageshow',e=>{if(e.persisted)checkIfVisible()});
 setInterval(checkIfVisible,15*60*1000);
 checkRelease();
}
