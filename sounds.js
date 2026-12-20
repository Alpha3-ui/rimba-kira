'use strict';
let soundtrack=null, tuneGain=null, speaking=false, background=false, voiceID=0, voiceNode=null, duckTimer=null;
const cacheSounds={};
function context(){
 if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)();
 if(!background&&audioCtx.state==='suspended')audioCtx.resume().catch(()=>{});
 return audioCtx
}
function readClip(name){
 if(cacheSounds[name])return cacheSounds[name];
 const ctx=context(),encoded=clips[name],bytes=atob(encoded),arr=new Uint8Array(bytes.length);
 for(let i=0;i<arr.length;i++)arr[i]=bytes.charCodeAt(i);
 return cacheSounds[name]=new Promise((resolve,reject)=>ctx.decodeAudioData(arr.buffer,resolve,reject))
}
function fadeTrack(){
 if(!tuneGain)return;
 const now=audioCtx.currentTime, v=tuneGain.gain;
 v.cancelScheduledValues(now);
 v.setTargetAtTime(!state.tune?0:speaking ? .085 : screen==='game' ? .205 : .28,now,.12);
}
function playTune(){
 if(background||!state.tune)return;
 try{
 const ctx=context();
 if(!tuneGain){
 tuneGain=ctx.createGain();tuneGain.gain.value=0;tuneGain.connect(ctx.destination);
 readClip('piano').then(buf=>{
  const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(tuneGain);src.start(0);soundtrack=src;fadeTrack()
 }).catch(()=>{tuneGain=null})
 }else fadeTrack()
 }catch(e){}
}
function stopVoice(){
 voiceID++;speaking=false;clearTimeout(duckTimer);
 if(voiceNode){try{voiceNode.stop()}catch(e){}voiceNode=null}
 try{if(window.speechSynthesis&&window.speechSynthesis.speaking)window.speechSynthesis.cancel()}catch(e){}
 fadeTrack()
}
function welcome(name){
 stopVoice();
 if(!state.sound||background)return;
 const id=voiceID; speaking=true;fadeTrack();
 const done=()=>{if(voiceID===id){speaking=false;voiceNode=null;fadeTrack()}};
 duckTimer=setTimeout(done,6500);
 const message=name?'Hi, '+name+'! Let’s play Rimba Kira!':'Hi! Let’s play Rimba Kira!';
 
 if(name){
 try{
 
 if(window.speechSynthesis&&window.SpeechSynthesisUtterance){
 const voices=window.speechSynthesis.getVoices().filter(v=>v.localService&&/^en[-_]/i.test(v.lang));
 if(voices.length){
 const line=new SpeechSynthesisUtterance(message);
 line.voice=voices.find(v=>/zira|samantha|female/i.test(v.name))||voices[0];
 line.pitch=1.08;line.rate=.96;line.onend=done;line.onerror=()=>fallback();
 window.speechSynthesis.speak(line);return
 }
 }
 }catch(e){}
 }
 fallback();
 function fallback(){
 if(id!==voiceID)return;
 try{
 const ctx=context(); readClip('hello3').then(buf=>{
 if(id!==voiceID||background||!state.sound)return;
 voiceNode=ctx.createBufferSource();voiceNode.buffer=buf;voiceNode.connect(ctx.destination);
 voiceNode.onended=done;voiceNode.start(ctx.currentTime+.07)
 }).catch(done)
 }catch(e){done()}
 }
}
window.greetDone=()=>{speaking=false;fadeTrack()};
window.audioSleep=()=>{
 if(background)return;
 background=true;stopVoice();
 if(audioCtx)audioCtx.suspend().catch(()=>{})
};
window.audioWake=()=>{
 background=false;if(audioCtx&&(state.tune||state.sound))context();fadeTrack()
};
if(window.speechSynthesis)window.speechSynthesis.getVoices();
function tuneButton(){
 return round('tune',state.tune?'Matikan muzik':'Hidupkan muzik',state.tune?'note':'noteOff')
}
function audioButtons(){return '<div class="quick">'+tuneButton()+sound()+'</div>'}
function refreshAudio(){
 document.querySelectorAll('button[data-do="tune"]').forEach(b=>b.outerHTML=tuneButton());
 document.querySelectorAll('button[data-do="sound"]').forEach(b=>b.outerHTML=sound())
}
function profile(showBack){
 stopVoice();
 page('profile','<div class="nav">'+(showBack?round('home','Kembali','back'):shareButton())+audioButtons()+'</div><div class="entrance"><div class="intro"><div class="wordmark">'+logo()+'<span>TAHUN 2</span></div><div class="buddy">'+tiger()+'</div></div><form class="panel center" id="startForm"><h1>Jom main Rimba Kira!</h1><p>8 topik, sifir dan kuiz 1 minit</p><label for="playerName">Siapa nama kamu?</label><input id="playerName" type="text" aria-label="Nama pemain" placeholder="Nama panggilan" maxlength="32" autocomplete="off" autocapitalize="words" spellcheck="false" enterkeyhint="go"><button type="submit" class="btn primary">'+icon('play')+'Jom main!</button><button type="button" data-do="guest" class="btn sub">Main tanpa nama</button></form>'+installButton()+'<span id="netState" role="status"></span></div>');updateInstallUI();
 const input=$('#playerName');input.value=state.name||'';
 $('#startForm').addEventListener('submit',e=>{e.preventDefault();enter(input.value)})
}
function enter(name){
 name=name.replace(/[\x00-\x1f<>\u202a-\u202e\u2066-\u2069]/g,'').trim().replace(/\s+/g,' ').slice(0,32);
 const old=state.name||'',key=s=>'player:'+s.toLowerCase();
 // The first player inherits the local progress from version 1.0.
 if(state.started&&key(old)!==key(name)){
 state.players[key(old)]={scores:state.scores,best:state.best,games:state.games,plays:state.plays};
 const record=state.players[key(name)]||{scores:{},best:0,games:0,plays:0};
 Object.assign(state,record)
 }
 state.name=name;state.started=true;save();home();welcome(name);playTune();
 const text=document.createElement('div');text.className='hi';text.setAttribute('role','status');
 text.textContent=(name?'Hi, '+name+'!':'Hi!')+' Let’s play Rimba Kira!';
 $('.home .nav').after(text);setTimeout(()=>text.remove(),4000)
}



