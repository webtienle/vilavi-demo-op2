// Phong cách bento (theo demo Webflow): khối ảnh bo góc có khuyết, nền xám sáng, xanh Vilavi.
const running = require('./running');

module.exports = {
  dir: 'bento', label: 'bento', css: 'bento',
  fonts: 'https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,400..800;1,14..32,400..500&display=swap',
  home(h, { D, A, positioning, esc, href: productUrl }) {
    const items = running(D.products, productUrl);
    // Hai bản nối tiếp nhau để chữ chạy vòng liên tục.
    const strip = hidden => `<ul${hidden ? ' aria-hidden="true"' : ''}>${items.map(([t, u]) => `<li><a href="${u}" tabindex="-1">${esc(t)}</a></li>`).join('')}</ul>`;
    const marquee = `<div class="runner" aria-label="Danh mục sản phẩm"><div class="runner-track" style="--time:${items.length * 3.2}s">${strip(false)}${strip(true)}</div></div>`;
    const btu = D.brands.find(b => b.id === 'biotechusa');
    const luna = D.brands.find(b => b.id === 'lunavita');
    const go = (href, text) => `<a class="pill" href="${href}"><span>${text}</span><i aria-hidden="true"></i></a>`;
    // Câu khẩu hiệu tiếng Anh đã hiện riêng, nên bỏ khỏi đoạn mô tả LunaVita.
    const lunaText = luna.text.replace(/^A rhythm of wellness from day to night\.\s*/, '');
    return `
<div class="bhero">
  <div class="wrap bhero-grid">
    <div class="bhero-copy">
      <p class="positioning">${positioning}</p>
      <h1><span>${D.company.slogan[0]}</span> <span>${D.company.slogan[1]}</span></h1>
      <p class="hero-lead">${D.texts.heroLead}</p>
      <div class="tiles">
        <a class="tile light" href="san-pham.html#thuong-hieu" aria-label="${D.texts.brandTitle}: ${D.brands.map(b => esc(b.name)).join(', ')}"><small>${D.texts.brandTitle}</small><span class="ticker" aria-hidden="true" style="--n:${D.brands.length}"><span class="ticker-track">${[...D.brands, D.brands[0]].map(b => `<b>${esc(b.name)}</b>`).join('')}</span></span></a>
        <a class="tile navy" href="dang-ky.html"><b>Đăng ký<br>đại lý</b><i class="arrow" aria-hidden="true"></i></a>
      </div>
    </div>
    <div class="bhero-media">
      <div class="notch tl hand"><img src="${A}/demo/hand.jpg" alt="Bàn tay lấy hũ LunaVita Vitamin D3 và K2 ra khỏi túi" width="1952" height="1650"><span class="cut"></span>${marquee}</div>
      <a class="badge" href="san-pham.html" aria-label="Xem sản phẩm">
        <svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ring" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0"/></defs><text><textPath href="#ring" textLength="268">XEM SẢN PHẨM • XEM SẢN PHẨM •</textPath></text></svg>
        <i class="arrow" aria-hidden="true"></i>
      </a>
    </div>
  </div>
</div>

<section class="sec brandline" id="thuong-hieu-trang-chu"><div class="wrap">
  ${h.head(D.texts.brandTitle, D.texts.brandLead)}
  <div class="feature-row">
    <div class="notch tl dark"><img src="${A}/demo/athlete.jpg" alt="Vận động viên uống nước từ bình lắc sau buổi tập" loading="lazy" width="920" height="845"><span class="cut"></span></div>
    <div class="feature-copy">
      <h3><img class="wordmark btu" src="${A}/brand/biotechusa.png" alt="${esc(btu.name)}"></h3>
      <p>${btu.text}</p>
      ${go('san-pham.html?hang=biotechusa#danh-muc', `Xem sản phẩm ${esc(btu.name)}`)}
    </div>
  </div>
  <div class="feature-row flip">
    <div class="feature-copy">
      <img class="wordmark" src="${A}/brand/lunavita.png" alt="LunaVita">
      <p class="rhythm" lang="en">A rhythm of wellness from day to night</p>
      <p>${lunaText}</p>
      ${go('san-pham.html?hang=lunavita#danh-muc', 'Xem sản phẩm LunaVita')}
    </div>
    <div class="notch bl poster"><img src="${A}/demo/collagen.jpg" alt="LunaVita Collagen Drink 5000 mg cùng người mẫu" loading="lazy" width="955" height="1187"><span class="cut"></span></div>
  </div>
</div></section>

<section class="sec deep" id="hanh-trinh"><div class="wrap">
  ${h.head('Đường đi của một hộp hàng chính ngạch', 'Chọn từng chặng để xem Vilavi làm gì ở đó.')}
  <div class="route" data-route>
    <ol>${D.journey.map(([t], i) => `<li><button type="button" data-step="${i}" aria-pressed="${!i}"><i></i><b>${t}</b></button></li>`).join('')}</ol>
    <div class="route-detail" aria-live="polite">${D.journey.map(([t, d], i) => `<div data-panel="${i}"${i ? ' hidden' : ''}><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
  </div>
</div></section>

${h.section(h.head('Vì sao chọn Vilavi', '') + h.featureList(D.reasons), 'why')}
${h.section(h.head('Sản phẩm nổi bật', '', 'noi-bat') + h.featured() + '<p class="after"><a class="btn solid" href="san-pham.html#danh-muc">Xem toàn bộ sản phẩm</a></p>')}
${h.section(h.video(), 'film-sec')}
${h.section(h.head('Đối tác tiêu biểu', '') + h.partners())}
${h.section(h.head('Cam kết và chứng nhận', '') + h.certs())}
${h.coop()}`;
  }
};
