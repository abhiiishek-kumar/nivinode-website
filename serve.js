const http = require('http');
const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname);
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.xml': 'application/xml',
  '.txt': 'text/plain',
  '.json': 'application/json',
};

http.createServer((req, res) => {
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let file = path.join(dir, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(file)) {
    file = path.join(dir, '404.html');
    res.writeHead(404);
  } else {
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
  }
  fs.createReadStream(file).pipe(res);
}).listen(5500, () => {
  console.log('Server running at http://localhost:5500');
});
