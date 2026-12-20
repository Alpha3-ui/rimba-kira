'use strict';
importScripts('./version.js');
const base=self.registration.scope;
const prefix='rimba-kira:'+new URL(base).pathname+':';
const VERSION=prefix+RIMBA_VERSION;
const paths=["./","version.js","rimba-qr.svg","art.js","audio.js","fredoka.woff2","game.css","game.js","icon-192.png","icon-512.png","manifest.webmanifest","maskable-512.png","math.js","nunito.woff2","sounds.js","web.css","web.js"].map(p=>new URL(p,base).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(VERSION);
 await cache.addAll(paths.map(p=>new Request(p,{cache:'reload',credentials:'omit'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const v of await caches.keys())if(v!==VERSION&&v.startsWith(prefix))await caches.delete(v);
 await self.clients.claim()
})()));
// Tell each open page what its next navigation will actually load.
self.addEventListener('message',event=>{
 if(event.data==='get-release'&&event.ports[0])event.ports[0].postMessage(RIMBA_VERSION);
});
self.addEventListener('fetch',event=>{
 const request=event.request, url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 url.search='';url.hash='';
 const p=url.href===new URL('index.html',base).href?base:url.href;
 if(!paths.includes(p))return;
 event.respondWith((async()=>{
  const bucket=await caches.open(VERSION);
  return await bucket.match(p)||fetch(request);
 })());
});
