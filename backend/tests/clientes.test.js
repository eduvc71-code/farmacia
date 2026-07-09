const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const app = require('../src/app');

const startServer = () =>
  new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, () => {
      const { port } = server.address();
      resolve({ server, port });
    });
  });

test('clientes can be listed', async () => {
  const { server, port } = await startServer();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/clientes`);

    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.success, true);
    assert.ok(Array.isArray(body.data));
    assert.ok(body.total >= 1);
  } finally {
    server.close();
  }
});

test('clientes can be created with discount data', async () => {
  const { server, port } = await startServer();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        tipo_documento: 'NINGUNO',
        nombre_razon_social: 'Cliente sin documento',
        tipo_cliente: 'descuento_especial',
        descuento_porcentaje: 15,
      }),
    });

    assert.equal(response.status, 201);
    const body = await response.json();
    assert.equal(body.success, true);
    assert.equal(body.data.tipo_cliente, 'descuento_especial');
    assert.equal(body.data.descuento_porcentaje, 15);
  } finally {
    server.close();
  }
});

test('clientes require a name', async () => {
  const { server, port } = await startServer();

  try {
    const response = await fetch(`http://127.0.0.1:${port}/api/clientes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tipo_documento: 'NINGUNO' }),
    });

    assert.equal(response.status, 400);
  } finally {
    server.close();
  }
});
