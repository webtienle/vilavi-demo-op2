const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const press = (list, on) => list.forEach(b => b.setAttribute('aria-pressed', b === on));

const burger = $('.burger');
burger?.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', open);
  burger.setAttribute('aria-label', open ? 'Đóng menu' : 'Mở menu');
});
$$('#menu a').forEach(a => a.addEventListener('click', () => { document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false); }));

// Clip banner
const video = $('.film video'), toggle = $('[data-video]');
if (video) {
  const label = () => {
    const text = video.paused ? 'Phát clip' : 'Tạm dừng clip';
    toggle.dataset.state = video.paused ? 'paused' : 'playing';
    toggle.setAttribute('aria-label', text); toggle.title = text;
  };
  video.addEventListener('play', label); video.addEventListener('pause', label);
  toggle.addEventListener('click', () => video.paused ? video.play() : video.pause());
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { video.removeAttribute('autoplay'); video.pause(); }
  label();
}

// Đường đi chính ngạch
$$('[data-route]').forEach(route => {
  const steps = $$('[data-step]', route);
  steps.forEach(b => b.addEventListener('click', () => {
    press(steps, b);
    route.style.setProperty('--progress', b.dataset.step / (steps.length - 1));
    $$('[data-panel]', route).forEach(p => { p.hidden = p.dataset.panel !== b.dataset.step; });
  }));
});

// Sân khấu hương vị
const stage = $('[data-stage]');
if (stage) {
  const items = JSON.parse(stage.dataset.stage), picks = $$('[data-pick]', stage), shot = $('[data-shot]', stage);
  items.forEach(i => { new Image().src = i.img; });
  picks.forEach(b => b.addEventListener('click', () => {
    const x = items[b.dataset.pick];
    press(picks, b);
    stage.style.setProperty('--bg', x.bg); stage.style.setProperty('--fg', x.ink);
    shot.src = x.img; shot.alt = `${x.name} ${x.flavor}`; shot.classList.toggle('photo', !!x.photo);
    shot.classList.remove('pop'); void shot.offsetWidth; shot.classList.add('pop');
    $('[data-caption]', stage).innerHTML = `<b>${x.name}</b> ${x.flavor}, ${x.size}`;
    $('[data-link]', stage).href = x.url;
  }));
}

// Lọc sản phẩm
const filters = $$('[data-filter]');
function applyFilter(key) {
  const btn = filters.find(b => b.dataset.filter === key);
  if (!btn) return;
  filters.forEach(b => b.classList.toggle('on', b === btn));
  $$('#list .item').forEach(c => { c.hidden = !(key === 'all' || c.dataset.brand === key || c.dataset.group === key); });
}
filters.forEach(b => b.addEventListener('click', () => applyFilter(b.dataset.filter)));
if (filters.length) applyFilter(new URLSearchParams(location.search).get('hang') || 'all');

// Trang chi tiết: đổi vị
const pdp = $('[data-pdp]');
if (pdp) {
  const list = JSON.parse(pdp.dataset.pdp), buttons = $$('[data-v]', pdp);
  const el = k => $(`[data-${k}]`, pdp);
  const show = i => {
    const x = list[i];
    press(buttons, buttons[i]);
    $('.pdp-media', pdp).style.setProperty('--accent', x.color);
    el('img').hidden = !x.img; if (x.img) el('img').src = x.img;
    el('noimg').hidden = !!x.img;
    el('hint').hidden = !x.generic;
    el('facts-wrap').hidden = !x.facts.length;
    el('facts').replaceChildren(...x.facts.map(([k, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), n = document.createElement('dd'); t.textContent = k; n.textContent = v; d.append(t, n); return d; }));
    el('warn').hidden = !x.warn; el('warn').textContent = x.warn;
  };
  buttons.forEach(b => b.addEventListener('click', () => show(+b.dataset.v)));
  show(0);
}

// Chọn sẵn sản phẩm khi đi từ trang chi tiết sang form báo giá
const wanted = new URLSearchParams(location.search).get('sp');
const productSelect = $('select[name="sanpham"]');
if (wanted && productSelect && [...productSelect.options].some(o => o.value === wanted)) productSelect.value = wanted;

// Biểu mẫu
$$('[data-form]').forEach(form => form.addEventListener('submit', async e => {
  e.preventDefault();
  const msg = $('.form-msg', form), button = $('button', form);
  if (!window.FORM_ENDPOINT) { form.reset(); msg.textContent = 'Biểu mẫu đã hợp lệ. Đây là bản demo nên dữ liệu chưa được gửi đi.'; return; }
  button.disabled = true; msg.textContent = 'Đang gửi...';
  try {
    const body = new FormData(form); body.append('bieumau', form.dataset.form);
    const res = await fetch(window.FORM_ENDPOINT, { method: 'POST', body });
    if (!res.ok) throw new Error(res.status);
    form.reset(); msg.textContent = 'Đã gửi yêu cầu. Vilavi sẽ liên hệ với bạn.';
  } catch { msg.textContent = 'Chưa gửi được. Kiểm tra kết nối mạng rồi bấm gửi lại.'; }
  button.disabled = false;
}));

// Tra cứu mã (dữ liệu mẫu)
$('[data-check]')?.addEventListener('submit', e => {
  e.preventDefault();
  const code = e.target.ma.value.trim().toUpperCase(), box = $('[data-result]');
  const ok = code === 'VLV-DEMO-001';
  const h = document.createElement('h3'), p = document.createElement('p');
  h.textContent = ok ? 'Mã hợp lệ (dữ liệu mẫu)' : `Chưa tìm thấy mã ${code}`;
  p.textContent = ok ? 'Sản phẩm mẫu: BioTechUSA Iso Whey Zero 1.816 g.' : 'Kiểm tra lại từng ký tự trên tem, hoặc gửi mã cho Vilavi qua mục Liên hệ.';
  box.className = `result ${ok ? 'good' : 'bad'}`; box.replaceChildren(h, p); box.hidden = false;
});
