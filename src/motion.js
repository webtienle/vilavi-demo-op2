// Hiệu ứng chuyển động: hiện dần khi cuộn và tự chạy hành trình 6 chặng.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;

  const rules = [
    ['.feature-row:not(.flip) .notch', 'from-left'],
    ['.feature-row:not(.flip) .feature-copy', 'from-right'],
    ['.feature-row.flip .notch', 'from-right'],
    ['.feature-row.flip .feature-copy', 'from-left'],
    ['.sec-head', 'from-bottom'],
    ['.route ol li', 'from-bottom'],
    ['.route-detail', 'from-bottom'],
    ['.features .feature', 'flip'],
    ['.grid .item', 'from-bottom'],
    ['.brands .brandpanel', 'from-bottom'],
    ['.steps li', 'from-bottom'],
    ['.slots .slot', 'from-bottom'],
    ['.film', 'zoom'],
    ['.coop .form', 'from-bottom'],
    ['.foot .cols > div', 'from-bottom']
  ];

  const io = new IntersectionObserver(entries => entries.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    io.unobserve(target);
    target.classList.add('in');
    // Gỡ lớp sau khi chạy xong để không đè lên hiệu ứng rê chuột.
    setTimeout(() => { target.classList.remove('rv', 'in', target.dataset.rv); target.style.removeProperty('--d'); }, 1500);
  }), { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

  rules.forEach(([selector, effect]) => document.querySelectorAll(selector).forEach(el => {
    // Phần đang thấy ngay khi mở trang thì giữ nguyên, tránh nháy.
    if (el.getBoundingClientRect().top < innerHeight * 0.92) return;
    const order = [...el.parentElement.children].indexOf(el);
    el.dataset.rv = effect;
    el.style.setProperty('--d', `${Math.min(order, 5) * 90}ms`);
    el.classList.add('rv', effect);
    io.observe(el);
  }));

  // Hành trình tự chuyển chặng cho đến khi người xem tự chọn.
  const route = document.querySelector('[data-route]');
  if (!route) return;
  const steps = [...route.querySelectorAll('[data-step]')];
  let timer = null, stopped = false, auto = false;
  const next = () => {
    const now = steps.findIndex(b => b.getAttribute('aria-pressed') === 'true');
    auto = true; steps[(now + 1) % steps.length].click(); auto = false;
  };
  const pause = () => { clearInterval(timer); timer = null; };
  const play = () => { if (!stopped && !timer) timer = setInterval(next, 3200); };
  steps.forEach(b => b.addEventListener('click', () => { if (!auto) { stopped = true; pause(); } }));
  route.addEventListener('pointerenter', pause);
  route.addEventListener('pointerleave', play);
  route.addEventListener('focusin', pause);
  new IntersectionObserver(([e]) => e.isIntersecting ? play() : pause(), { threshold: 0.4 }).observe(route);
})();
