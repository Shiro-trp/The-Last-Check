"use strict";

const CACHE_NAME = "the-last-check-pwa-v48";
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
  "./js/floors.js",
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
      .then(async cache => {
        // 1件の画像欠落などでService Worker全体の更新が失敗しないよう個別取得する。
        await Promise.all(APP_SHELL.map(async path => {
          try {
            const response = await fetch(path, { cache: "no-store" });
            if (response && response.ok) await cache.put(path, response);
          } catch (error) {
            console.warn("Precache skipped:", path, error);
          }
        }));
      })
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

  const isAppCode = /\.(?:html|js|css)$/.test(url.pathname) || request.mode === "navigate";

  event.respondWith((async () => {
    // HTML・JS・CSSはネットワークを優先し、更新が反映されない問題を防ぐ。
    if (isAppCode) {
      try {
        const response = await fetch(request, { cache: "no-store" });
        if (response && response.ok && response.type === "basic") {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      } catch (error) {
        const cached = await caches.match(request);
        if (cached) return cached;
        if (request.mode === "navigate") {
          const app = await caches.match("./index.html");
          if (app) return app;
        }
        throw error;
      }
    }

    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok && response.type === "basic") {
        caches.open(CACHE_NAME).then(cache => cache.put(request, response.clone()));
      }
      return response;
    } catch (error) {
      throw new Error("オフラインのため、このファイルを読み込めません。");
    }
  })());
});
