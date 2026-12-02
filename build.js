// Dựng website tĩnh vào thư mục dist/. Không cần cài thư viện.
const fs = require('fs');
const path = require('path');
const { build } = require('./src/pages');
const theme = require('./src/theme-bento');

const root = __dirname;
const dist = path.join(root, 'dist');
const write = (file, text) => { const f = path.join(dist, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };

// Windows có thể còn giữ file video khi máy chủ xem thử đang chạy: thử lại, không được thì ghi đè.
try { fs.rmSync(dist, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
catch (e) { console.warn('Không xóa được dist cũ, ghi đè lên:', e.code); }
fs.cpSync(path.join(root, 'public'), dist, { recursive: true });
fs.cpSync(path.join(root, 'src', 'styles'), path.join(dist, 'assets', 'css'), { recursive: true });
write('assets/js/app.js', ['client.js', 'motion.js'].map(f => fs.readFileSync(path.join(root, 'src', f), 'utf8')).join('\n;\n'));

const pages = Object.entries(build(theme));
for (const [file, html] of pages) write(file, html);
write('.nojekyll', '');
console.log(`Đã dựng ${pages.length} trang vào dist/`);
