const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../src/app');

const startServer = () => new Promise((resolve) => {
  const server = http.createServer(app);
  server.listen(0, () => {
    const { port } = server.address();
    resolve({ server, port });
  });
});

test('login returns a JWT for valid credentials', async () => {
  const { server, port } = await startServer();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@farmacia.com', password: 'admin123' }),
    });

    assert.equal(response.status, 200);
    const body = await response.json();
    assert.ok(body.success);
    assert.ok(body.token);
  } finally {
    server.close();
  }
});

test('login rejects invalid credentials', async () => {
  const { server, port } = await startServer();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'admin@farmacia.com', password: 'wrong' }),
    });

    assert.equal(response.status, 401);
  } finally {
    server.close();
  }
});
