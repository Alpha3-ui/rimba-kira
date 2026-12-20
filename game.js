'use strict';
const saveKey='rimba-kira:'+new URL('./',location.href).pathname+':v1';
const $=s=>document.querySelector(s),root=$('#app'), modal=$('#modal');
$('#land').innerHTML=woods();
let audioCtx=null, state={scores:{},players:{},name:"",tune:true,sound:true,best:0,games:0,plays:0}, screen='home', unit=0,lesson=0,numTable=1,match=null,ticker=null,later=null,paused=false,tabPos=0,selection=[];
try{const data=JSON.parse(localStorage.getItem(saveKey));if(data&&data.scores)Object.assign(state,data)}catch(e){}
function save(){try{localStorage.setItem(saveKey,JSON.stringify(state))}catch(e){}}
function music(notes){
 if(!state.sound)return;
 try{
 context();
 if(background)return;
 notes.forEach((pitch,i)=>{
 const o=audioCtx.createOscillator(),v=audioCtx.createGain(),t=audioCtx.currentTime+i*.105;
 o.type='sine';o.frequency.value=pitch;v.gain.setValueAtTime(.001,t);v.gain.exponentialRampToValueAtTime(.12,t+.015);v.gain.exponentialRampToValueAtTime(.001,t+.25);
 o.connect(v);v.connect(audioCtx.destination);o.start(t);o.stop(t+.26)
 })}catch(e){}
}
const stars=k=>'<div class="stars">'+seq(3,i=>star(i<k))+'</div>';
const sum=(type,start,n)=>range(n,start).reduce((v,i)=>v+(state.scores[type+i]||0),0);
const total=()=>sum('L',0,24)+sum('S',1,12);
function round(action,label,ico){return '<button aria-label="'+label+'" class="round" data-do="'+action+'">'+icon(ico||action)+'</button>'}
function sound(){return round('sound',state.sound?'Matikan bunyi':'Hidupkan bunyi',state.sound?'sound':'mute')}
function button(action,txt,ico='next',cls='primary'){if(ico==='next')ico='';return '<button class="btn '+cls+'" data-do="'+action+'">'+txt+(ico?icon(ico):'')+'</button>'}
function homeBtn(){return round('home','Menu utama')}
function nav(title,small,back='back'){
 return '<div class="nav topnav">'+round(back,back==='pause'?'Jeda':'Kembali',back==='pause'?'pause':'back')+'<div class="navtitle">'+(small?'<small>'+small+'</small>':'')+'<h2>'+title+'</h2></div><div class="quick">'+sound()+homeBtn()+'</div></div>'
}
window.addEventListener('scroll',()=>{root.classList.toggle('shifted',window.scrollY>6)},{passive:true});
function page(id,html){
 screen=id;fadeTrack();root.className=id;root.innerHTML=html;window.scrollTo(0,0);modal.innerHTML='';$('#party').innerHTML='';
 renderRelease(id);
}
function home(){
 clearTime();paused=false;match=null;selection=[];closePop();
 let item=(id,col,img,title,sub)=>'<button class="door '+col+'" data-do="'+id+'">'+sticker(img)+'<span><strong>'+title+'</strong><small>'+sub+'</small></span><i>'+icon('next')+'</i></button>';
 page('home','<div class="nav">'+
 '<button data-do="prizes" class="count" aria-label="Koleksi bintang">'+star()+total()+'<span>/108</span></button><button class="avatar" aria-label="Nama pemain" data-do="profile">'+icon('user')+'<span></span></button>'+audioButtons()+'</div>'+
 '<div class="map"><div class="hero"><div class="brand">'+logo()+'<b>TAHUN 2</b></div><div class="mascot">'+tiger()+'</div></div>'+
 '<div class="doors">'+item('units','green','book','Latihan Matematik','8 topik Tahun 2')+item('tables','blue','cards','Dunia Sifir','Belajar sifir 1 hingga 12')+item('ready','orange','clock','Kuiz 1 Minit','Sifir campur 1 hingga 12')+
 '</div></div><div class="foot">'+shareButton(true)+'<button class="prize" data-do="prizes">'+sticker('trophy')+'Pencapaian</button>'+round('info','Panduan')+'</div>');$('.avatar span').textContent=state.name||'Nama';
}
function lessons(){
 page('units',nav('Latihan Matematik','PILIH TOPIK')+'<div class="unitgrid">'+units.map((u,i)=>
 '<button data-do="unit:'+i+'" class="unit color'+i%4+'">'+badge(i)+'<small>TOPIK '+(i+1)+'</small><strong>'+u[0]+'</strong><span>'+star()+sum('L',i*3,3)+' / 9</span></button>').join('')+'</div>'+button('mixed','Cabaran 8 topik','play','gold'))
}
function topic(i){
 unit=i;
 page('unit',nav('Topik '+(i+1),'TAHUN 2')+
 '<div class="panel center">'+badge(i)+'<h1>'+units[i][0]+'</h1><p>Pilih latihan. Setiap latihan ada 6 soalan.</p>'+
 '<div class="stack">'+seq(3,s=>'<button class="level" data-do="lesson:'+(i*3+s)+'"><b>'+(s+1)+'</b><span><strong>'+units[i][s+1]+'</strong>'+stars(state.scores['L'+(i*3+s)]||0)+'</span>'+icon('next')+'</button>')+
 '</div></div>'+button('units','Semua topik','book','light'))
}
function titleOf(t){return units[Math.floor(t/3)][t%3+1]}
function learn(t){
 lesson=t;unit=Math.floor(t/3);
 page('lesson',nav('Latihan '+(t%3+1),'TOPIK '+(unit+1))+'<div class="panel center">'+badge(unit)+'<h1>'+titleOf(t)+'</h1><div class="example"><span class="tag">CONTOH</span>'+samplePic(t)+'<h2>'+sample[t][0]+'</h2><p>'+sample[t][1]+'</p></div><p>6 soalan • Tiada had masa</p>'+button('begin','Mula latihan','play')+'</div>')
}
function theme(n){return 'hue'+Math.min(n,13-n)}
function tables(){
 page('tables',nav('Dunia Sifir','LATIHAN DARAB')+'<div class="panel center"><h1>Pilih sifir</h1><p>Belajar dahulu, kemudian cuba kuiz.</p><div class="times">'+
 seq(12,i=>'<button class="pick '+theme(i+1)+'" aria-label="Sifir '+(i+1)+'" data-do="table:'+(i+1)+'">'+(i+1)+stars(state.scores['S'+(i+1)]||0)+'</button>')+
 '</div>'+button('poster','Carta semua sifir','book','allfacts')+'</div><button class="challenge" data-do="ready">'+sticker('clock')+'<div><h2>Kuiz 1 Minit</h2><p>Sifir campur 1 hingga 12</p></div><span class="round">'+icon('play')+'</span></button>')
}
function eqRow(k,n,clickable){
 const tag=clickable?'button':'span';
 return '<'+tag+' class="timesrow"'+(clickable?' data-do="fact:'+k+'"':'')+'><span>'+k+'</span> × <b>'+n+'</b> = <strong>'+k*n+'</strong></'+tag+'>'
}
function poster(){
 page('poster',nav('Carta sifir','DUNIA SIFIR')+'<p class="readtip">Sentuh lajur untuk berlatih.</p><div class="matrix">'+range(12).map(n=>
 '<button class="column '+theme(n)+'" data-do="table:'+n+'"><strong>Sifir '+n+'</strong>'+range(12).map(k=>eqRow(k,n,false)).join('')+'</button>').join('')+'</div>')
}
function table(n){
 numTable=n;
 page('table',nav('Dunia Sifir',n>10?'SIFIR TAMBAHAN':'JADUAL DARAB')+
 '<section class="single '+theme(n)+'"><header>'+(n===1?'<i></i>':round('table:'+(n-1),'Sifir sebelumnya','back'))+'<strong>Sifir '+n+'</strong>'+(n===12?'<i></i>':round('table:'+(n+1),'Sifir seterusnya','next'))+'</header><div class="factlist">'+range(12).map(k=>eqRow(k,n,true)).join('')+'</div></section><div class="training">'+button('train','Mula latihan','play')+'<p>12 soalan • Tiada had masa</p></div><p class="readtip">Sentuh baris untuk lihat kumpulan titik.</p>')
}
function fact(b,base=numTable){
 popup('Sifir '+base,'<div class="dots" style="grid-template-columns:repeat('+base+',1fr)">'+seq(base*b,()=>'<i></i>')+'</div><h2>'+b+' × '+base+' = '+(screen==='game'?'?':base*b)+'</h2><p>'+b+' baris dengan '+base+' titik setiap baris.</p>'+button('close','Faham','check'))
}
function ready(){
 page('ready',nav('Kuiz 1 Minit','SIFIR CAMPUR')+'<div class="panel center">'+sticker('clock')+'<h1>Sedia berlumba?</h1><p>Jawab seberapa banyak soalan sifir 1 hingga 12 dalam <b>60 saat</b>.</p><div class="record">'+icon('crown')+'Rekod terbaik <b>'+state.best+' betul</b></div>'+button('quiz','Mula kuiz','play','gold')+button('tables','Latihan sifir','book','sub')+'</div>')
}
function prizes(){
 const done=(prefix,n,start)=>range(n,start).filter(i=>state.scores[prefix+i]).length;
 page('prizes',nav('Pencapaian','KOLEKSI SAYA')+'<div class="panel center">'+sticker('trophy')+'<h1>'+total()+' / 108 bintang</h1><div class="stats"><div><b>'+done('L',24,0)+'/24</b>Latihan</div><div><b>'+done('S',12,1)+'/12</b>Sifir</div><div><b>'+state.best+'</b>Rekod kuiz</div></div><h2>Lencana rimba</h2><p>Lengkapkan satu latihan dalam setiap topik untuk mendapat lencana.</p><div class="badges">'+seq(8,i=>'<button data-do="unit:'+i+'" class="'+(sum('L',i*3,3)?'won':'')+'">'+badge(i)+'<small>Topik '+(i+1)+'</small></button>')+'</div>'+button('home','Menu utama','home')+'</div>')
}
function info(){
 page('info',nav('Panduan','RIMBA KIRA')+'<div class="panel guide">'+installButton()+shareButton()+'<h2>Cara bermain</h2><p><b>Latihan Matematik</b> ada 8 topik. Baca contoh dahulu. Sentuh Petunjuk jika perlu. Selepas menjawab, baca penerangan dan cuba semula soalan yang tersilap.</p><p><b>Dunia Sifir</b> meliputi sifir 1 hingga 12. Sifir 11 dan 12 ialah cabaran tambahan. Dalam <b>Kuiz 1 Minit</b>, setiap jawapan betul mendapat satu mata. Jeda menghentikan masa. Tekan ikon rumah untuk kembali ke menu utama. Latihan yang belum selesai akan bermula semula.</p><h2>Kumpul bintang</h2><p>Setiap latihan dan sifir memberi sehingga 3 bintang. Lengkapkan satu set untuk 1 bintang, jawab sekurang-kurangnya dua pertiga dengan betul untuk 2, atau jawab semuanya dengan betul untuk 3. Markah terbaik disimpan.</p><h2>Untuk ibu bapa</h2><p>Soalan asli berpandukan Matematik Tahun 2 SK, KSSR Semakan 2017. Rujukan termasuk Buku Teks Jilid 1 dan 2 serta Buku Aktiviti Matematik Tahun 2 SK terbitan Dewan Bahasa dan Pustaka. Ini latihan tambahan yang dibina secara bebas.</p><p>Nama dan rekod setiap pemain disimpan dalam pelayar pada peranti ini. Gunakan nama panggilan sahaja. Versi web dan APK mempunyai rekod berasingan. Sentuh nama pada menu utama untuk menukar pemain. Ikon nota mengawal muzik. Ikon pembesar suara mengawal sapaan dan kesan bunyi. Sebutan nama bergantung pada suara bahasa Inggeris luar talian yang tersedia. Memadam data laman juga memadam rekod.</p><p>Rimba Kira Web • Fon Fredoka dan Nunito di bawah SIL Open Font License 1.1.</p>'+button('home','Menu utama','home')+'</div>')
}
function popup(title,content){
 modal.innerHTML='<div class="shade"><div role="dialog" aria-modal="true" class="panel center pop"><div class="popnav"><h1>'+title+'</h1>'+homeBtn()+'</div>'+content+'</div></div>';document.body.classList.add('overlay');root.setAttribute('aria-hidden','true')
}
function closePop(){modal.innerHTML='';document.body.classList.remove('overlay');root.removeAttribute('aria-hidden')}
function clearTime(){clearInterval(ticker);clearTimeout(later);ticker=later=null}
function start(kind,qs){
 clearTime();paused=false;
 let isQuiz=kind==='quiz';
 match={kind,qs,isQuiz,pos:0,score:0,miss:[],locked:false,left:60000,deck:isQuiz?deck():null,finish:false};
 if(isQuiz){match.end=performance.now()+60000;ticker=setInterval(tick,70)}
 question()
}
function question(){
 let m=match,q;
 if(m.isQuiz){if(!m.deck.length)m.deck=deck();let p=m.deck.shift();q=multi(p[0],p[1],true)}
 else q=m.qs[m.pos];
 m.q=q;m.locked=false;selection=[];
 let title=({lesson:titleOf(lesson),train:'Sifir '+numTable,quiz:'Kuiz 1 Minit',mixed:'Cabaran 8 topik',review:'Cuba semula'})[m.kind];
 let small=m.isQuiz?'SIFIR CAMPUR':('SOALAN '+(m.pos+1)+' / '+m.qs.length);
 let isMult=!!q.a;
 const longest=Math.max(...q.choices.map(v=>v.length));const large=(q.big||'').replace(/<[^>]+>/g,'').length;
 let arena='<section class="question '+(isMult?'multi':'')+'"><div class="prompt">'+(isMult?(m.isQuiz?'Pilih jawapan betul':'Berapakah hasil darab?'):q.prompt)+'</div>'+(q.pic||'')+(q.big?'<div class="expression '+(large>15?'long':large>10?'med':'')+'">'+q.big+'</div>':'')+'</section>';
 let answers=q.kind?'<div class="activity"></div>':'<div class="answers '+(q.choices.length===3?'three':'')+'">'+q.choices.map((v,i)=>'<button data-do="answer:'+i+'" class="choice '+(longest>9?'tiny':longest>5?'small':'')+'">'+v+'</button>').join('')+'</div>';
 page('game',nav(title,small,'pause')+'<div class="status"><span class="score">'+icon('check')+'<b id="score">'+m.score+'</b> betul</span><div class="track"><div id="bar" style="width:'+(m.isQuiz?100:m.pos/m.qs.length*100)+'%"></div></div>'+(m.isQuiz?'<span id="time">'+icon('time')+'<b>60</b></span>':'')+'</div>'+
 '<div class="panel task '+(m.isQuiz?'timed':'')+'">'+arena+answers+'<div id="response" aria-live="polite">'+(m.isQuiz?'':button('hint','Petunjuk','bulb','hint'))+'</div></div>');
 if(q.kind)activity();if(m.isQuiz)tick();
}
function activity(){
 let q=match.q,el=$('.activity'),isPaint=q.kind==='paint';
 el.innerHTML=(isPaint?'<div class="tiles" style="grid-template-columns:repeat('+Math.min(5,q.total)+',1fr)">'+seq(q.total,i=>'<button data-do="toggle:'+i+'" aria-label="Petak '+(i+1)+'" aria-pressed="'+selection.includes(i)+'" class="'+(selection.includes(i)?'painted':'')+'">'+(selection.includes(i)?icon('check'):'')+'</button>')+'</div><p>'+selection.length+' daripada '+q.total+' petak</p>':
 '<div class="ordered">'+seq(4,i=>'<b>'+(selection[i]||'…')+'</b>')+'</div><div class="toOrder">'+q.choices.map((v,i)=>'<button data-do="order:'+i+'" '+(selection.includes(v)?'disabled':'')+'>'+v+'</button>').join('')+'</div>')+
 '<div class="checkrow">'+round('clear','Padam','retry')+'<button class="btn primary" data-do="submit" '+((isPaint?selection.length===0:selection.length!==4)?'disabled':'')+'>Semak '+icon('check')+'</button></div>'
}
function hint(){if(match.q.a){fact(match.q.b,match.q.a);return} $('#response').innerHTML='<div class="hintbox">'+icon('bulb')+'<span>'+match.q.hint+'</span></div>';reveal()}
function reveal(){requestAnimationFrame(()=>{if(root.getBoundingClientRect().bottom>window.innerHeight+1)window.scrollTo(0,root.scrollHeight)})}
function answer(index){
 let m=match;if(!m||m.locked||paused||m.finish)return;
 if(m.isQuiz&&performance.now()>=m.end){finish();return}
 let q=m.q,v=q.kind?(q.kind==='order'?selection.join(', '):String(selection.length)):q.choices[index],yes=v===q.correct;
 m.locked=true;if(yes)m.score++;else m.miss.push(q);
 $('#score').textContent=m.score;
 if(!m.isQuiz)$('#bar').style.width=((m.pos+1)/m.qs.length*100)+'%';
 document.querySelectorAll('.choice').forEach((el,i)=>{el.disabled=true;if(q.choices[i]===q.correct)el.classList.add('correct');else if(i===index)el.classList.add('incorrect');else el.classList.add('faded')});
 if(q.kind){document.querySelectorAll('.activity button').forEach(b=>b.disabled=true);$('.checkrow').remove()}
 music(yes?[554,784]:[330,262]);
 let corr=q.kind==='paint'?q.correct+' petak':q.correct;
 $('#response').innerHTML='<div class="feedback '+(yes?'yes':'no')+'"><strong>'+icon(yes?'check':'bulb')+(yes?pick(['Bagus!','Tepat!','Betul!','Hebat!']):'Jawapan betul ialah '+corr+'.')+'</strong>'+(!m.isQuiz?'<div>'+q.why+'</div>':'')+'</div>'+(!m.isQuiz?button('next',m.pos+1===m.qs.length?'Lihat keputusan':'Seterusnya'):'');
 if(m.isQuiz){later=setTimeout(next,yes?420:970)}else reveal()
}
function next(){
 if(paused||!match||match.finish||!match.locked)return;
 match.pos++;
 if(match.isQuiz?performance.now()>=match.end:match.pos===match.qs.length)finish();else question()
}
function tick(){
 let m=match;if(!m||!m.isQuiz||paused||m.finish)return;
 m.left=Math.max(0,m.end-performance.now());if(m.left<=0)return finish();
 $('#time b').textContent=Math.ceil(m.left/1000);
 $('#bar').style.width=m.left/600+'%';
 if(m.left<=10000){$('#time').classList.add('red');$('#bar').classList.add('low')}
}
function pause(){
 let m=match;if(!m||m.finish||paused)return;
 if(m.isQuiz){tick();if(m.finish)return}
 paused=true; clearTime();popup('Rehat sebentar',badge(5)+button('resume','Sambung','play')+button('exit',m.isQuiz?'Keluar daripada kuiz':'Keluar daripada latihan','close','sub'))
}
function resume(){
 closePop();paused=false;let m=match;
 if(m.isQuiz){m.end=performance.now()+m.left;ticker=setInterval(tick,70);if(m.locked)later=setTimeout(next,350)}
}
function finish(){
 let m=match;if(!m||m.finish)return;clearTime();m.finish=true;
 const full=m.score===m.qs.length,n=full?3:m.score>=m.qs.length*2/3?2:1,key=m.kind==='train'?'S'+numTable:m.kind==='lesson'?'L'+lesson:'';
 let best=m.score>state.best, first=key&&m.kind==='lesson'&&!sum('L',unit*3,3);
 if(key)state.scores[key]=Math.max(n,state.scores[key]||0);
 if(m.isQuiz){state.best=Math.max(m.score,state.best);state.games++}else state.plays++;
 save();music(m.score?[523,659,784,1046]:[392,523]);
 let title=m.isQuiz?(best?'Rekod baharu!':'Masa tamat!'):full?'Cemerlang!':m.score?'Bagus, teruskan!':'Terus mencuba!';
 let msg=m.isQuiz?'Rekod terbaik kamu ialah '+state.best+' betul.':first?'Kamu dapat lencana Topik '+(unit+1)+'!':full?'Semua jawapan betul!':'Jom cuba lagi soalan yang tersilap.';
 let actions=(m.miss.length?button('review','Ulang soalan tersilap','retry'):'');
 if(m.kind==='lesson'&&lesson<23)actions+=button('lesson:'+(lesson+1),'Latihan seterusnya','next',m.miss.length?'light':'primary');
 if(m.kind==='train'&&numTable<12)actions+=button('table:'+(numTable+1),'Sifir '+(numTable+1),'next',m.miss.length?'light':'primary');
 if(m.kind!=='review'||!m.miss.length)actions+=button('again',m.isQuiz?'Main lagi':'Ulang latihan','retry','light');
 page('finish',nav('Keputusan',m.isQuiz?'KUIZ 1 MINIT':'RIMBA KIRA')+'<div class="panel center result">'+(first?badge(unit):sticker('trophy'))+'<h1>'+title+'</h1>'+(key?stars(n):'')+'<div class="resultnum">'+m.score+'<span> / '+(m.isQuiz?m.score+m.miss.length:m.qs.length)+' betul</span></div><p>'+msg+'</p><div class="stack">'+actions+button('home','Menu utama','home','sub')+'</div></div>');
 if(m.score)$('#party').innerHTML=seq(30,i=>'<i style="left:'+rand(1,98)+'%;background:'+['#ffc826','#f5616b','#9de843','#4ccafa','#a97bf8'][i%5]+';animation-delay:'+rand(0,55)*.01+'s"></i>')
}
function exitMatch(){
 let kind=match&&match.kind;clearTime();match=null;paused=false;closePop();
 if(kind==='train')tables();else if(kind==='lesson')topic(unit);else if(kind==='quiz')ready();else if(kind==='mixed')lessons();else home()
}
window.sleepGame=()=>{if(screen==='game')pause();window.audioSleep()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)window.sleepGame();else window.audioWake()});
window.goBack=()=>{
 if(paused)resume();else if(modal.innerHTML)closePop();else if(screen==='game')pause();else if(screen==='finish')exitMatch();else if(screen==='home'||(screen==='profile'&&!state.started))return false;
 else if(screen==='unit')lessons();else if(screen==='lesson')topic(unit);else if(screen==='table'||screen==='poster')tables();else home();return true
};
document.addEventListener('keydown',e=>{if(e.key==='Escape')window.goBack()});
document.addEventListener('click',e=>{
 let btn=e.target.closest('button[data-do]');if(!btn||btn.disabled||(!modal.contains(btn)&&modal.innerHTML))return;
 let [id,param]=btn.dataset.do.split(':'),i=Number(param);
 if(id!=='tune'&&id!=='guest'&&screen!=='profile')playTune();if(!['answer','submit','sound','tune','guest'].includes(id))music([440]);
 const actions={
 home,poster,profile:()=>profile(true),guest:()=>enter(''),units:lessons,unit:()=>topic(i),lesson:()=>learn(i),tables,table:()=>table(i),fact:()=>fact(i),ready,prizes,info,
 back:window.goBack, pause,resume,exit:exitMatch,close:closePop,
 sound:()=>{state.sound=!state.sound;if(!state.sound)stopVoice();save();refreshAudio();music([523,659])},
 tune:()=>{state.tune=!state.tune;save();refreshAudio();if(state.tune)playTune();fadeTrack()},
 begin:()=>start('lesson',series(lesson)),mixed:()=>start('mixed',mix(range(8,0)).map(n=>practice(n*3+rand(0,2),rand(0,5)))),
 train:()=>start('train',range(12).map(b=>multi(numTable,b,false))),quiz:()=>start('quiz',[]),
 answer:()=>answer(i),hint,next,submit:()=>answer(-1),
 review:()=>start('review',match.miss.map(q=>Object.assign({},q,{choices:mix(q.choices)}))),
 again:()=>{let k=match.kind;if(k==='lesson')actions.begin();if(k==='train')actions.train();if(k==='mixed')actions.mixed();if(k==='quiz')ready();if(k==='review')start(k,match.qs)},
 clear:()=>{selection=[];activity()},order:()=>{selection.push(match.q.choices[i]);activity()},
 toggle:()=>{if(selection.includes(i))selection=selection.filter(n=>n!==i);else selection.push(i);activity()}
 }; if(actions[id])actions[id]()
});
profile(false);
