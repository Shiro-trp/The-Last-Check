"use strict";

const CACHE_NAME = "the-last-check-pwa-v15";
const APP_SHELL = [
  "./",
  "./index.html",
  "./manifest.json",
  "./css/base.css",
  "./css/title.css",
  "./css/player.css",
  "./css/events.css",
  "./css/room.css",
  "./css/equipment.css",
  "./css/item.css",
  "./css/game.css",
  "./js/index.js",
  "./js/language.js",
  "./js/main.js",
  "./js/player.js",
  "./js/rooms.js",
  "./js/equipment.js",
  "./js/events.js",
  "./js/tasks.js",
  "./js/item.js",
  "./js/game.js",
  "./js/ui.js",
  "./js/administrator.js",
  "./js/survival.js",
  "./assets/Thelastcheck-icon.png",
  "./assets/Thelastcheck-app-icon.svg",
  "./assets/administrator.png",
  "./assets/desk_false.png",
  "./assets/desk_true.png",
  "./assets/light.png",
  "./assets/player.png",
  "./assets/window_closed.png",
  "./assets/window_open.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;

      return fetch(request).then(response => {
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      }).catch(() => {
        if (request.mode === "navigate") {
          return caches.match("./index.html");
        }
        throw new Error("オフラインのため、このファイルを読み込めません。");
      });
    })
  );
});
