/*Zoe Ellis T251083*/
const CACHE_NAME = "stitch-rate-v1";
const APP_ASSETS = [
    "/",
    "index.html",
    "style.css",
    "script.js",
    "logo.png",
    "manifest.json"
];

// INSTALL SERVICE WORKER
self.addEventListener(
    "install",
    function(event){
        event.waitUntil(caches.open(CACHE_NAME) .then(function(cache){return cache.addAll(APP_ASSETS);}));
    }
);

// FETCH CACHED FILES
self.addEventListener(
    "fetch",
    function(event){
        event.respondWith(caches.match(event.request) .then(function(response){return response || fetch(event.request);}));
    }
);