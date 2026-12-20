'use strict';
const units=[
 ['Nombor hingga 1 000','Kenali nombor','Pola dan susunan','Banding dan bundar'],
 ['Operasi asas','Tambah dan tolak','Darab dan bahagi','Masalah harian'],
 ['Pecahan dan perpuluhan','Pecahan bergambar','Perpuluhan','Banding nilai'],
 ['Wang','Kenali wang','Jual beli','Simpan dan kongsi'],
 ['Masa dan waktu','Baca jam','Jam dan minit','Jadual harian'],
 ['Ukuran dan sukatan','Panjang','Jisim','Isi padu cecair'],
 ['Ruang','Bentuk 2D','Bentuk 3D','Bentangan dan permukaan'],
 ['Pengurusan data','Kumpul data','Baca carta palang','Banding data']
];
const sample=[
 ['436 = 400 + 30 + 6','4 ratus, 3 puluh dan 6 sa membentuk 436.'],
 ['5, 10, 15, 20','Tambah 5 setiap kali. Nombor seterusnya ialah 25.'],
 ['67 → 70','Untuk bundar kepada puluh terdekat, lihat digit sa. Jika 5 atau lebih, naik ke puluh seterusnya.'],
 ['34 + 25 = 59','Tambah 20 dahulu, kemudian tambah 5.'],
 ['3 × 4 = 12','3 kumpulan yang ada 4 biji setiap satu. Jadi, 4 + 4 + 4 = 12.'],
 ['20 − 6 = 14','Ada 20 biji guli. Jika 6 diberi kepada kawan, baki guli ialah 14.'],
 ['2/5','2 daripada 5 bahagian yang sama besar diwarnakan.'],
 ['3/10 = 0.3','Tiga persepuluh ditulis sebagai 0.3.'],
 ['4/10 > 0.2','4/10 sama dengan 0.4. Empat persepuluh lebih besar daripada dua persepuluh.'],
 ['RM1 = 100 sen','Dua keping syiling 50 sen sama nilainya dengan RM1.'],
 ['RM5 − RM2 = RM3','Bayar RM5 untuk jus berharga RM2. Baki yang diterima ialah RM3.'],
 ['RM12 ÷ 3 = RM4','Apabila RM12 dibahagi sama rata antara 3 orang, setiap orang dapat RM4.'],
 ['Pukul 3:15','Jarum pendek menunjukkan jam. Jarum panjang pada angka 3 menunjukkan 15 minit.'],
 ['1 jam = 60 minit','Setengah jam ialah 30 minit. Suku jam ialah 15 minit.'],
 ['8:00 → 8:30','Dari pukul 8:00 hingga 8:30, 30 minit telah berlalu.'],
 ['Panjang pensel','Mulakan pada tanda 0. Baca tanda di hujung pensel dalam sentimeter (cm).'],
 ['500 g + 200 g = 700 g','Gram (g) untuk benda ringan seperti epal. Kilogram (kg) sesuai untuk jisim badan.'],
 ['200 mℓ + 100 mℓ = 300 mℓ','Lihat paras air pada skala. Kita menyukat dalam mililiter (mℓ) atau liter (ℓ).'],
 ['Segi tiga','Segi tiga mempunyai 3 sisi lurus dan 3 bucu.'],
 ['Kubus','Kubus mempunyai 6 permukaan rata yang sama besar. Semuanya segi empat sama.'],
 ['Bentangan kubus','Enam segi empat sama ini boleh dilipat menjadi satu kubus.'],
 ['Gundal','Setiap garis mewakili satu objek. Garis kelima melintasi empat garis yang lain.'],
 ['Carta palang','Baca nombor pada aras puncak palang. Palang paling tinggi menunjukkan bilangan paling banyak.'],
 ['8 − 5 = 3','Untuk mencari beza, tolak bilangan yang kecil daripada bilangan yang besar.']
];
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[rand(0,a.length-1)];
function mix(items){
 const a=items.slice(); for(let i=a.length-1;i>0;i--){let j=rand(0,i);[a[i],a[j]]=[a[j],a[i]]} return a
}
const range=(n,a=1)=>Array.from({length:n},(_,i)=>i+a);
const fmt=x=>x===1000?'1 000':String(x);
function ask(prompt,ans,others,hint,why,pic='',big=''){
 const correct=String(ans),alts=Array.from(new Set(others.map(String))).filter(a=>a!==correct);
 return {prompt,correct,choices:mix([correct].concat(mix(alts).slice(0,3))),hint,why,pic,big};
}
function num(prompt,ans,hint,why,pic='',big='',unit='',step=1,max=1000){
 let options=[];
 for(let i=1;i<=4;i++)for(let s of [1,-1]){let v=ans+step*i*s;if(v>=0&&v<=max)options.push(v)}
 if(step===1&&ans>10)options=options.slice(0,4).concat([ans-10,ans+10].filter(v=>v>=0&&v<=max));
 return ask(prompt,fmt(ans)+unit,options.map(v=>fmt(v)+unit),hint,why,pic,big)
}
function paint(n,d){return '<div class="strip">'+seq(d,i=>'<b class="'+(i<n?'filled':'')+'"></b>')+'</div>'}
function interactive(prompt,n,d,hint,why,kind){
 return {prompt,correct:String(n),choices:[],hint,why,pic:'',big:'',kind,total:d}
}
function clockPic(h,m){
 const hand=(deg,size,w,c)=>'<path d="M80 80v-'+size+'" transform="rotate('+deg+' 80 80)" stroke="'+c+'" stroke-linecap="round" stroke-width="'+w+'"/>';
 return svg('160 160','<circle cx="80" cy="80" r="76" fill="#fffaf0" stroke="#148982" stroke-width="6"/>'+
 seq(60,i=>'<path d="M80 10v'+(i%5?4:8)+'" transform="rotate('+(6*i)+' 80 80)" stroke="#3f6367" stroke-width="'+(i%5?1:2.5)+'"/>')+
 seq(12,i=>'<text text-anchor="middle" x="'+(80+51*Math.sin(i*Math.PI/6))+'" y="'+(85-51*Math.cos(i*Math.PI/6))+'" font-size="15" fill="#244856">'+(i||12)+'</text>')+
 hand(30*h+m/2,32,7,'#23425a')+hand(6*m,60,4,'#eb563c')+'<circle cx="80" cy="80" r="4.5" fill="#123e44"/>','clockpic')
}
const timeStr=(h,m)=>((h+Math.floor(m/60)-1)%12+1)+':'+String(m%60).padStart(2,'0');
function ruler(a,b){return svg('300 85','<rect x="7" y="36" width="286" height="45" rx="6" fill="#ffdb74"/>'+
 seq(56,i=>'<path d="M'+(12+i*5)+' 36v'+(i%5?7:16)+'" stroke="#67431e" stroke-width="1.6"/>')+
 seq(12,i=>'<text text-anchor="middle" font-size="14" x="'+(12+i*25)+'" y="69" fill="#68412b">'+i+'</text>')+
 '<path d="M'+(12+25*a)+' 8H'+(25*b-3)+'l15 10 -15 10H'+(12+25*a)+'Z" fill="#f67756" stroke="#863d33" stroke-width="2"/><path d="M'+(12+a*25)+' 29v10M'+(12+b*25)+' 20v19" stroke-dasharray="3 2" stroke="#035153" stroke-width="2"/>','widepic')}
function jug(n){
 return svg('200 146','<path d="M142 27Q213 42 140 98" stroke="#51afa9" stroke-width="9" fill="none"/><path d="M50 5V132Q50 140 60 140H132Q142 140 142 130V5" fill="#e5fbff" stroke="#51afa9" stroke-width="4"/><path d="M53 137V'+(136-12*n)+'H139V137Z" fill="#72d6ff"/>'+
 seq(10,i=>'<path d="M52 '+(124-i*12)+'h'+(i%2?21:11)+'" stroke="#214556" stroke-width="2"/>'+(i%2?'<text fill="#1d4755" x="82" y="'+(128-i*12)+'" font-size="13">'+(i+1)*100+'</text>':''))+'<text x="10" y="24" fill="#295164">mℓ</text>','clockpic')
}
function tally(n){return svg('200 58',seq(n,i=>{let x=11+Math.floor(i/5)*63;if(i%5===4)return '<path d="M'+(x-4)+' 47l46 -36" stroke="#f46444" stroke-width="4"/>';return '<path d="M'+(x+12*(i%5))+' 10v38" stroke="#276573" stroke-width="4"/>'}),'widepic')}
function chart(values){
 return svg('274 157','<text x="25" y="13" font-size="13" fill="#36575a">Bilangan buku</text>'+
 seq(11,i=>'<text x="18" y="'+(129-i*10)+'" font-size="12" text-anchor="end" fill="#36575a">'+i+'</text><path d="M25 '+(125-i*10)+'h240" stroke="#bfd7d8"/>')+
 seq(3,i=>'<rect x="'+(43+80*i)+'" y="'+(125-values[i]*10)+'" width="44" height="'+values[i]*10+'" rx="2" fill="'+['#2489cc','#f79529','#189974'][i]+'"/><text x="'+(65+80*i)+'" y="144" font-size="14" text-anchor="middle" fill="#244b55">'+names[i]+'</text>')+
 '<path d="M25 19V125H265" fill="none" stroke="#32535a" stroke-width="2"/>','chart')
}
const names=['Ayu','Zaki','Mei'];
const shapes2=['Segi tiga','Segi empat sama','Segi empat tepat','Bulatan'];
const shapes3=['Kubus','Kuboid','Silinder','Kon','Sfera','Piramid'];
function shape(i){
 const draw=[
 '<path d="M75 13L139 99H11Z"/>','<rect x="32" y="13" width="86" height="86"/>','<rect x="8" y="24" width="134" height="64"/>','<circle cx="75" cy="55" r="47"/>',
 '<path d="M25 34L55 10H125L95 34Z" fill="#b1f4ca"/><path d="M25 34H95V104H25Z"/><path d="M95 34L125 10V80L95 104Z" fill="#32b2a0"/>',
 '<path d="M6 42L35 15H144L115 42Z" fill="#b1f4ca"/><path d="M6 42H115V93H6Z"/><path d="M115 42L144 15V66L115 93Z" fill="#32b2a0"/>',
 '<path d="M39 22V89C39 109 111 109 111 89V22Z"/><ellipse cx="75" cy="22" rx="36" ry="15" fill="#bbf5d8"/>',
 '<path d="M75 6L24 87C24 110 126 110 126 87Z"/><path d="M24 87Q75 61 126 87" stroke-dasharray="4 4" fill="none"/>',
 '<circle cx="75" cy="55" r="48" fill="url(#sphere)"/><path d="M30 51C36 73 115 73 120 51" stroke-dasharray="4 4" fill="none"/>',
 '<path d="M76 6L7 80L85 104Z"/><path d="M76 6L85 104L142 75Z" fill="#32b2a0"/>',
 '<path d="M9 40H42V7H75V40H141V73H75V106H42V73H9ZM42 40H75V73H42ZM108 40V73" fill-rule="nonzero"/><rect x="42" y="40" width="33" height="33"/>',
 '<rect x="25" y="35" width="100" height="42"/><circle cx="75" cy="19" r="16"/><circle cx="75" cy="93" r="16"/>',
 '<path d="M25 45H55V15H95V45H125V65H95V95H55V65H25Z" fill="#b3f1e7"/><path d="M55 45L75 4L95 45L146 55L95 65L75 106L55 65L4 55Z"/><rect x="55" y="45" width="40" height="20"/>'
 ];
 return svg('150 112','<defs><radialGradient id="sphere" cx=".28" cy=".25" r=".75"><stop stop-color="#e7ffeb"/><stop offset="1" stop-color="#19b7a2"/></radialGradient></defs><g stroke="#195562" stroke-width="3.5" stroke-linejoin="round" fill="#6fdfbd">'+draw[i]+'</g>','shapepic')
}
function money(n){return 'RM'+(n/100).toFixed(2)}
function cash(prompt,value,hint,why,big='',pic=''){
 let opts=[-100,100,50,-50,-10,10,-20,20,200].map(o=>o+value).filter(n=>n>=0&&n<=10000);
 return ask(prompt,money(value),opts.map(money),hint,why,pic,big)
}
function coins(list){return '<div class="coins">'+list.map(n=>'<span class="'+(n>=20?'gold':'')+'">'+n+'<small>sen</small></span>').join('')+'</div>'}
const nums=['sifar','satu','dua','tiga','empat','lima','enam','tujuh','lapan','sembilan','sepuluh','sebelas'];
function words(n){if(n<12)return nums[n];if(n===1000)return 'seribu';if(n<20)return nums[n-10]+' belas';
 let div=n<100?10:100,d=Math.floor(n/div);return (div===100&&d===1?'seratus':nums[d]+(div===10?' puluh':' ratus'))+(n%div?' '+words(n%div):'')}
function practice(t,j){
 let a,b,c,d,e,f,g,h,i,x,y,z,list,val;
 const k=j%6;
 switch(t){
 case 0:
  a=rand(1,9);b=rand(0,9);c=rand(1,9);x=a*100+b*10+c;
  if(k===0||k===3)return ask('Pilih angka bagi “'+words(x)+'”.',x,[x-1,x+1,x-10,x-100,x+10].filter(n=>n<=1000),'Kenal pasti ratus, puluh dan sa.',x+' = '+a+' ratus + '+b+' puluh + '+c+' sa.');
  if(k===1||k===4){i=k===1?1:0;val=i?a:b||1;if(i===0&&b===0)x+=10;
   return ask('Berapakah nilai digit yang berwarna?',val*(i?100:10),[val,val*10,val*100,0,10+val],i?'Digit itu di tempat ratus.':'Digit itu di tempat puluh.',val+(i?' ratus = ':' puluh = ')+val*(i?100:10),'',String(x).split('').map((s,index)=>index===1-i?'<em>'+s+'</em>':s).join(''))}
  return num('Apakah nombor ini?',x,'Cantumkan nilai ratus, puluh dan sa.',a+' ratus, '+b+' puluh dan '+c+' sa ialah '+x+'.','',a*100+' + '+b*10+' + '+c);
 case 1:
  d=pick([2,3,4,5,10,20,50]);a=rand(1,Math.floor((998-4*d)/d))*d;list=range(5,0).map(n=>a+n*d);if(k%2)list.reverse();
  if(k>=4){let target=list.slice(0,4);return {kind:'order',prompt:'Susun nombor mengikut tertib '+(k%2?'menurun.':'menaik.'),correct:target.join(', '),choices:mix(target.map(String)),hint:'Mulakan dengan nombor paling '+(k%2?'besar.':'kecil.'),why:'Setiap langkah '+(k%2?'tolak ':'tambah ')+d+'.',big:'',pic:''}}
  i=pick([1,2,3,4]);x=list[i];list[i]='?';
  return num('Lengkapkan pola nombor.',x,'Cari beza dua nombor bersebelahan.',(k%2?'Tolak ':'Tambah ')+d+' setiap kali.','',list.join(', '));
 case 2:
  if(k%3===0){list=mix(range(900,100)).slice(0,4);x=k?Math.min(...list):Math.max(...list);return ask('Pilih nombor paling '+(k?'kecil.':'besar.'),x,list,'Bandingkan ratus dahulu, kemudian puluh dan sa.','Tertib menaik ialah '+list.sort((m,n)=>m-n).join(', ')+'.')}
  d=k%3===1?10:100;a=rand(105,999);b=Math.round(a/d)*d;c=Math.floor(a/(d/10))%10;
  return num('Bundarkan kepada '+(d===10?'puluh':'ratus')+' terdekat.',b,'Lihat digit '+(d===10?'sa':'puluh')+'. Jika 5 atau lebih, bundarkan ke atas.','Digit '+(d===10?'sa':'puluh')+' ialah '+c+'. Jadi, '+a+' dibundarkan kepada '+fmt(b)+'.','',a+' → ?', '',d);
 case 3:
  a=rand(12,k<2?60:580);b=rand(11,k<2?36:290);c=k>3?rand(11,99):0;
  if(k%2){x=a+b+c;return num('Cari beza.',a,'Tolak mengikut turutan dari kiri.',x+' − '+b+' = '+(a+c)+(c?'. Kemudian '+(a+c)+' − '+c+' = '+a:'')+'.','',x+' − '+b+(c?' − '+c:''))}
  return num('Cari jumlah.',a+b+c,'Tambah sa, kemudian puluh dan ratus.',a+' + '+b+' = '+(a+b)+(c?'. Tambah '+c+' lagi untuk mendapat '+(a+b+c):'')+'.','',a+' + '+b+(c?' + '+c:''));
 case 4:
  a=rand(2,9);b=k===3?10:rand(2,9);
  if(k===5){c=rand(1,b-1);x=a*b+c;return ask('Berapakah bakinya?',c,[0,b,b+1,c+1,c-1],'Cari gandaan '+b+' yang paling dekat tanpa melebihi '+x+'.',a+' × '+b+' = '+a*b+'. Bakinya '+x+' − '+a*b+' = '+c+'.','',x+' ÷ '+b)}
  if(k%2)return num('Bahagi sama rata.',a,'Fikirkan nombor yang didarab dengan '+b+' untuk mendapat '+a*b+'.',a+' × '+b+' = '+a*b+'.','',a*b+' ÷ '+b);
  if(k===4)b=pick([0,1,10]);
  return num('Cari hasil darab.',a*b,'Cari jumlah bagi '+b+' kumpulan '+a+'.',b===0?'Mana-mana nombor didarab dengan sifar menjadi sifar.':Array(b).fill(a).join(' + ')+' = '+a*b+'.','',a+' × '+b);
 case 5:
  a=rand(21,150);b=rand(10,90);c=rand(2,9);d=rand(2,8);
  if(k===0)return num('Ayu ada '+a+' pelekat. Ibu beri '+b+' lagi. Berapa jumlah pelekat Ayu?',a+b,'Apabila dapat lagi, bilangannya bertambah.',a+' + '+b+' = '+(a+b)+' pelekat.');
  if(k===1)return num('Ada '+(a+b)+' biji mangga. '+b+' biji dijual. Berapa biji yang tinggal?',a,'Tolak bilangan yang dijual.',(a+b)+' − '+b+' = '+a+' biji.');
  if(k===2)return num('Ada '+c+' bakul. Setiap bakul berisi '+d+' biji oren. Berapa biji oren semuanya?',c*d,'Darab bilangan bakul dengan bilangan oren dalam satu bakul.',c+' × '+d+' = '+c*d+' biji oren.');
  if(k===3)return num('Zaki membahagikan '+c*d+' kad sama rata kepada '+c+' orang. Berapa keping kad setiap orang dapat?',d,'Bahagikan jumlah kad dengan bilangan orang.',c*d+' ÷ '+c+' = '+d+' keping.');
  if(k===4)return num('Mei membaca '+(a+b)+' halaman. Ayu membaca '+a+' halaman. Berapakah beza bilangan halaman?',b,'Tolak nombor kecil daripada nombor besar.',(a+b)+' − '+a+' = '+b+' halaman.');
  return num('Di kebun ada '+a+' pokok pisang dan '+b+' pokok betik. Berapa pokok semuanya?',a+b,'Cari jumlah kedua-dua jenis pokok.',a+' + '+b+' = '+(a+b)+' pokok.');
 case 6:
  d=rand(3,10);a=rand(1,d-1);
  if(k%2)return interactive('Warnakan '+a+'/'+d+' daripada jalur ini.',a,d,'Sentuh petak untuk mewarna. Sentuh sekali lagi untuk memadam.',a+' daripada '+d+' petak sama besar perlu diwarnakan.','paint');
  return ask('Apakah pecahan yang diwarnakan?',a+'/'+d,[...range(d-1).map(n=>n+'/'+d), ...range(6,2).filter(v=>v*a!==d).map(v=>'1/'+v)],'Kira petak berwarna dan jumlah semua petak.',a+' daripada '+d+' petak berwarna. Jadi, pecahannya '+a+'/'+d+'.',paint(a,d));
 case 7:
  a=rand(1,9);
  if(k%3===2)return interactive('Warnakan bahagian yang mewakili 0.'+a+'.',a,10,'Setiap petak bernilai 0.1. Sentuh petak untuk mewarna.','0.'+a+' = '+a+'/10. Warnakan '+a+' petak.','paint');
  return ask(k%3?'Tukar kepada perpuluhan.':'Apakah nilai perpuluhan yang diwarnakan?','0.'+a,range(9).map(n=>'0.'+n),'Setiap satu daripada sepuluh bahagian ialah 0.1.',a+'/10 ditulis sebagai 0.'+a+'.',k%3?'':paint(a,10),k%3?a+'/10':'');
 case 8:
  d=k<2?rand(3,9):10;[a,b]=mix(range(d-1)).slice(0,2);x=k%2?Math.min(a,b):Math.max(a,b);f=n=>d===10&&(k<4||n===b)?'0.'+n:n+'/'+d;
  return ask('Pilih nilai yang lebih '+(k%2?'kecil.':'besar.'),f(x),[f(a),f(b)],'Bayangkan kedua-dua jalur dibahagi kepada '+d+' bahagian.',Math.max(a,b)+'/'+d+' lebih besar daripada '+Math.min(a,b)+'/'+d+'.',paint(a,d)+paint(b,d));
 case 9:
  list=range(3+k%3).map(()=>pick([5,10,20,50]));a=list.reduce((s,n)=>s+n,0);
  if(k===2||k===5){x=rand(2,60)*10;return cash('Tukarkan kepada ringgit.',x,'Setiap 100 sen bersamaan RM1.',x+' sen sama dengan '+money(x)+'.',x+' sen')}
  return num('Berapa sen semuanya?',a,'Tambah nilai setiap syiling.',list.join(' + ')+' = '+a+' sen.',coins(list),'',' sen',5);
 case 10:
  a=rand(11,89)*10;b=rand(11,79)*10;c=rand(2,5);
  if(k%3===0)return cash('Buku berharga '+money(a)+'. Pen berharga '+money(b)+'. Berapa jumlah harganya?',a+b,'Tambahkan kedua-dua harga.',money(a)+' + '+money(b)+' = '+money(a+b)+'.');
  if(k%3===1)return cash('Nina membayar dengan RM10 untuk roti berharga '+money(a)+'. Berapakah bakinya?',1000-a,'Tolak harga roti daripada RM10.00.','RM10.00 − '+money(a)+' = '+money(1000-a)+'.');
  return cash('Harga sebiji bola ialah '+money(a)+'. Berapa harga '+c+' biji bola?',a*c,'Darab harga sebiji bola dengan bilangan bola.',c+' × '+money(a)+' = '+money(c*a)+'.');
 case 11:
  a=rand(2,9)*100;b=rand(2,8);c=rand(1,8)*100;
  if(k%3===0)return cash('Kongsi '+money(a*b)+' sama rata antara '+b+' orang. Berapa wang setiap orang dapat?',a,'Bahagi jumlah wang dengan bilangan orang.',money(a*b)+' ÷ '+b+' = '+money(a)+'.');
  if(k%3===1)return cash('Siti menyimpan '+money(a)+' seminggu. Berapa jumlah simpanan selepas '+b+' minggu?',a*b,'Tambah simpanan yang sama setiap minggu.',b+' × '+money(a)+' = '+money(a*b)+'.');
  return cash('Amir ada '+money(a+c)+'. Dia mahu simpan '+money(a)+'. Berapa yang boleh dibelanjakan?',c,'Asingkan wang simpanan dahulu.',money(a+c)+' − '+money(a)+' = '+money(c)+'.');
 case 12:
  h=rand(1,12);b=k<2?pick([0,15,30,45]):rand(0,11)*5;
  return ask('Pukul berapa sekarang?',timeStr(h,b),[timeStr(h+1,b),timeStr(h,b+5),timeStr(h,b+15),timeStr(h+11,b)],'Jarum merah menunjukkan minit. Kira lima-lima dari 12.','Jarum panjang pada '+(b/5||12)+' bermaksud '+b+' minit. Waktunya '+timeStr(h,b)+'.',clockPic(h,b));
 case 13:
  if(k<2){a=k?30:15;return num((k?'Setengah':'Suku')+' jam bersamaan berapa minit?',a,'Satu jam ada 60 minit.','60 ÷ '+(k?2:4)+' = '+a+' minit.','','',' minit',5)}
  a=rand(1,4);b=k%2?24:60;return num(a+(k%2?' hari bersamaan berapa jam?':' jam bersamaan berapa minit?'),a*b,k%2?'1 hari ada 24 jam.':'1 jam ada 60 minit.',a+' × '+b+' = '+a*b+'.','','',k%2?' jam':' minit',k%2?12:30);
 case 14:
  h=rand(2,9);a=rand(0,5)*5;b=pick([10,15,20,25,30]);
  if(k%2)return ask('Kelas bermula pada pukul '+timeStr(h,a)+' dan berlangsung selama '+b+' minit. Pukul berapa kelas tamat?',timeStr(h,a+b),[5,10,15,20,25,30].map(n=>timeStr(h,a+n)),'Tambah tempoh kelas kepada waktu mula.',timeStr(h,a)+' tambah '+b+' minit menjadi '+timeStr(h,a+b)+'.');
  return num('Lina membaca dari pukul '+timeStr(h,a)+' hingga '+timeStr(h,a+b)+'. Berapa minit dia membaca?',b,'Tolak minit mula daripada minit akhir.',(a+b)+' − '+a+' = '+b+' minit.','','',' minit',5);
 case 15:
  if(k===1||k===4)return ask('Pilih unit paling sesuai untuk mengukur panjang '+(k===1?'pemadam.':'gelanggang badminton.'),k===1?'cm':'m',['cm','m','kg','mℓ'],'Pilih unit panjang yang sesuai dengan saiz objek.',k===1?'Ukur benda pendek dalam sentimeter (cm).':'Meter (m) sesuai untuk jarak yang panjang.');
  a=k<3?0:rand(1,4);b=rand(a+2,11);
  return num('Berapakah panjang pensel ini?',b-a,'Lihat tanda di kedua-dua hujung pensel.',b+' − '+a+' = '+(b-a)+' cm.',ruler(a,b),'',' cm');
 case 16:
  if(k%3===0){i=k?1:0;return ask('Pilih unit yang sesuai untuk jisim '+(i?'sebiji limau.':'seekor gajah.'),i?'g':'kg',['g','kg','cm','ℓ'],'Jisim diukur dalam gram atau kilogram.',i?'Gram sesuai untuk buah yang kecil.':'Kilogram sesuai untuk haiwan yang berat.')}
  a=rand(2,8)*50;b=rand(1,5)*50;
  if(k%3===1)return num('Tembikai berjisim '+(a+b)+' g. Betik berjisim '+a+' g. Berapa beza jisimnya?',b,'Cari beza dengan menolak.',(a+b)+' − '+a+' = '+b+' g.','','',' g',50);
  return num('Jisim tepung ialah '+a+' g dan gula '+b+' g. Berapa jumlah jisim?',a+b,'Kedua-dua jisim dalam gram.',a+' + '+b+' = '+(a+b)+' g.','','',' g',50);
 case 17:
  if(k===2)return ask('Pilih unit paling sesuai untuk menyukat air dalam baldi besar.','ℓ',['cm','kg','mℓ'],'Baldi boleh memuatkan banyak air.','Liter (ℓ) sesuai untuk isi padu cecair yang banyak.');
  a=rand(1,9);b=k===5?100:0;
  return num(b?'Jika ditambah 100 mℓ, berapa isi padu air?':'Baca isi padu air di dalam jag.',a*100+b,'Setiap senggatan mewakili 100 mℓ.',a+' senggatan = '+a*100+' mℓ.'+(b?' Tambah 100 mℓ menjadi '+(a*100+b)+' mℓ.':''),jug(a),'',' mℓ',100);
 case 18:
  i=k%4;a=[3,4,4,0][i];x=['Ada 3 sisi lurus.','Keempat-empat sisi sama panjang.','Dua sisi panjang dan dua sisi pendek.','Tiada sisi lurus dan tiada bucu.'][i];
  if(k>=4)return num('Berapakah bilangan bucu?',a,'Kira titik pertemuan dua sisi.',shapes2[i]+' ada '+a+' bucu.',shape(i));
  return ask('Apakah nama bentuk ini?',shapes2[i],shapes2,x,x,shape(i));
 case 19:
  i=[0,2,3,1,4,5][k];x=['Ada 6 permukaan segi empat sama.','Bentuknya seperti kotak kasut.','Ada 2 permukaan rata berbentuk bulatan.','Ada satu tapak bulat dan satu puncak.','Bulat seperti bola.','Bentuk ini bertapak segi empat dan mempunyai puncak.'][i];
  return ask('Namakan bentuk 3D ini.',shapes3[i],shapes3,x,x,shape(i+4));
 case 20:
  i=k%2;if(k<2)return ask('Apakah bentuk yang terhasil selepas dilipat?',shapes3[i*2],shapes3,'Lihat bentuk permukaan rata.',i?'Dua bulatan menjadi tapak dan penutup silinder.':'Enam segi empat sama membentuk kubus.',shape(i+10));
  i=[0,2,3,4][k-2];a=[6,2,1,0][k-2];return num('Berapa permukaan rata pada '+shapes3[i].toLowerCase()+'?',a,'Kira permukaan rata sahaja, termasuk di bahagian bawah.',shapes3[i]+' mempunyai '+a+' permukaan rata.',shape(i+4));
 case 21:
  a=rand(3,14);if(k%2===0)return num('Berapakah bilangan yang ditunjukkan oleh gundal ini?',a,'Setiap kumpulan yang dipalang bernilai 5.',Math.floor(a/5)+' kumpulan lima dan '+a%5+' garis lagi. Jumlahnya '+a+'.',tally(a));
  a=rand(2,5);b=rand(2,5);c=rand(2,5);list=mix(Array(a).fill(0).concat(Array(b).fill(1),Array(c).fill(2)));i=rand(0,2);
  return num('Berapa '+['segi tiga','segi empat sama','bulatan'][i]+' yang kamu nampak?',[a,b,c][i],'Kira satu baris demi satu baris.','Bilangan bentuk itu ialah '+[a,b,c][i]+'.','<div class="objects">'+list.map(n=>shape([0,1,3][n])).join('')+'</div>');
 case 22:case 23:
  list=mix(range(9,2)).slice(0,3);[a,b,c]=list;i=k%3;x=Math.max(...list);y=Math.min(...list);z=chart(list);
  if(t===22&&k%2===0)return num('Berapa buah buku yang dibaca oleh '+names[i]+'?',list[i],'Cari nama '+names[i]+' di bawah carta.','Palang '+names[i]+' sampai ke nombor '+list[i]+'.',z);
  if(t===22){val=k===3?y:x;return ask('Siapakah yang membaca buku paling '+(k===3?'sedikit?':'banyak?'),names[list.indexOf(val)],names,k===3?'Cari palang paling rendah.':'Cari palang paling tinggi.',names[list.indexOf(val)]+' membaca '+val+' buah buku.',z)}
  if(k%2){a=list[i];b=list[(i+1)%3];return num('Berapakah jumlah buku yang dibaca oleh '+names[i]+' dan '+names[(i+1)%3]+'?',a+b,'Tambah nilai kedua-dua palang.',a+' + '+b+' = '+(a+b)+' buah buku.',z)}
  return num('Berapakah beza bilangan buku antara '+names[list.indexOf(x)]+' dengan '+names[list.indexOf(y)]+'?',x-y,'Tolak bilangan yang kecil daripada yang besar.',x+' − '+y+' = '+(x-y)+' buah buku.',z);
 }
}
function multi(n,b,quiz){
 // n is the table number (right). b counts the rows (left).
 const v=b*n;
 const options=[v+n,v-n,v+b,v-b,v+1,v-1,v+2,v-2,v+10,v-10].filter(x=>x>0&&x<=144);
 const why=b===1?'1 × '+n+' = '+n+'. Satu kumpulan ada '+n+' titik.':(b-1)+' × '+n+' = '+(v-n)+'. Tambah '+n+' lagi. Jadi, '+b+' × '+n+' = '+v+'.';
 const q=ask(quiz?'Sifir campur':'Sifir '+n,v,options,'Kira '+n+' demi '+n+' sebanyak '+b+' kali.',why,'',b+' × '+n+' = ?');
 q.a=n;q.b=b;return q
}
function deck(){
 let first=mix(range(12)); let d=[];
 for(let i=0;i<12;i++){
  let group=first.map((a,j)=>[a,(j+i)%12+1]);
  do{group=mix(group)}while(d.length&&group[0][0]===d[d.length-1][0]);
  d.push(...group)
 }
 return d
}
function samplePic(t){
 return ({6:()=>paint(2,5),7:()=>paint(3,10),9:()=>coins([50,50]),12:()=>clockPic(3,15),15:()=>ruler(0,7),18:()=>shape(0),19:()=>shape(4),20:()=>shape(10),21:()=>tally(5),22:()=>chart([4,7,3]),23:()=>chart([8,5,4])}[t]||(()=>' '))()
}
function series(t){
 let used=new Set();
 return range(6,0).map(i=>{let q,key,tries=0; do{q=practice(t,i);key=q.prompt+q.big+q.pic;tries++}while(used.has(key)&&tries<20); used.add(key);return q})
}



