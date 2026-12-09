const WebSocket = require('ws');
const net = require('net');

const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

wss.on('connection', (ws) => {
  const tcp = net.connect(21496, 'public-pool.io');
  ws.on('message', (msg) => tcp.write(msg));
  tcp.on('data', (data) => {
    if (ws.readyState === WebSocket.OPEN) ws.send(data.toString());
  });
  ws.on('close', () => tcp.end());
  tcp.on('close', () => ws.close());
  tcp.on('error', () => ws.close());
});
