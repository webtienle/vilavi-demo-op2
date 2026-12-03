// Chữ chạy trong góc khuyết ảnh trang chủ: loại sản phẩm, tên sản phẩm và mô tả ngắn.
// Loại và tên tự lấy từ data.js. Mô tả ngắn sửa ở đây; chỉ mô tả sản phẩm, không ghi công dụng sức khỏe.
const tags = {
  'crush-bar': 'Thanh ăn nhẹ bổ sung đạm',
  'iso-whey-zero': 'Whey isolate có gói dùng thử',
  'iso-whey-clear': 'Thức uống đạm vị trái cây',
  'pure-whey': 'Bổ sung đạm hằng ngày',
  'hydro-whey-zero': 'Whey thủy phân và isolate',
  'hyper-mass': 'Bổ sung năng lượng và đạm',
  'tribulus-maximus': 'Viên nén 90 viên',
  'collagen-drink': 'Collagen peptide 5000 mg',
  'collagen-stick': 'Collagen dạng gói tiện mang theo',
  'softgels': 'Magnesium, MSM, Vitamin D3 + K2'
};

// Trả về danh sách [chữ, đường dẫn]; mỗi loại sản phẩm đứng trước các sản phẩm của loại đó.
module.exports = (products, href) => {
  const groups = [...new Set(products.map(p => p.group))];
  return groups.flatMap(g => [
    [g, `san-pham.html?hang=${encodeURIComponent(g)}#danh-muc`],
    ...products.filter(p => p.group === g).flatMap(p => [[p.name, href(p)], ...(tags[p.id] ? [[tags[p.id], href(p)]] : [])])
  ]);
};
