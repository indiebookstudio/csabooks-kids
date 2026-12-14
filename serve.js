const http = require('http');
const fs = require('fs');
const path = require('path');
const PORT = Number(process.env.CSA_PREVIEW_PORT || 8080);

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.glb': 'model/gltf-binary',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg',
  '.csv': 'text/csv; charset=utf-8'
};

const server = http.createServer((req, res) => {
  let reqPath;
  try {
    reqPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }
  if (reqPath.startsWith('/api/') || !['GET', 'HEAD'].includes(req.method)) {
    res.writeHead(404).end();
    return;
  }
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.resolve(__dirname, '.' + reqPath);
  const relative = path.relative(__dirname, filePath);
  if (relative.split(path.sep).some(segment => segment === '..' || segment.startsWith('.'))) {
    res.writeHead(404).end();
    return;
  }

  let targetPath = filePath;
  if (!fs.existsSync(targetPath)) {
    const rawName = path.basename(reqPath);
    if (fs.existsSync(path.join(__dirname, 'css', rawName))) {
      targetPath = path.join(__dirname, 'css', rawName);
    } else if (fs.existsSync(path.join(__dirname, 'js', rawName))) {
      targetPath = path.join(__dirname, 'js', rawName);
    } else if (fs.existsSync(targetPath + '.html')) {
      targetPath = targetPath + '.html';
    }
  } else if (fs.statSync(targetPath).isDirectory()) {
    if (fs.existsSync(path.join(targetPath, 'index.html'))) {
      targetPath = path.join(targetPath, 'index.html');
    } else if (fs.existsSync(targetPath + '.html')) {
      targetPath = targetPath + '.html';
    }
  }

  fs.stat(targetPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('File Not Found: ' + reqPath);
      return;
    }
    const ext = path.extname(targetPath).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    const headers = { 'Content-Type': contentType, 'Accept-Ranges': 'bytes' };
    const range = req.headers.range?.match(/^bytes=(\d*)-(\d*)$/);
    let start = 0;
    let end = stats.size - 1;
    if (range && (range[1] || range[2])) {
      if (range[1]) {
        start = Number(range[1]);
        if (range[2]) end = Math.min(end, Number(range[2]));
      } else {
        start = Math.max(0, stats.size - Number(range[2]));
      }
      if (start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${stats.size}` }).end();
        return;
      }
      headers['Content-Range'] = `bytes ${start}-${end}/${stats.size}`;
    }
    headers['Content-Length'] = Math.max(0, end - start + 1);
    res.writeHead(headers['Content-Range'] ? 206 : 200, headers);
    if (req.method === 'HEAD' || end < start) {
      res.end();
    } else {
      fs.createReadStream(targetPath, { start, end }).pipe(res);
    }
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`CSA Books 4 Kids server running at http://127.0.0.1:${PORT}`);
});
