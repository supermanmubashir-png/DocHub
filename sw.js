const CACHE='dochub-shell-v4';
const ENGINE_URL='https://cdn.jsdelivr.net/npm/@p10node/office-engine@0.21.0/dist/office-engine.embed.js';
const CORE=['./','./index.html','./manifest.json','./icon.png'];
const DB='dochub-private-v1';
function openDB(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB,2);r.onupgradeneeded=()=>{const d=r.result;for(const name of ['libraryItems','encryptedItems','metadata','shareInbox'])if(!d.objectStoreNames.contains(name))d.createObjectStore(name,{keyPath:'id'});};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function storeSharedFiles(files){const db=await openDB();const tx=db.transaction('shareInbox','readwrite'),store=tx.objectStore('shareInbox');for(const file of files)store.put({id:crypto.randomUUID(),name:file.name,type:file.type,size:file.size,file,received:Date.now()});await new Promise((resolve,reject)=>{tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)});db.close()}
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method==='POST'&&url.pathname.endsWith('/share/')){
  event.respondWith((async()=>{try{const form=await event.request.formData();const files=form.getAll('files').filter(item=>item&&typeof item.arrayBuffer==='function'&&typeof item.name==='string');if(!files.length)return Response.redirect(new URL('./?shareError=empty',self.registration.scope),303);await storeSharedFiles(files);const clients=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const client of clients)client.postMessage({type:'dochub-shared-files'});return Response.redirect(new URL('./?shared=1',self.registration.scope),303)}catch(error){return new Response('DocHub could not receive this file. Open DocHub and use Add instead.',{status:400,headers:{'Content-Type':'text/plain'}})}})());
  return;
 }
 if(event.request.method!=='GET')return;
 if(event.request.url===ENGINE_URL){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(ENGINE_URL);if(cached)return cached;const response=await fetch(event.request);if(response.ok){try{await cache.put(ENGINE_URL,response.clone())}catch(error){console.warn('Could not cache office engine',error)}}return response})());
  return;
 }
 if(url.origin!==location.origin)return;
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{if(response.ok)caches.open(CACHE).then(cache=>cache.put(event.request,response.clone()));return response}).catch(()=>caches.match('./index.html'))));
});