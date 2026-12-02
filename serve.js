// Xem thử tại máy: npm run dev  ->  http://localhost:4182
require('./build');
const http = require('http'), fs = require('fs'), path = require('path');
const dist = path.join(__dirname, 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
const port = process.env.PORT || 4182;

http.createServer((req, res) => {
  let url;
  try { url = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400); return res.end(); }
  if (url.endsWith('/')) url += 'index.html';
  const file = path.join(dist, url);
  if (!file.startsWith(dist + path.sep)) { res.writeHead(403); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) {
      return fs.readFile(path.join(dist, '404.html'), (e, page) => { res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(e ? 'Không tìm thấy trang' : page); });
    }
    const head = { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes' };
    const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
    let start = 0, end = st.size - 1, code = 200;
    if (m && (m[1] || m[2])) {
      if (m[1]) { start = +m[1]; if (m[2]) end = Math.min(+m[2], end); } else start = Math.max(0, st.size - +m[2]);
      if (start > end) { res.writeHead(416); return res.end(); }
      code = 206; head['Content-Range'] = `bytes ${start}-${end}/${st.size}`;
    }
    head['Content-Length'] = end - start + 1;
    const stream = fs.createReadStream(file, { start, end });
    // File có thể đang được build lại: trả lỗi cho riêng yêu cầu này, không làm sập máy chủ.
    stream.on('error', () => { if (!res.headersSent) res.writeHead(503); res.end(); });
    stream.once('open', () => { res.writeHead(code, head); stream.pipe(res); });
    res.on('close', () => stream.destroy());
  });
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
