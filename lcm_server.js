const http = require('http');
const { URL } = require('url');
const PORT = process.env.PORT || 3000;
const PATH = '/saifullah_iba_gmail_com';

function gcd(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b) {
    let t = a % b;
    a = b;
    b = t;
  }
  return a;
}

const srv = http.createServer((req, res) => {
  try {
    const u = new URL(req.url, `http://${req.headers.host||'localhost'}`);
    if (u.pathname !== PATH) {
      res.writeHead(404, { 'content-type': 'text/plain' });
      return res.end('');
    }
    if (req.method !== 'GET') {
      res.writeHead(405, { 'content-type': 'text/plain' });
      return res.end('NaN');
    }

    const x = u.searchParams.get('x'), y = u.searchParams.get('y');
    if (x === null || y === null || !/^\d+$/.test(x) || !/^\d+$/.test(y)) {
      res.writeHead(200, { 'content-type': 'text/plain' });
      return res.end('NaN');
    }

    const a = BigInt(x), b = BigInt(y);
    let l = 0n;
    if (!(a === 0n && b === 0n)) {
      const g = gcd(a, b);
      l = (a / g) * b;
    }

    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end(l.toString());
  } catch (e) {
    res.writeHead(500, { 'content-type': 'text/plain' });
    res.end('NaN');
  }
});

srv.listen(PORT, () => console.log(`listening on ${PORT}`));
