'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname, 'index.html'));
const server = http.createServer((req, res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if ((req.method === 'GET' || req.method === 'HEAD') && (pathname === '/' || pathname === '/index.html')) {
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'X-Content-Type-Options':'nosniff'});
    return res.end(req.method === 'HEAD' ? undefined : html);
  }
  if (req.method === 'GET' && pathname === '/health') {
    res.writeHead(200, {'Content-Type':'text/plain; charset=utf-8'}); return res.end('ok');
  }
  res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}); res.end('Não encontrado');
});
server.listen(Number(process.env.PORT) || 3000, '0.0.0.0', () => console.log('Estúdio disponível'));
