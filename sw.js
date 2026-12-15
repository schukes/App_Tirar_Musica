/* Service worker do App de Música (PWA).
   Guarda só a "casca" do app (página, manifesto e ícones) para abrir
   offline depois da primeira visita. O modelo de IA (136 MB) tem cache
   próprio, gerenciado pelo app, e NÃO entra aqui. Músicas e progresso
   ficam no IndexedDB do aparelho, fora de qualquer cache. */
const VERSION = "app-musica-v1";
const SHELL_CACHE = VERSION + "-shell";
const RUNTIME_CACHE = VERSION + "-runtime";
const SHELL = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k.startsWith("app-musica-") && k !== SHELL_CACHE && k !== RUNTIME_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);

  /* Motor de IA (ONNX Runtime) vindo da CDN: guarda depois do 1º uso
     para a separação continuar funcionando offline (o modelo em si
     fica no cache próprio do app). */
  if (url.origin === "https://cdn.jsdelivr.net" && url.pathname.includes("onnxruntime-web")) {
    event.respondWith(
      caches.open(RUNTIME_CACHE).then(async (cache) => {
        const hit = await cache.match(req);
        if (hit) return hit;
        const res = await fetch(req);
        if (res.ok) cache.put(req, res.clone());
        return res;
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return; // modelo e resto: rede/cache próprio

  /* Navegação: tenta a rede (pega versão nova) e cai para a casca
     guardada quando estiver offline. */
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put("./index.html", copy));
          return res;
        })
        .catch(() => caches.match("./index.html", { ignoreSearch: true }))
    );
    return;
  }

  /* Arquivos da casca: cache primeiro, rede como reserva. */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req))
  );
});
