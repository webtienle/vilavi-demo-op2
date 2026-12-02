// Toàn bộ nội dung của website. Sửa file này rồi chạy "npm run build".
// Thông số BioTechUSA lấy từ tài liệu trong folder VILAVI (bản chờ duyệt).

const company = {
  name: 'Công ty TNHH Vilavi',
  positioning: 'Nhà nhập khẩu và phân phối tại Việt Nam',
  slogan: ['Chính hãng', 'Chính ngạch'],
  // Chỉ bật khi pháp chế đã duyệt chữ "độc quyền".
  showExclusive: false,
  // Để trống = hiển thị "Đang cập nhật".
  hotline: '',
  email: '',
  taxId: '',
  addresses: [
    ['Hà Nội', '89 Lương Định Của, Kim Liên, Hà Nội'],
    ['TP. Hồ Chí Minh', '509 Tô Hiến Thành, Diên Hồng, TP. Hồ Chí Minh']
  ],
  socials: [['Zalo OA', ''], ['Facebook', ''], ['YouTube', '']],
  // Địa chỉ nhận dữ liệu biểu mẫu (Google Apps Script, Formspree...). Để trống = chế độ demo.
  formEndpoint: ''
};

// Các câu nói về danh mục thương hiệu. Sửa ở đây, mọi trang liên quan tự đổi theo.
const texts = {
  brandLine: 'BioTechUSA, LunaVita và nhiều thương hiệu khác',
  heroLead: 'Vilavi đưa các thương hiệu quốc tế như BioTechUSA, LunaVita và nhiều nhãn hàng uy tín khác đến tận cửa hàng, nhà thuốc và phòng tập thông qua lộ trình phân phối minh bạch từ nhà sản xuất đến kệ hàng.',
  brandTitle: 'Thương hiệu phân phối',
  brandLead: '' // để trống = không hiện câu mô tả
};

const MIX = (g, ml) => `Pha ${g} g với ${ml} ml nước trong bình lắc.`;
const FACILITY = 'Sản xuất tại cơ sở có xử lý trứng, đậu phộng, các loại hạt, cần tây, cá, giáp xác và sulfur dioxide.';
const v = (flavor, size, img, color, facts, warn) => ({ flavor, size, img, color, facts, warn });
const F = (kcal, protein, carb, sugar, fat) => [['Năng lượng', kcal], ['Protein', protein], ['Carbohydrate', carb], ['Đường', sugar], ['Chất béo', fat]];

const products = [
  {
    id: 'crush-bar', brand: 'biotechusa', group: 'Protein bar', name: 'Crush Protein Bar', hero: true,
    short: 'Thanh protein 45 g phủ sô cô la, nhân hạt, mềm xen giòn.',
    serving: 'Giá trị ước tính mỗi thanh 45 g',
    use: 'Ăn trực tiếp. Bảo quản nơi khô mát, tránh nắng.',
    allergen: `Sữa, đậu nành, hạt. ${FACILITY.replace('trứng,', 'trứng, gluten,')}`,
    note: 'Có chứa collagen bò thủy phân và maltitol. Dùng quá mức có thể gây tác dụng nhuận tràng.',
    variants: [
      v('Dubai Chocolate Style', '45 g', 'crush-dubai-45', '#9dbb3f', F('193 kcal', '15,8 g', '16,2 g', '1,5 g', '9,5 g'), 'Nhân hạt dẻ cười. Dòng dị ứng đang chờ đối chiếu nhãn gốc.'),
      v('Hazelnut Nougat', '45 g', 'crush-hazelnut-45', '#c98f5a', F('194 kcal', '15,3 g', '15,8 g', '1,6 g', '9,9 g'), 'Chứa hạt phỉ.')
    ]
  },
  {
    id: 'iso-whey-zero', brand: 'biotechusa', group: 'Whey protein', name: 'Iso Whey Zero', hero: true,
    short: 'Whey isolate với ba trải nghiệm hương vị, có gói dùng thử 25 g.',
    serving: 'Mỗi khẩu phần 25 g', use: MIX(25, 200),
    allergen: `Sữa, đậu nành. ${FACILITY}`, note: 'Sản phẩm có chứa lactose.',
    variants: [
      v('Cookies & Cream', '1.816 g', 'iso-cookies-1816', '#c9a57c', F('92 kcal', '21 g', '1,0 g', '<0,5 g', '<0,5 g')),
      v('Caffé Latte', '1.816 g', 'iso-latte-1816', '#a8694a', F('94 kcal', '21 g', '1,2 g', '<0,5 g', '0,6 g'), '84 mg caffeine mỗi khẩu phần. Không khuyến cáo cho trẻ em, phụ nữ mang thai hoặc cho con bú.'),
      v('Dark Chocolate', '1.816 g', 'iso-dark-1816', '#7a4b3a', F('92 kcal', '18 g', '1,4 g', '<0,5 g', '1,3 g')),
      v('Cookies & Cream', '25 g', 'iso-cookies-25', '#c9a57c', F('92 kcal', '21 g', '1,0 g', '<0,5 g', '<0,5 g')),
      v('Caffé Latte', '25 g', 'iso-latte-25', '#a8694a', F('94 kcal', '21 g', '1,2 g', '<0,5 g', '0,6 g'), '84 mg caffeine mỗi khẩu phần. Không khuyến cáo cho trẻ em, phụ nữ mang thai hoặc cho con bú.'),
      v('Dark Chocolate', '25 g', 'iso-dark-25', '#7a4b3a', F('92 kcal', '18 g', '1,4 g', '<0,5 g', '1,3 g'))
    ]
  },
  {
    id: 'iso-whey-clear', brand: 'biotechusa', group: 'Clear protein', name: 'Iso Whey Clear', hero: true,
    short: 'Whey isolate pha thành thức uống trong, vị trái cây. Hộp 16 khẩu phần.',
    serving: 'Mỗi khẩu phần 25 g', use: `${MIX(25, 300)} Để bọt lắng rồi uống.`,
    allergen: 'Sữa. Sản xuất tại nhà máy có thực phẩm chứa trứng, đậu nành, đậu phộng, các loại hạt, cần tây, cá, giáp xác và sulfur dioxide.',
    note: 'Thực phẩm này không phải là thuốc và không có tác dụng thay thế thuốc chữa bệnh.',
    variants: [
      v('Mango', '400 g', 'clear-mango-400', '#f5a51d', F('87 kcal', '21 g', '<0,5 g', '<0,5 g', '<0,5 g')),
      v('Tropical Fruit', '400 g', 'clear-tropical-400', '#e8912d', F('88 kcal', '20 g', '1,3 g', '<0,5 g', '<0,5 g')),
      v('Peach Ice Tea', '400 g', '', '#e9775a', F('89 kcal', '21 g', '0,8 g', '<0,5 g', '<0,5 g'))
    ]
  },
  {
    id: 'pure-whey', brand: 'biotechusa', group: 'Whey protein', name: '100% Pure Whey',
    short: 'Đạm whey cho thói quen hằng ngày, từ gói 28 g đến hộp 2.000 g.',
    serving: 'Mỗi khẩu phần 28 g', use: MIX(28, 250), allergen: 'Sữa, đậu nành.', note: '“100%” là tên dòng sản phẩm.',
    variants: [
      v('Chocolate', '2.000 g', 'pure-chocolate-2000', '#8a5238', F('106 kcal', '21 g', '1,7 g', '1,0 g', '1,8 g')),
      v('Bourbon Vanilla', '2.000 g', 'pure-vanilla-2000', '#d9c07e', F('108 kcal', '21 g', '1,4 g', '1,1 g', '1,8 g')),
      v('Strawberry Matcha Latte', '900 g', 'pure-matcha-900', '#d5483f', F('106 kcal', '20 g', '3,4 g', '2,0 g', '1,3 g'), 'Có caffeine và EGCG. Không dùng cho người dưới 18 tuổi, phụ nữ mang thai hoặc cho con bú.'),
      v('Chocolate', '28 g', 'pure-chocolate-28', '#8a5238', F('106 kcal', '21 g', '1,7 g', '1,0 g', '1,8 g'))
    ]
  },
  {
    id: 'hydro-whey-zero', brand: 'biotechusa', group: 'Whey protein', name: 'Hydro Whey Zero',
    short: 'Kết hợp whey thủy phân và whey isolate, bổ sung L-Glutamine và L-Arginine.',
    serving: 'Mỗi khẩu phần 22 g', use: MIX(22, 250), allergen: `Sữa, đậu nành. ${FACILITY}`, note: 'Đọc kỹ hướng dẫn sử dụng trên nhãn.',
    variants: [
      v('Chocolate', '1.816 g', 'hydro-chocolate-1816', '#8a5238', F('85 kcal', '18 g', '1,7 g', '1,2 g', '1,0 g')),
      v('Strawberry', '1.816 g', '', '#d8506a', F('85 kcal', '18 g', '1,7 g', '1,2 g', '1,0 g'), 'Chất tạo màu Allura Red AC có thể ảnh hưởng bất lợi đến hoạt động và sự chú ý ở trẻ em.'),
      v('Vanilla', '454 g', 'hydro-generic-454', '#d9c07e', F('85 kcal', '18 g', '1,7 g', '1,2 g', '1,0 g'), 'Chất tạo màu tartrazine có thể ảnh hưởng bất lợi đến hoạt động và sự chú ý ở trẻ em.')
    ]
  },
  {
    id: 'hyper-mass', brand: 'biotechusa', group: 'Tăng cân & bổ trợ', name: 'Hyper Mass',
    short: 'Bổ sung năng lượng và đạm cho kế hoạch ăn uống kết hợp tập luyện.',
    serving: '', use: MIX(65, 450), allergen: 'Sữa, đậu nành.', note: 'Bảng dinh dưỡng sẽ công bố sau khi hãng xác nhận.',
    variants: [v('Chocolate', '4.000 g', '', '#8a5238', []), v('Vanilla', '4.000 g', '', '#d9c07e', [])]
  },
  {
    id: 'tribulus-maximus', brand: 'biotechusa', group: 'Tăng cân & bổ trợ', name: 'Tribulus Maximus',
    short: 'Tribulus Maximus dạng viên nén, quy cách 90 viên.',
    serving: '', use: 'Dùng theo hướng dẫn trên nhãn.', allergen: 'Đang cập nhật theo nhãn.', note: 'Thông tin chi tiết sẽ công bố sau khi đối chiếu hồ sơ.',
    variants: [v('Viên nén', '90 viên', 'tribulus-90', '#4fae4a', [])]
  },
  {
    id: 'collagen-drink', brand: 'lunavita', group: 'Collagen', name: 'Collagen Drink', hero: true,
    short: 'Thức uống collagen peptide 5000 mg, chai 30 ml.', photo: 'drink', photoBg: '#f1ede2',
    options: ['Chai 30 ml', 'Ba phiên bản màu']
  },
  {
    id: 'collagen-stick', brand: 'lunavita', group: 'Collagen', name: 'Collagen Supplement dạng gói',
    short: 'Gói collagen tiện mang theo với ba hương vị.', photo: 'canisters', photo2: 'sachets', photoBg: '#f2cfc4',
    options: ['Golden Citrus', 'Valour Berry', 'Aqua Mint']
  },
  {
    id: 'softgels', brand: 'lunavita', group: 'Viên mềm', name: 'LunaVita Softgels',
    short: 'Bộ ba viên mềm, mỗi hũ 30 viên.', photo: 'softgels', photoBg: '#fbfbfb',
    options: ['Magnesium Glycinate & Zinc', 'Methylsulfonylmethane (MSM)', 'Vitamin D3 + K2']
  }
];

const brands = [
  { id: 'biotechusa', name: 'BioTechUSA', from: 'Hungary', text: 'Dinh dưỡng thể thao: whey protein, clear protein, protein bar và sản phẩm bổ trợ.' },
  { id: 'lunavita', name: 'LunaVita', from: '', text: 'A rhythm of wellness from day to night. Collagen và viên bổ sung cho nhịp sống từ sáng đến tối.' }
];

const journey = [
  ['Hãng sản xuất', 'Làm việc trực tiếp với hãng. Hồ sơ gốc và nhãn gốc đi cùng danh mục.'],
  ['Nhập khẩu chính ngạch', 'Hàng về qua đường nhập khẩu chính thức, có chứng từ theo lô.'],
  ['Công bố và nhãn phụ', 'Sản phẩm được công bố và gắn nhãn phụ tiếng Việt trước khi bán.'],
  ['Kho Vilavi', 'Quản lý lô, hạn dùng và điều kiện bảo quản.'],
  ['Đại lý', 'Giao hàng kèm tài liệu sản phẩm và hỗ trợ bán hàng.'],
  ['Người dùng', 'Tra cứu để kiểm tra sản phẩm do Vilavi phân phối.']
];

const reasons = [
  ['Nguồn hàng rõ ràng', 'Nhập khẩu và phân phối chính hãng, chính ngạch.'],
  ['Một giá niêm yết', 'Giá thống nhất trên toàn hệ thống để đại lý giữ được lợi nhuận.'],
  ['Xác thực được', 'Công cụ tra cứu sản phẩm do Vilavi phân phối.'],
  ['Đồng hành bán hàng', 'Tài liệu sản phẩm, đào tạo tư vấn, sản phẩm dùng thử và vật phẩm trưng bày.']
];

const benefits = [
  ['Chiết khấu theo cấp đối tác', 'Mức cụ thể được gửi riêng trong báo giá.'],
  ['Thưởng doanh số', 'Theo quý, khi đạt mục tiêu đã thỏa thuận.'],
  ['Hỗ trợ tại điểm bán', 'Trưng bày, sản phẩm dùng thử và hoạt động trải nghiệm.'],
  ['Bộ tài liệu bán hàng', 'Thông tin sản phẩm, hình ảnh và đào tạo tư vấn.']
];

const policies = [
  ['Giá niêm yết thống nhất', 'Đối tác bán đúng giá niêm yết. Khuyến mại bằng combo, quà tặng hoặc tích điểm.'],
  ['Bán đúng kênh', 'Kinh doanh đúng kênh và khu vực đã đăng ký trong hợp đồng.'],
  ['Nội dung được duyệt', 'Chỉ dùng nội dung quảng cáo đã được duyệt cho từng sản phẩm.']
];

const process_ = [
  ['Đăng ký', 'Gửi thông tin đại lý hoặc nhu cầu nhập sỉ.'],
  ['Tư vấn', 'Nhận catalogue và báo giá.'],
  ['Ký hợp đồng', 'Thống nhất cấp đối tác và điều kiện.'],
  ['Đặt hàng', 'Xác nhận đơn và thanh toán.'],
  ['Nhận hàng', 'Giao hàng và hỗ trợ bán ra.']
];

const partnerTypes = ['Cửa hàng thực phẩm bổ sung', 'Chuỗi bán lẻ / nhà thuốc', 'Phòng gym / studio', 'PT / huấn luyện viên', 'Khác'];

module.exports = { company, texts, products, brands, journey, reasons, benefits, policies, process: process_, partnerTypes };
