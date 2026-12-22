'use strict';

const scope = self.registration.scope;
const prefix = 'pongo-mobile:' + scope + ':';
const cacheName = prefix + '0.3.0-alpha91';
const home = new URL('index.html', scope).href;
const assets = [
  'gang-art/blitz_association_badge.png',
  'gang-art/blitz_qf.webp',
  'gang-art/blitz_wordmark.svg',
  'blitz-archives.js',
  'gang-art/blitz_sf.webp',
  'gang-art/blitz_final.webp',
  'gang-art/PAU_purified.webp',
  'gang-art/PAU_main_logo.png',
  'gang-art/PAU_main_logo.webp',
  'gang-art/PAU_purified_phrase.jpg',
  'blitz.js',
  'blitz-worker.js',
  'gang-art/intro-classic-six.png',
  'gang-art/intro-syndicate.webp',
  'gang-art/intro-pongodhead.webp',
  'gang-art/Boyz_logo_v2.webp',
  'gang-art/Eternal_Three_board_v2.webp',
  'gang-art/Hustlers_diamond_v2.png',
  'gang-art/Hustlers_logo_v2.webp',
  'gang-art/boyz-collage-v2.svg',

  'gang-art/Thord.png',
  'gang-art/Yehguahc.webp',
  'gang-art/Rodog.webp',
  'gang-art/Eternal_Three_landing_v2.webp',
  'gang-art/Eternal_Three_landing.jpeg',
  'gang-art/PAU_logo.webp',
  'gang-art/Hailey.webp',
  'gang-art/Becky.webp',
  'gang-art/Christy.webp',
  'gang-art/Eternal_Three_board.webp',

  'gang-art/Tarah.jpeg',
  'gang-art/Tarat.webp',
  'gang-art/Mother_of_Pongo_board.jpeg',
  'gang-art/Mother_of_Pongo_logo_landing.jpeg',
  'gang-art/Mam.jpeg',

  'gang-art/B1.webp',
  'gang-art/B2.webp',
  'gang-art/B3.webp',
  'gang-art/Busy_Bs_logo.webp',
  'gang-art/Busy_Bs_mask2.webp',
  'gang-art/Busy_Bs_logo.png',

  'gang-art/boyz-collage.svg',
  'gang-art/hustlers-diamond-blue.png',
  'gang-art/hustlers-diamond-green.png',
  'gang-art/hustlers-diamond-red.png',
  'gang-art/hustlers-diamond-yellow.png',
  'gang-art/warriors-red-splatter.svg',

  'index.html',
  'gang-art/bacon-lights.png',
  'gang-art/rebelz-fire.webp',
  'gang-art/warriors-bat.png',
  'gang-art/warriors-crowbar.png',
  'gang-art/warriors-gun.png',
  'gang-art/warriors-knuckles.png',

  'gang-art/Bjax.webp',
  'gang-art/Goose.webp',
  'gang-art/Pongo_Warriors_logo.webp',
  'gang-art/Rain.webp',
  'gang-art/run-down-street.jpeg',

  'gang-art/Cardigang_logo.jpeg',
  'gang-art/Cardigang_logo_v2.png',
  'gang-art/Pongo_Coin.png',
  'gang-art/DEFEATX.png',
  'gang-art/Bacon_Bros_logo_transparent.png',
  'gang-art/Belle.webp',
  'gang-art/Wallace.webp',
  'gang-art/Francis_1.webp',
  'gang-art/Francis_2.webp',
  'gang-art/Kevin.webp',
  'gang-art/merino-store.webp',
  'gang-art/pongo-precinct.webp',
  'gang-art/chain-link.jpg',

  'gang-art/hustlers-graffiti.svg',
  'gang-art/rebelz-overpass-haze.webp',
  'gang-art/T08-C12_Larry.webp',
  'gang-art/T08-C13_Jerry.png',
  'gang-art/T08-B04_Randys_Rebelz_transparent.png',

  'gang-art/T08-B03_Black_Mag_Hustlers_diamond.png',
  'gang-art/T08-C11_Chucky_Rocks.png',
  'gang-art/T08-C10_Cool_Mike.png',
  'gang-art/T08-C09_Sir_Inglish.png',
  'gang-art/pongo-boyz-color.webp',
  'gang-art/hustlers-blacktop.jpeg',
  'gang-art/e3-working.webp',
  'gang-art/T08-B05_Eternal_Three.png',
  'gang-art/pongodhead-detail.png',

  'gang-art/T08-C01_TW.png',
  'gang-art/T08-C02_Chaughey2.png',
  'gang-art/T08-C03_Ro-dog.webp',
  'gang-art/T08-C04_Randy.png',
  'gang-art/River.jpeg',
  'gang-art/T08-C06_Kid.png',
  'gang-art/T08-C07_Psycho-T.png',
  'gang-art/T08-C08_Boosy.png',

  'pwa.js',
  'audio/jingle.wav',
  'audio/loop.m4a',
  'audio/loop2.m4a',
  'audio/loop3.m4a',
  'audio/loop4.m4a',
  'audio/loop5.m4a',
  'audio/loop6.wav',
  'audio/loop7.m4a',
  'audio/victory.wav',
  'audio/pau_encounter.m4a',
  'audio/pau_encounter_final.m4a',
  'audio/e3_encounter.m4a',

  'portraits/A.jpg',
  'portraits/2.jpg',
  'portraits/3.jpg',
  'portraits/4.jpg',
  'portraits/5.jpg',
  'portraits/6.jpg',
  'portraits/7.jpg',
  'portraits/8.jpg',
  'portraits/9.jpg',
  'portraits/10.jpg',
  'portraits/J.jpg',
  'portraits/Q.jpg',
  'portraits/K.jpg',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'icons/apple-touch-icon.png',
].map(path => new URL(path, scope).href);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(assets.map(url => new Request(url, { cache: 'reload' })));
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  const isEntry = event.request.mode === 'navigate' && (url.href === scope || url.href === home);
  if (!isEntry && !assets.includes(url.href)) return;
  const key = isEntry ? home : url.href;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached=await cache.match(key);
    if(cached && event.request.headers.has('range') && /\.(wav|m4a)$/.test(url.pathname)){
      const bytes=await cached.arrayBuffer(), m=/^bytes=(\d+)-(\d*)$/.exec(event.request.headers.get('range'));
      if(m){const start=Number(m[1]),end=m[2]?Math.min(Number(m[2]),bytes.byteLength-1):bytes.byteLength-1;if(start<=end)return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':url.pathname.endsWith('.m4a')?'audio/mp4':'audio/wav','Content-Range':`bytes ${start}-${end}/${bytes.byteLength}`,'Accept-Ranges':'bytes','Content-Length':String(end-start+1)}})}
      return new Response(null,{status:416,headers:{'Content-Range':`bytes */${bytes.byteLength}`}});
    }
    return cached || fetch(event.request);
  })());
});
