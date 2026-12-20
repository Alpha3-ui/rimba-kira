'use strict';
const svg=(box,inside,css='')=>'<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" class="'+css+'" viewBox="0 0 '+box+'">'+inside+'</svg>';
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const paths={
 note:'M9 17V6L20 3V15M9 17A3 3 0 1 1 3 17A3 3 0 0 1 9 17M20 15A3 3 0 1 1 14 15A3 3 0 0 1 20 15M9 10L20 7',
 noteOff:'M9 17V11M9 17A3 3 0 1 1 3 17A3 3 0 0 1 9 17M11 6L19 3V13M3 3L21 21',
 user:'M16 8A4 4 0 1 1 8 8A4 4 0 1 1 16 8M4 21C4 12 20 12 20 21Z',
 back:'M17 5L9 12L17 19M9 12H23', next:'M9 5L16 12L9 19', play:'M7 4L20 12L7 20Z',
 sound:'M4 9H7L12 5V19L7 15H4ZM16 9Q19 12 16 15M19 6Q25 12 19 18',
 mute:'M3 9H6L11 5V19L6 15H3ZM16 9L22 15M16 15L22 9',
 close:'M6 6L18 18M18 6L6 18', check:'M4 12L10 18L21 6',
 home:'M2 11L12 3L22 11M5 9V21H10V15H14V21H19V9',
 pause:'M8 5V19M16 5V19', info:'M12 11V17M12 7V7.1',
 retry:'M4 5V11H10M4 11A8 8 0 1 1 6 18',
 bulb:'M9 21H15M9 17C9 14 5 13 5 9A7 7 0 1 1 19 9C19 13 15 14 15 17Z',
 crown:'M4 16L2 6L8 10L12 3L16 10L22 6L20 16ZM5 20H19',
 time:'M12 6V12L16 14M12 2A10 10 0 1 0 12.01 2',
 book:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20',
};
function icon(id){return svg('24 24','<path d="'+paths[id]+'" fill="'+(id==='play'?'currentColor':'none')+'" stroke="currentColor" stroke-width="'+(id==='pause'?4:2.65)+'" stroke-linecap="round" stroke-linejoin="round"/>','ic')}
function star(on=true){return svg('32 32','<path d="M13.7 4Q16 -.4 18.3 4L21.5 10.3L28.5 11.4Q33 12.2 29.4 15.9L24.6 20.5L25.7 27.3Q26.4 32 22.2 29.9L16 26.7L9.8 29.9Q5.6 32 6.3 27.3L7.4 20.5L2.6 15.9Q-1 12.2 3.5 11.4L10.5 10.3Z" fill="'+(on?'#ffce29':'#d4e3e4')+'" stroke="'+(on?'#eb9114':'#b2cecf')+'" stroke-width="1.7"/>'+(on?'<path d="M14.7 7.6L12 13L6.6 13.7" fill="none" stroke="#fff59b" stroke-width="3.3" stroke-linecap="round"/>':''),'star')}
const spark='<path d="M0 -14 Q2 -2 11 0 Q2 2 0 14 Q-2 2 -11 0 Q-2 -2 0 -14" fill="#fff7a8" stroke="white" stroke-width="2"/>';
function woods(){
 const frond=(x,y,r,s,color,light)=>'<g transform="translate('+x+' '+y+')rotate('+r+')scale('+s+')"><path fill="'+color+'" d="M0 0Q-45 -22 -34 -48L-18 -37Q-40 -68 -25 -81L-13 -67Q-27 -93 0 -128Q25 -103 17 -77L29 -90Q41 -68 20 -48L35 -53Q41 -21 0 0"/><path fill="'+light+'" d="M0 0Q-11 -32 0 -106Q-4 -37 5 -2"/></g>';
 let cloud='<path fill="#fff" opacity=".8" d="M0 0Q-9 -19 13 -19C10 -62 69 -67 76 -28Q106 -37 109 -12Q131 -12 126 0Z"/>';
 return '<svg viewBox="0 0 400 840" preserveAspectRatio="none" width="100%" height="100%"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#66d8f6"/><stop offset=".37" stop-color="#e2ffd6"/><stop offset=".65" stop-color="#7bdb9d"/><stop offset="1" stop-color="#12826c"/></linearGradient></defs><path fill="url(#sky)" d="M0 0H400V840H0Z"/><g transform="translate(-30 172)">'+cloud+'</g><g transform="translate(104 81)scale(.55)">'+cloud+'</g><g transform="translate(330 110)scale(.8)">'+cloud+'</g><path d="M0 306Q48 173 106 271Q149 204 197 245Q278 137 314 235Q350 190 400 169V840H0Z" fill="#73d9b6"/><path d="M0 204Q120 366 240 253Q330 187 400 261V840H0Z" fill="#4dc79d"/><path d="M0 256Q54 215 89 282Q113 249 150 302Q229 267 340 275Q370 205 400 228V840H0Z" fill="#21aa85"/><path d="M0 273Q90 300 100 366Q350 361 400 246V840H0Z" fill="#139579"/><path d="M0 402Q44 386 113 499Q350 421 400 338V840H0Z" fill="#0e816e"/><path d="M0 530Q90 739 250 657Q350 635 400 507V840H0Z" fill="#09665b"/>'+
 [0,1].map(i=>'<g transform="'+(i?'translate(400)scale(-1 1)':'')+'">'+
 frond(-8,328,17,1.24,'#137e69','#20a47b')+frond(-5,322,48,1.14,'#4ab841','#7dd751')+frond(11,349,-8,1,'#83d740','#b6ea50')+
 frond(-29,4,130,1.02,'#1baf7f','#58d979')+frond(-18,-12,104,1.18,'#55c938','#8fe252')+frond(0,-26,84,1.36,'#07976b','#45cd76')+
 frond(-25,867,10,1.9,'#064c49','#0b7963')+frond(-11,851,38,1.38,'#159462','#51c165')+frond(19,886,60,1.22,'#075947','#15885a')+frond(111,892,-25,.83,'#0b7854','#39af59')+
 seq(7,j=>'<ellipse cx="'+(8+(j%3)*4)+'" cy="'+(369+54*j)+'" rx="10" ry="23" transform="rotate('+(j%2?38:-35)+' 9 '+(369+54*j)+')" fill="#72eb93" opacity=".22"/>')+'</g>').join('')+
 seq(26,j=>'<circle cx="'+(j*91%396)+'" cy="'+(j*157%834)+'" r="'+(j%4+1)+'" fill="#fff9aa" opacity=".5"/>')+'</svg>'
}
function tiger(){
 const eye='<ellipse rx="10.3" ry="14.4" fill="#3d2933"/><circle cx="-3.5" cy="-5.5" r="4.5" fill="white"/><circle cx="4" cy="3" r="1.8" fill="#ffc785"/>';
 const ear='<circle r="25" fill="#5d3630"/><circle r="20" fill="#ff9c31"/><circle r="13" fill="#88452e"/><circle cy="3" r="9" fill="#ffad87"/>';
 const sides='<path d="M44 78Q46 47 79 42Q63 27 90 26Q117 20 139 30Q182 39 186 78C212 122 172 148 119 148Q33 151 35 104Q35 90 44 78Z"/>';
 return svg('224 216',`<g stroke-linejoin="round" stroke-linecap="round">
 <path d="M128 192Q207 213 191 161Q182 141 203 137" fill="none" stroke="#653523" stroke-width="22"/><path d="M128 192Q207 213 191 161Q182 141 203 137" fill="none" stroke="#ff9f30" stroke-width="15"/><path d="M190 169l4 -1m-8 20l3 2m11 -53l4 -1" fill="none" stroke="#613428" stroke-width="11"/>
 <rect x="63" y="130" width="103" height="68" rx="30" fill="#259381" stroke="#533633" stroke-width="4"/>
 <path d="M72 199Q66 129 110 131Q158 126 157 199Z" fill="#f79524" stroke="#533633" stroke-width="4"/><ellipse cx="114" cy="178" rx="28" ry="30" fill="#fff5d9"/>
 <path d="M88 144Q59 145 44 120" fill="none" stroke="#613428" stroke-width="31"/><path d="M88 144Q59 145 44 120" fill="none" stroke="#ffa628" stroke-width="24"/>
 <g class="paw"><path d="M30 134Q7 133 7 115Q-2 102 10 99Q4 84 18 84Q23 71 34 81Q49 77 49 96Q62 94 58 109L49 128Q41 137 30 134" fill="#ffad39" stroke="#60342d" stroke-width="4"/><g fill="#843e33"><ellipse cx="17" cy="100" rx="5" ry="6"/><ellipse cx="28" cy="92" rx="5" ry="6"/><ellipse cx="41" cy="95" rx="5" ry="6"/><path d="M21 118Q19 111 29 104Q34 101 41 110Q48 124 34 121Q27 126 21 118"/></g></g>
 <path d="M76 139Q94 165 118 168L145 140L170 151L149 128Z" fill="#e73936" stroke="#823125" stroke-width="4"/><path d="M78 135Q82 153 117 158L153 137" fill="#ff5542" stroke="#773226" stroke-width="3"/>
 <g transform="rotate(-6 114 91)">
 <g transform="translate(59 49)">${ear}</g><g transform="translate(168 49)">${ear}</g>
 <g fill="#ffac2c" stroke="#5b3229" stroke-width="4.6">${sides}</g>
 <path d="M42 98Q39 136 111 141Q170 146 189 105Q190 147 111 146Q39 145 38 107Z" fill="#ed7919"/>
 <path d="M70 52Q83 35 106 34L90 26Q75 28 85 37Q74 38 70 52" fill="#ffd567"/>
 <g fill="#60362c"><path d="M91 28Q95 45 111 52Q105 39 107 26M122 26Q116 46 120 57Q128 48 135 31M147 35Q138 42 135 53Q150 51 160 41"/><path d="M44 83L66 95Q45 95 39 94M38 102L62 108L41 114M183 76L166 90L188 87M190 97L167 106L188 109"/></g>
 <path d="M60 113Q59 91 84 89Q98 90 112 104Q125 90 145 90Q170 92 168 113Q187 116 180 126Q162 146 114 146Q64 146 49 127Q42 116 60 113" fill="#fff4d9"/>
 <g fill="#ff7955"><ellipse cx="68" cy="108" rx="11" ry="6"/><ellipse cx="159" cy="108" rx="11" ry="6"/></g>
 <g class="eyes"><g transform="translate(84 87)">${eye}</g><g transform="translate(143 87)">${eye}</g></g>
 <path d="M71 65Q77 59 84 62M145 61Q152 57 158 63" fill="none" stroke="#60362c" stroke-width="5"/>
 <path d="M98 116Q115 109 130 116Q127 139 113 137Q101 137 98 116" fill="#542732"/><path d="M104 129Q113 120 124 129Q113 142 104 129" fill="#ff7278"/>
 <path d="M113 102Q115 117 96 116Q79 111 93 99Q105 90 113 97Q126 91 137 100Q146 113 131 116Q114 118 113 102" fill="#fffbed"/>
 <path d="M103 99C103 93 124 93 124 99Q113 113 103 99" fill="#522b2b"/><path d="M99 115Q109 117 113 108Q119 117 130 115" fill="none" stroke="#542732" stroke-width="3"/>
 </g>
 <path d="M140 163Q163 145 179 169Q194 198 158 195Q126 196 140 163" fill="#ffac30" stroke="#613428" stroke-width="4"/><path d="M147 190v-9m12 12v-10m13 9v-9" stroke="#bb5e28" stroke-width="3"/>
 <g transform="translate(30 53)rotate(13)">${spark}</g><g transform="translate(199 75)scale(.7)">${spark}</g>
 </g>`,'tiger')
}
function logo(){
 const txt=(x,y,size,t,c)=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" stroke-width="12" stroke="#134c46" stroke-linejoin="round" paint-order="stroke">'+t+'</text><text x="'+x+'" y="'+(y-4)+'" font-size="'+size+'" fill="'+c+'" stroke-width="9" stroke="#134c46" stroke-linejoin="round" paint-order="stroke">'+t+'</text>';
 return svg('222 162','<g font-family="Fredoka,sans-serif" font-weight="700" text-anchor="middle" transform="rotate(-7 111 78)">'+txt(111,68,63,'Rimba','#fffbea')+txt(110,133,86,'Kira!','#ffcf33')+'<path d="M53 22Q33 1 24 11Q28 25 53 22" fill="#7cda39" stroke="#134c46" stroke-width="4"/></g>','logo')
}
const art={
 book:'<path fill="#33ae7c" d="M6 20Q21 15 45 28Q61 13 84 19V74Q61 69 45 80Q29 70 6 74Z"/><path d="M11 14Q27 7 45 22Q61 8 79 14V66Q61 60 45 72Q27 60 11 66Z" fill="#fffef2"/><path d="M45 24V69" stroke="#a2c5ba"/><path d="M58 15V38L64 33L70 36V13Z" fill="#ff6853" stroke="#dd4935"/><path d="M20 32l16 4M28 26v17" stroke="#13ad79" stroke-width="6"/><path d="M55 50l16 -4" stroke="#2685cd" stroke-width="6"/><path d="M20 51l16 4" stroke="#a9cfc2"/>',
 cards:'<g transform="rotate(-13 37 43)"><rect x="9" y="9" width="47" height="62" rx="9" fill="#ffca39"/><path d="M18 16H32L21 38H33" stroke="#fff9db" stroke-width="6" fill="none"/></g><g transform="rotate(12 51 45)"><rect x="28" y="15" width="51" height="65" rx="9" fill="#3c98ed"/><path d="M35 28Q35 22 43 22" fill="none" stroke="#91e7fe"/><path d="M44 37l19 21M63 37L44 58" stroke="#fff" stroke-width="9"/></g>',
 clock:'<path d="M38 16V6H53V16M66 27L75 17" stroke-width="9"/><rect x="31" y="3" width="29" height="10" rx="5" fill="#79d5f4"/><circle cx="45" cy="50" r="34" fill="#ff8843"/><circle cx="45" cy="50" r="26" fill="#fff8db"/><path d="M45 30V50L60 40" stroke="#dc5940" stroke-width="5" fill="none"/><circle cx="45" cy="50" r="3.5" fill="#2e5360"/><path d="M26 50h2M62 50h2M45 68v2"/>',
 trophy:'<path d="M26 18H7Q6 51 31 51M64 18H83Q84 51 59 51" fill="none" stroke="#d88819" stroke-width="8"/><path d="M38 48H52V70H38Z" fill="#ffb523"/><rect x="22" y="67" width="46" height="13" rx="5" fill="#ff9650"/><path d="M18 10H72Q72 60 45 60Q18 60 18 10Z" fill="#ffc72b"/><path d="M45 19L50 28L60 30L53 37L54 47L45 42L36 47L37 37L30 30L40 28Z" fill="#fff6a8" stroke="#ea8e19"/>',
};
function sticker(k){return svg('90 90','<g stroke="#24484b" stroke-linejoin="round" stroke-linecap="round" stroke-width="3.6">'+art[k]+'</g>','sticker')}
function badge(i){
 const ears=['#ffac34','#c18856','#e7f1ed','#94bfce','#f79758','#99de6a','#ffc643','#d3aaed'][i];
 const circle=(x,y,r,f)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>';
 let black='#243d47', earsHtml=i===5?'':i===4||i===7?'<path d="M13 40Q3 -15 40 21M50 21Q87 -15 77 40" fill="'+ears+'"/>': [19,71].map(x=>circle(x,26,i===3?18:14,i===2?black:ears)+circle(x,26,8,i===2?black:'#ffb39a')).join('');
 let extra=['<path d="M34 15L38 27L29 17M41 12L45 28L50 12M54 15L52 26L62 16" fill="#6f3a25"/>',circle(33,44,18,'#ffe0ab')+circle(57,44,18,'#ffe0ab')+circle(45,59,16,'#ffe0ab'),circle(29,44,12,black)+circle(61,44,12,black),'<path d="M45 51V72Q45 82 56 73" fill="none" stroke="#719eae" stroke-width="12" stroke-linecap="round"/>','<path d="M10 49Q27 41 45 57Q63 41 80 49Q75 75 45 76Q15 75 10 49" fill="#fff3da"/>',circle(28,26,17,ears)+circle(62,26,17,ears),'<path d="M31 49Q45 36 59 49L45 65Z" fill="#f58129"/>','<path d="M14 52h20M56 52h20" stroke="#8e59b4" stroke-width="3"/>'][i];
 let eyes=[29,61].map(x=>circle(x,i===5?26:42,6,i===2?'white':black)+circle(x-1.5,i===5?24:40,2,i===2?black:'white')).join('');
 return svg('90 90',earsHtml+'<ellipse cx="45" cy="44" rx="36" ry="33" fill="'+ears+'"/>'+extra+eyes+(![3,6].includes(i)?'<path d="M37 56Q45 66 53 56" stroke="#53343a" fill="none" stroke-width="4" stroke-linecap="round"/>':''),'face')
}
