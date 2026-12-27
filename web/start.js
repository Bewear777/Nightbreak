(() => {
  const step = document.getElementById('step');
  const bar = document.getElementById('progress');
  const retry = document.getElementById('retry');
  retry.onclick = () => location.reload();
  const app = (window.nightbreakWeb = {
    cached: false,
    pending: false,
    checking: true,
    standalone: matchMedia('(display-mode: standalone)').matches || !!navigator.standalone,
    reload() {
      location.reload();
    },
    failure() {
      step.textContent = '资源未能完整加载，请联网后重试';
      retry.hidden = false;
    },
  });
  let running = false,
    applying = false,
    timeout;
  function run() {
    if (running) return;
    running = true;
    clearTimeout(timeout);
    step.textContent = '正在载入斗士…';
    bar.style.width = '100%';
    const js = document.createElement('script');
    js.src = '__GAME__';
    js.onerror = app.failure;
    document.body.append(js);
  }
  function onlineOnly() {
    app.checking = false;
    run();
  }
  const sw = navigator.serviceWorker;
  if (!sw || !window.isSecureContext) {
    onlineOnly();
    return;
  }
  const workerURL = new URL('./sw.js', location.href).href;
  function controlled() {
    return sw.controller && sw.controller.scriptURL === workerURL;
  }
  function whoControls() {
    if (!controlled()) return;
    sw.controller.postMessage('check');
    run();
  }
  function watchdog() {
    clearTimeout(timeout);
    timeout = setTimeout(onlineOnly, 24000);
  }
  function offer(reg) {
    if (!reg.waiting || !controlled()) return;
    app.pending = true;
    app.reload = () => {
      if (!reg.waiting) {
        location.reload();
        return;
      }
      applying = true;
      reg.waiting.postMessage('apply');
    };
  }
  sw.addEventListener('controllerchange', () => {
    if (applying) {
      location.reload();
      return;
    }
    whoControls();
  });
  sw.addEventListener('message', (e) => {
    if (e.source?.scriptURL !== workerURL) return;
    const m = e.data;
    if (m.type === 'status' && e.source === sw.controller) {
      app.cached = m.complete;
      app.checking = false;
    } else if (m.type === 'progress' && !running) {
      watchdog();
      step.textContent = '准备离线资源  ' + m.done + ' / ' + m.total;
      bar.style.width = (100 * m.done) / m.total + '%';
    }
  });
  if (controlled()) whoControls();
  else watchdog();
  // A failed update must never prevent a previously installed build from starting offline.
  sw.register('./sw.js', { scope: './', updateViaCache: 'none' })
    .then((reg) => {
      function watch() {
        const worker = reg.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          if (worker.state === 'redundant' && !controlled()) onlineOnly();
          if (worker.state === 'installed') setTimeout(() => offer(reg), 0);
          if (worker.state === 'activated') whoControls();
        });
      }
      reg.addEventListener('updatefound', watch);
      watch();
      offer(reg);
      whoControls();
      window.addEventListener('online', () => {
        reg.update().catch(() => {});
        whoControls();
      });
      window.addEventListener('pageshow', () => {
        offer(reg);
        whoControls();
      });
    })
    .catch(() => {
      if (!controlled()) onlineOnly();
    });
})();
