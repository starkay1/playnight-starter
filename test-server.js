// 简单的测试服务器
const http = require('http');

const port = process.env.PORT || 55301;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  
  if (req.url === '/health') {
    res.end(JSON.stringify({ ok: true, message: 'Test server running' }));
  } else {
    res.end(JSON.stringify({ message: 'Hello from test server', port: port }));
  }
});

server.listen(port, () => {
  console.log(`Test server running on port ${port}`);
});

server.on('error', (err) => {
  console.error('Server error:', err);
});
