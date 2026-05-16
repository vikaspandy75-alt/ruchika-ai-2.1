// sw.js

const CACHE_NAME = 'ruchika-ai-v6-1';

const urlsToCache = [
'./',
'./index.html',
'./manifest.json',
'./icon-192.png',
'./icon-512.png'
];

/* INSTALL */

self.addEventListener('install', event => {

event.waitUntil(

caches.open(CACHE_NAME)
.then(cache => {

return cache.addAll(urlsToCache);

})

);

self.skipWaiting();

});

/* ACTIVATE */

self.addEventListener('activate', event => {

event.waitUntil(

caches.keys().then(keys => {

return Promise.all(

keys.map(key => {

if(key !== CACHE_NAME){

return caches.delete(key);

}

})

);

})

);

self.clients.claim();

});

/* FETCH */

self.addEventListener('fetch', event => {

event.respondWith(

caches.match(event.request)
.then(response => {

if(response){

return response;

}

return fetch(event.request)
.then(networkResponse => {

if(
!networkResponse ||
networkResponse.status !== 200 ||
networkResponse.type !== 'basic'
){

return networkResponse;

}

const responseClone =
networkResponse.clone();

caches.open(CACHE_NAME)
.then(cache => {

cache.put(
event.request,
responseClone
);

});

return networkResponse;

})
.catch(() => {

/* OFFLINE FALLBACK */

if(
event.request.headers.get('accept')
.includes('text/html')
){

return caches.match('./index.html');

}

});

})

);

});

/* PUSH NOTIFICATION */

self.addEventListener('push', event => {

const data = event.data
? event.data.text()
: 'New message from RUCHIKA AI';

event.waitUntil(

self.registration.showNotification(
'RUCHIKA AI',
{
body:data,
icon:'icon-192.png',
badge:'icon-192.png',
vibrate:[200,100,200],
data:{
url:'./index.html'
}
}
)

);

});

/* NOTIFICATION CLICK */

self.addEventListener(
'notificationclick',
event => {

event.notification.close();

event.waitUntil(

clients.openWindow('./index.html')

);

});