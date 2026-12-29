// 切换为按需缓存前，保留旧版预缓存中的 OCR 核心；只复制本机已有响应，不发网络请求。
self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const names = (await caches.keys()).filter((name) => name.startsWith('workbox-precache-'));
      if (!names.length) return;
      const assets = new Set(
        ['worker.min.js', 'tesseract-core-simd-lstm.wasm.js', 'tesseract-core-lstm.wasm.js'].map(
          (name) => new URL(`tesseract/${name}`, self.registration.scope).href,
        ),
      );
      const target = await caches.open('tool-workshop-tesseract-core-v1');
      for (const name of names) {
        const cache = await caches.open(name);
        for (const request of await cache.keys()) {
          const url = new URL(request.url);
          url.search = '';
          if (!assets.has(url.href) || (await target.match(url.href))) continue;
          const response = await cache.match(request);
          if (response?.ok) await target.put(url.href, response);
        }
      }
      // 复制失败会使新 SW 安装失败，旧版本继续工作，避免清理掉尚未迁移的离线资源。
    })(),
  );
});
