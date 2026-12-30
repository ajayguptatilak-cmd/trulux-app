// Trulux app: shows a notification when something new comes. It keeps no pages, so an update of the app is never held back.
const API='https://script.google.com/macros/s/AKfycbyABh_-MCA_NPs8fgVmm4q1iGA_Jw4DQLjuDyMmu7VPjfGLDdlARpj_WGw_23xiTiSF/exec';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
const key=async()=>{const r=await (await caches.open('key')).match('./key');return r?r.text():''};
self.addEventListener('push',e=>e.waitUntil((async()=>{
  let text='';try{const token=await key();if(token){const c=new AbortController();setTimeout(()=>c.abort(),12000);text=(await (await fetch(API,{method:'POST',signal:c.signal,body:JSON.stringify({action:'news',token,data:{}})})).json()).text||''}}catch{}
  text=text||'Something new for you. Open the app.';
  await self.registration.showNotification('Trulux',{body:text,icon:'icon-192.png',badge:'badge.png',tag:text,renotify:true,silent:false,vibrate:[300,150,300],timestamp:Date.now()});
  for(const w of await clients.matchAll({type:'window'}))w.postMessage('new');
})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const w=(await clients.matchAll({type:'window',includeUncontrolled:true}))[0];if(w){const go=/^Weekly team report/.test(e.notification.body)?'report':'new';w.postMessage(go);return w.focus()}return clients.openWindow('./')})())});
