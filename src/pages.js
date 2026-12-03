// Khuôn trang dùng chung cho cả hai phong cách.
const D = require('./data');
const { company: C } = D;

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
let A = 'assets'; // đổi thành ../assets khi dựng chế độ so sánh hai phong cách
const or = s => s ? esc(s) : '<span class="tbd">Đang cập nhật</span>';
const href = p => `san-pham-${p.id}.html`;
const byId = id => D.products.find(p => p.id === id);
const brandName = id => D.brands.find(b => b.id === id).name;
const positioning = () => C.showExclusive ? C.positioning.replace('phân phối', 'phân phối độc quyền') : C.positioning;

function picture(p) {
  if (p.photo) return `<img class="photo" src="${A}/lunavita/${p.photo}.jpg" alt="${esc(p.name)}" loading="lazy">`;
  const x = p.variants.find(i => i.img);
  return x ? `<img class="cut" src="${A}/products/${x.img}.png" alt="${esc(p.name)} ${esc(x.flavor)}" loading="lazy" width="600" height="600">`
    : `<span class="noimg">${esc(p.name)}<small>Ảnh đang chờ hãng gửi</small></span>`;
}

const accent = p => p.variants ? p.variants[0].color : '#a679c4';

const card = p => `
<a class="item ${p.brand}" href="${href(p)}" data-group="${esc(p.group)}" data-brand="${p.brand}" style="--accent:${accent(p)}">
  <span class="stage"${p.photoBg ? ` style="background:${p.photoBg}"` : ''}>${picture(p)}</span>
  <span class="meta"><span class="brandname">${brandName(p.brand)}</span><strong>${esc(p.name)}</strong><span class="desc">${esc(p.short)}</span></span>
</a>`;

const head = (title, lead, id = '') => `<header class="sec-head"${id ? ` id="${id}"` : ''}><h2>${title}</h2>${lead ? `<p>${lead}</p>` : ''}</header>`;
const section = (body, cls = '', id = '') => `<section class="sec ${cls}"${id ? ` id="${id}"` : ''}><div class="wrap">${body}</div></section>`;
const banner = (title, lead, actions = '', art = '') => `<div class="banner${art ? ' with-art' : ''}"><div class="wrap"><div><h1>${title}</h1><p>${lead}</p>${actions ? `<div class="actions">${actions}</div>` : ''}</div>${art}</div></div>`;
// Hình cho banner theo sitemap: sản phẩm hero, quyền lợi đại lý, định vị Vilavi.
const artProducts = () => `<div class="art-shelf" aria-hidden="true">${['crush-dubai-45', 'iso-dark-1816', 'clear-tropical-400'].map(i => `<img src="${A}/products/${i}.png" alt="">`).join('')}</div>`;
const artBenefits = () => `<ul class="art-list" aria-label="Quyền lợi đại lý">${D.benefits.map(([t]) => `<li>${t}</li>`).join('')}</ul>`;
const artPosition = () => `<div class="art-position"><img src="${A}/brand/vilavi-white.png" alt="Vilavi"><p>${positioning()}</p><strong>${C.slogan.join('<br>')}</strong></div>`;
const featureList = list => `<div class="features">${list.map(([t, d]) => `<div class="feature"><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>`;
const stepList = list => `<ol class="steps">${list.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>`;
const slots = list => `<div class="slots">${list.map(t => `<div class="slot"><strong>${t}</strong><span>Đang cập nhật</span></div>`).join('')}</div>`;

const input = (label, name, type = 'text', req = true, full = false) => `<label${full ? ' class="full"' : ''}><span>${label}${req ? '' : ' (không bắt buộc)'}</span><input name="${name}" type="${type}"${req ? ' required' : ''}${type === 'tel' ? ' autocomplete="tel"' : ''}></label>`;
const select = (label, name, opts) => `<label><span>${label}</span><select name="${name}">${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select></label>`;
const area = (label, name) => `<label class="full"><span>${label}</span><textarea name="${name}" rows="3"></textarea></label>`;
const form = (id, fields, button) => `<form class="form" data-form="${id}">${fields}<div class="full"><button class="btn solid">${button}</button><p class="form-msg" role="status"></p></div></form>`;

const coop = () => section(`<div class="split"><div>${head('Hợp tác kinh doanh', 'Để lại thông tin, đội ngũ Vilavi sẽ liên hệ tư vấn chính sách phù hợp với mô hình của bạn.')}</div>${form('hop-tac',
  input('Họ và tên', 'ten') + input('Số điện thoại', 'dienthoai', 'tel') + input('Tên cửa hàng / đơn vị', 'donvi', 'text', false) + select('Loại hình', 'loaihinh', D.partnerTypes) + area('Nhu cầu của bạn', 'nhucau'), 'Gửi yêu cầu hợp tác')}</div>`, 'coop', 'hop-tac');

// Hình minh họa theo thương hiệu. Thương hiệu mới thêm trong data.js chưa có hình thì để trống.
const brandArt = id => {
  if (id === 'lunavita') return `<img class="art photo" src="${A}/lunavita/drink.jpg" alt="Ba chai LunaVita Collagen Drink" loading="lazy">`;
  if (id === 'biotechusa') return `<div class="art trio"><img src="${A}/products/pure-chocolate-2000.png" alt="" loading="lazy"><img src="${A}/products/iso-cookies-1816.png" alt="Sản phẩm BioTechUSA" loading="lazy"><img src="${A}/products/clear-mango-400.png" alt="" loading="lazy"></div>`;
  return '';
};

const brandPanels = () => `<div class="brands">${D.brands.map(b => `
  <a class="brandpanel ${b.id}" href="san-pham.html?hang=${b.id}">
    <div class="brandtext">${b.id === 'lunavita' ? `<img class="wordmark" src="${A}/brand/lunavita-white.png" alt="LunaVita">` : b.id === 'biotechusa' ? `<img class="wordmark btu" src="${A}/brand/biotechusa-white.png" alt="BioTechUSA">` : `<h3 class="wordtext">${b.name}</h3>`}
    <p>${b.text}</p><span class="link">Xem sản phẩm ${b.name}</span></div>
    ${brandArt(b.id)}
  </a>`).join('')}</div>`;

const video = () => `
<figure class="film">
  <div class="film-frame">
    <video autoplay muted loop playsinline preload="metadata" poster="${A}/video/poster.jpg" aria-label="Clip giới thiệu Vilavi, BioTechUSA và LunaVita"><source src="${A}/video/banner.mp4" type="video/mp4"></video>
    <button type="button" class="film-toggle" data-video data-state="playing" aria-label="Tạm dừng clip" title="Tạm dừng clip"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="i-pause" d="M7 5h3.4v14H7zM13.6 5H17v14h-3.4z"/><path class="i-play" d="M8 5.2v13.6L19 12z"/></svg></button>
  </div>
  <figcaption>Clip bản nháp, chữ trong clip sẽ được thay.</figcaption>
</figure>`;

const featured = () => `<div class="grid">${D.products.filter(p => p.hero).map(card).join('')}</div>`;
const partners = () => slots(['Logo đối tác', 'Logo đối tác', 'Logo đối tác', 'Logo đối tác']);
const certs = () => slots(['Thư ủy quyền BioTechUSA', 'Thư ủy quyền LunaVita', 'Hồ sơ nhập khẩu', 'Bản công bố sản phẩm']);
const homeCommon = () => ({ featured, partners, certs, brandPanels, video, featureList, head, section, coop, stepList });

// ---- Các trang trong sitemap ----
function sanPham() {
  const groups = [...new Set(D.products.map(p => p.group))];
  return banner('Sản phẩm phân phối', `${D.texts.brandLine}, do Vilavi nhập khẩu và phân phối tại Việt Nam.`, '<a class="btn solid" href="xac-thuc.html">Xác thực sản phẩm chính hãng</a>', artProducts())
    + section(head('Thương hiệu', '', 'thuong-hieu') + brandPanels())
    + section(head('Danh mục sản phẩm', 'Chọn thương hiệu hoặc nhóm sản phẩm.', 'danh-muc') + `
      <div class="filters" role="group" aria-label="Lọc sản phẩm"><button type="button" class="on" data-filter="all">Tất cả</button>${D.brands.map(b => `<button type="button" data-filter="${b.id}">${b.name}</button>`).join('')}${groups.map(g => `<button type="button" data-filter="${esc(g)}">${g}</button>`).join('')}</div>
      <div class="grid" id="list">${D.products.map(card).join('')}</div>`, 'alt')
    + coop();
}

const quoteLink = p => `dang-ky.html?sp=${encodeURIComponent(`${brandName(p.brand)} ${p.name}`)}#bao-gia`;
const related = p => {
  const list = D.products.filter(x => x.brand === p.brand && x.id !== p.id).slice(0, 4);
  return list.length ? section(head(`Cùng thương hiệu ${brandName(p.brand)}`, '') + `<div class="grid">${list.map(card).join('')}</div>`, 'alt') : '';
};

function chiTiet(p) {
  const back = '<a class="back" href="san-pham.html#danh-muc">Quay lại danh mục</a>';
  if (p.brand === 'lunavita') {
    return section(`${back}<div class="pdp"><div class="pdp-media" style="--accent:#a679c4"><img class="photo" src="${A}/lunavita/${p.photo}.jpg" alt="${esc(p.name)}">${p.photo2 ? `<img class="photo" src="${A}/lunavita/${p.photo2}.jpg" alt="${esc(p.name)} dạng hộp">` : ''}<p class="hint">Ảnh tạm, chờ ảnh bao bì chính thức.</p></div>
      <div class="pdp-info"><img class="pdp-logo" src="${A}/brand/lunavita.png" alt="LunaVita"><h1>${esc(p.name)}</h1><p class="lead">${esc(p.short)}</p>
      <h2>Phiên bản</h2><ul class="chips">${p.options.map(o => `<li>${esc(o)}</li>`).join('')}</ul>
      <p class="warn">Thành phần, cách dùng và cảnh báo đang được cập nhật theo hồ sơ sản phẩm.</p>
      <a class="btn solid" href="${quoteLink(p)}">Yêu cầu báo giá</a></div></div>`) + related(p) + coop();
  }
  const first = p.variants[0];
  const data = p.variants.map(x => ({ flavor: x.flavor, size: x.size, img: x.img ? `${A}/products/${x.img}.png` : '', color: x.color, facts: x.facts, warn: x.warn || '', generic: x.img === 'hydro-generic-454' }));
  return section(`${back}<div class="pdp" data-pdp='${JSON.stringify(data).replace(/'/g, '&#39;')}'>
    <div class="pdp-media" style="--accent:${first.color}"><img class="cut" data-img src="${first.img ? `${A}/products/${first.img}.png` : ''}" alt="${esc(p.name)}"${first.img ? '' : ' hidden'} width="600" height="600"><span class="noimg" data-noimg${first.img ? ' hidden' : ''}>${esc(p.name)}<small>Ảnh đang chờ hãng gửi</small></span><p class="hint" data-hint hidden>Ảnh chung của dòng, chưa ghi vị trên bao bì.</p></div>
    <div class="pdp-info"><img class="pdp-logo btu" src="${A}/brand/biotechusa.png" alt="BioTechUSA"><h1>${esc(p.name)}</h1><p class="lead">${esc(p.short)}</p>
      <h2>Chọn vị và quy cách</h2>
      <div class="variants">${p.variants.map((x, i) => `<button type="button" data-v="${i}" aria-pressed="${!i}" style="--dot:${x.color}"><b>${esc(x.flavor)}</b><small>${x.size}</small></button>`).join('')}</div>
      <div data-facts-wrap${first.facts.length ? '' : ' hidden'}><h2>${esc(p.serving)}</h2><dl class="facts" data-facts>${first.facts.map(([k, val]) => `<div><dt>${k}</dt><dd>${esc(val)}</dd></div>`).join('')}</dl></div>
      <p class="warn" data-warn${first.warn ? '' : ' hidden'}>${esc(first.warn || '')}</p>
      <dl class="info"><dt>Cách dùng</dt><dd>${esc(p.use)}</dd><dt>Dị ứng</dt><dd>${esc(p.allergen)}</dd><dt>Lưu ý</dt><dd>${esc(p.note)}</dd></dl>
      <p class="hint">Thông số tham khảo. Nhãn phụ tiếng Việt của lô hàng là căn cứ chính thức.</p>
      <a class="btn solid" href="${quoteLink(p)}">Yêu cầu báo giá</a></div></div>`) + related(p) + coop();
}

const chinhSach = () => banner('Chính sách đại lý', 'Hợp tác rõ ràng, cùng giữ giá và giữ uy tín.', '<a class="btn solid" href="dang-ky.html#bao-gia">Nhận báo giá</a>', artBenefits())
  + section(head('Quyền lợi hợp tác', 'Hỗ trợ đối tác từ khâu nhập hàng đến bán ra.', 'quyen-loi') + featureList(D.benefits))
  + section(head('Chính sách hợp tác', 'Nguyên tắc chung cho mọi đối tác.', 'chinh-sach') + featureList(D.policies), 'alt')
  + section(head('Quy trình hợp tác và mua hàng', 'Năm bước từ đăng ký đến nhận hàng.', 'quy-trinh') + stepList(D.process))
  + section(head('Giao hàng và đổi trả', 'Điều khoản chi tiết đang được hoàn thiện.', 'giao-hang') + slots(['Phạm vi và thời gian giao hàng', 'Điều kiện đổi trả']), 'alt')
  + coop();

const xacThuc = () => banner('Xác thực chính hãng', 'Kiểm tra sản phẩm do Vilavi phân phối bằng mã trên tem hoặc hộp.', '<a class="btn solid" href="#tra-cuu">Tra cứu mã</a>', artPosition())
  + section(`<div class="split"><div>${head('Tra cứu sản phẩm', 'Nhập mã trên tem hoặc hộp. Ở bản demo, hãy thử mã VLV-DEMO-001.', 'tra-cuu')}</div>
    <div><form class="form" data-check><label class="full"><span>Mã xác thực</span><input name="ma" required placeholder="VLV-DEMO-001" autocapitalize="characters"></label><div class="full"><button class="btn solid">Tra cứu</button></div></form><div class="result" data-result aria-live="polite" hidden></div></div></div>`)
  + section(head('Chứng nhận ủy quyền', 'Văn bản hãng cấp cho Vilavi.', 'uy-quyen') + slots(['Thư ủy quyền BioTechUSA', 'Thư ủy quyền LunaVita']), 'alt')
  + section(head('Nhập khẩu và công bố sản phẩm', 'Đăng tải theo từng sản phẩm.', 'nhap-khau') + slots(['Hồ sơ nhập khẩu', 'Bản tự công bố', 'Giấy đăng ký công bố', 'Mẫu nhãn phụ']) + '<p class="after"><a class="btn line" href="diem-ban.html">Xem hệ thống điểm bán</a></p>');

const dangKy = () => banner('Đăng ký đại lý và báo giá', 'Chọn việc bạn cần: nhận báo giá, đăng ký làm đại lý hoặc nhắn cho Vilavi.', '<a class="btn solid" href="#bao-gia">Yêu cầu báo giá</a><a class="btn line" href="#dai-ly">Đăng ký đại lý</a>', artBenefits())
  + section(head('Sản phẩm chủ lực', 'Một số sản phẩm tiêu biểu trong danh mục.') + featured())
  + section(`<div class="split"><div>${head('Yêu cầu báo giá', 'Cho Vilavi biết sản phẩm và số lượng dự kiến.', 'bao-gia')}</div>${form('bao-gia', input('Họ và tên', 'ten') + input('Số điện thoại', 'dienthoai', 'tel') + input('Email', 'email', 'email') + select('Sản phẩm quan tâm', 'sanpham', D.products.map(p => `${brandName(p.brand)} ${p.name}`)) + input('Số lượng dự kiến', 'soluong', 'number', false) + select('Loại hình', 'loaihinh', D.partnerTypes) + area('Ghi chú', 'ghichu'), 'Gửi yêu cầu báo giá')}</div>`, 'alt')
  + section(`<div class="split"><div>${head('Đăng ký đại lý', 'Thông tin đơn vị muốn trở thành đại lý.', 'dai-ly')}</div>${form('dai-ly', input('Tên đơn vị', 'donvi') + input('Mã số thuế', 'mst', 'text', false) + input('Người liên hệ', 'ten') + input('Số điện thoại', 'dienthoai', 'tel') + input('Tỉnh / thành', 'tinh') + select('Loại hình', 'loaihinh', D.partnerTypes) + input('Địa chỉ kinh doanh', 'diachi', 'text', true, true), 'Gửi đăng ký')}</div>`)
  + section(`<div class="split"><div>${head('Liên hệ', '', 'lien-he')}<dl class="info"><dt>${C.name}</dt><dd>${C.addresses.map(([k, a]) => `${k}: ${a}`).join('<br>')}</dd><dt>Hotline</dt><dd>${or(C.hotline)}</dd><dt>Email</dt><dd>${or(C.email)}</dd></dl></div>${form('lien-he', input('Họ và tên', 'ten') + input('Số điện thoại', 'dienthoai', 'tel') + area('Lời nhắn', 'loinhan'), 'Gửi lời nhắn')}</div>`, 'alt');

const diemBan = () => banner('Hệ thống đại lý và điểm bán', 'Mua đúng nơi để nhận đúng hàng.', '<a class="btn solid" href="dang-ky.html#dai-ly">Trở thành điểm bán</a>')
  + section(head('Điểm bán theo khu vực', 'Danh sách được cập nhật khi đối tác đi vào hoạt động.') + slots(['Hà Nội', 'TP. Hồ Chí Minh']));

const thongTin = () => banner('Về Vilavi', `${positioning()} các sản phẩm của ${D.texts.brandLine}.`)
  + section(head('Doanh nghiệp', 'Vilavi là đơn vị nhập khẩu và phân phối thuộc VMED Group.', 've-vilavi') + slots(['Câu chuyện công ty', 'Năng lực kho vận', 'Đội ngũ']))
  + section(head('Tin tức', 'Sản phẩm mới, hợp tác và kiến thức ngành.', 'tin-tuc') + slots(['Bài viết 1', 'Bài viết 2', 'Bài viết 3']), 'alt')
  + section(head('Điều khoản sử dụng và bảo mật dữ liệu', 'Nội dung do bộ phận pháp chế cung cấp.', 'dieu-khoan') + slots(['Điều khoản sử dụng', 'Chính sách bảo mật']));

// ---- Khung trang ----
const MENU = [['index.html', 'Trang chủ'], ['san-pham.html', 'Sản phẩm'], ['chinh-sach.html', 'Chính sách đại lý'], ['xac-thuc.html', 'Xác thực chính hãng'], ['dang-ky.html', 'Đăng ký đại lý | Báo giá']];

function layout(theme, file, title, body, current) {
  const links = (h, list) => `<div><h3>${h}</h3>${list.map(([t, u]) => `<a href="${u}">${t}</a>`).join('')}</div>`;
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title>${esc(title)} | Vilavi</title>
<meta name="description" content="Vilavi, nhà nhập khẩu và phân phối tại Việt Nam. Chính hãng, chính ngạch: ${esc(D.texts.brandLine)}.">
<link rel="icon" type="image/png" href="${A}/brand/favicon.png"><link rel="apple-touch-icon" href="${A}/brand/favicon.png">
<meta name="theme-color" content="#0c2c66">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${theme.fonts}" rel="stylesheet">
<link rel="stylesheet" href="${A}/css/base.css"><link rel="stylesheet" href="${A}/css/${theme.css}.css">
</head>
<body class="${theme.css}">
<a class="skip" href="#main">Đến nội dung chính</a>
<div class="demo">Bản demo: nội dung chờ duyệt, biểu mẫu chưa gửi dữ liệu đi.${theme.other ? ` <a href="../${theme.other.dir}/${file}">Xem phong cách ${theme.other.label}</a>` : ''}</div>
<header class="site">
  <div class="wrap bar">
    <a class="logo" href="index.html"><img src="${A}/brand/vilavi.png" alt="Vilavi"></a>
    <span class="grow"></span>
    <span class="hotline"><small>Hotline</small>${or(C.hotline)}</span>
    <a class="btn line small" href="diem-ban.html">Hệ thống đại lý, điểm bán</a>
    <a class="btn solid small" href="dang-ky.html">Hợp tác kinh doanh</a>
    <button class="burger" type="button" aria-expanded="false" aria-controls="menu" aria-label="Mở menu"><i></i><i></i><i></i></button>
  </div>
  <nav id="menu" aria-label="Menu chính"><div class="wrap">${MENU.map(([u, t]) => `<a href="${u}"${u === current ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<a class="mobile-only" href="diem-ban.html">Hệ thống đại lý, điểm bán</a><span class="mobile-only menu-hotline">Hotline: ${or(C.hotline)}</span></div></nav>
</header>
<main id="main">${body}</main>
<footer class="foot">
  <div class="wrap">
    <div class="cols">
      <div><img class="footlogo" src="${A}/brand/vilavi-white.png" alt="Vilavi"><p><strong>${C.name}</strong><br>${C.addresses.map(([k, a]) => `${k}: ${a}`).join('<br>')}<br>Hotline: ${or(C.hotline)}<br>Email: ${or(C.email)}</p><a href="thong-tin.html#ve-vilavi">Về Vilavi</a><a href="xac-thuc.html#uy-quyen">Cam kết và chứng nhận ủy quyền</a></div>
      ${links('Hợp tác kinh doanh và chính sách', [['Hợp tác kinh doanh', 'dang-ky.html'], ['Chính sách hợp tác', 'chinh-sach.html#chinh-sach'], ['Quy trình hợp tác và mua hàng', 'chinh-sach.html#quy-trinh'], ['Chính sách giao hàng và đổi trả', 'chinh-sach.html#giao-hang']])}
      ${links('Sản phẩm', [['Sản phẩm nổi bật', 'index.html#noi-bat'], ['Danh mục sản phẩm', 'san-pham.html#danh-muc'], ['Danh mục thương hiệu', 'san-pham.html#thuong-hieu'], ['Hệ thống đại lý và điểm bán', 'diem-ban.html'], ['Tra cứu sản phẩm chính hãng', 'xac-thuc.html#tra-cuu']])}
      <div><h3>Kết nối và điều khoản</h3>${C.socials.map(([n, u]) => u ? `<a href="${u}">${n}</a>` : `<span class="soon">${n} (đang cập nhật)</span>`).join('')}<a href="thong-tin.html#tin-tuc">Tin tức</a><a href="thong-tin.html#dieu-khoan">Điều khoản sử dụng và bảo mật dữ liệu</a></div>
    </div>
    <p class="legal">Thông tin sản phẩm mang tính tham khảo. Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh.</p>
  </div>
</footer>
<script>window.FORM_ENDPOINT=${JSON.stringify(C.formEndpoint)};</script>
<script src="${A}/js/app.js" defer></script>
</body>
</html>`;
}

const khongTimThay = () => banner('Không tìm thấy trang', 'Đường dẫn này không còn hoặc bị gõ nhầm. Chọn một mục bên dưới để tiếp tục.', '<a class="btn solid" href="index.html">Về trang chủ</a><a class="btn line" href="san-pham.html">Xem sản phẩm</a>');

function build(theme) {
  A = theme.other ? '../assets' : 'assets';
  const out = {};
  const add = (file, title, body, current = file) => { out[file] = layout(theme, file, title, body, current); };
  add('index.html', positioning(), theme.home(homeCommon(), { D, A, esc, byId, href, positioning: positioning() }));
  add('san-pham.html', 'Sản phẩm', sanPham());
  D.products.forEach(p => add(`san-pham-${p.id}.html`, p.name, chiTiet(p), 'san-pham.html'));
  add('chinh-sach.html', 'Chính sách đại lý', chinhSach());
  add('xac-thuc.html', 'Xác thực chính hãng', xacThuc());
  add('dang-ky.html', 'Đăng ký đại lý và báo giá', dangKy());
  add('diem-ban.html', 'Hệ thống đại lý và điểm bán', diemBan(), '');
  add('thong-tin.html', 'Về Vilavi', thongTin(), '');
  add('404.html', 'Không tìm thấy trang', khongTimThay(), '');
  return out;
}

module.exports = { build };
