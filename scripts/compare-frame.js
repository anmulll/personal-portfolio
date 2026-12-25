// Injected into both versions by compare.mjs: reports and follows the scroll position.
// Positions are "section + how far through it", so versions of different heights still line up.
(() => {
  if (window.parent === window) return;
  const theme = new URLSearchParams(location.search).get('theme');
  if (theme) localStorage.setItem('portfolio-theme', theme);

  const send = (message) => window.parent.postMessage({ compare: true, ...message }, '*');
  const sections = () => [...document.querySelectorAll('section[id]')];
  let leading = false;

  const lead = () => {
    leading = true;
    send({ type: 'lead' });
  };
  for (const event of ['wheel', 'pointerdown', 'touchstart', 'keydown']) {
    window.addEventListener(event, lead, { passive: true, capture: true });
  }

  window.addEventListener('scroll', () => {
    if (!leading) return;
    const max = document.documentElement.scrollHeight - innerHeight;
    const current = sections().filter((s) => s.getBoundingClientRect().top <= 1).pop();
    const rect = current?.getBoundingClientRect();
    send({
      type: 'scroll',
      id: current?.id,
      part: rect ? -rect.top / rect.height : 0,
      ratio: max > 0 ? scrollY / max : 0
    });
  }, { passive: true });

  window.addEventListener('message', ({ data }) => {
    if (!data?.compare) return;
    if (data.type === 'follow') leading = false;
    if (data.type === 'scroll') {
      leading = false;
      const max = document.documentElement.scrollHeight - innerHeight;
      const target = data.id && document.getElementById(data.id);
      const rect = target?.getBoundingClientRect();
      const top = data.ratio > 0.995 ? max
        : rect ? scrollY + rect.top + data.part * rect.height
        : data.ratio * max;
      window.scrollTo({ top, behavior: 'instant' });
    }
  });

  window.addEventListener('load', () => send({ type: 'ready' }));
})();
