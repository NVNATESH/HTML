const http = require('http');
const server = http.createServer((req, res) => {
  res.statusCode = 200; // OK status
  res.setHeader('Content-Type', 'text/plain');
  res.end('Hello from Node.js!');
});
server.listen(3000, () => {
  console.log('Server running at http://localhost:3000/');
});