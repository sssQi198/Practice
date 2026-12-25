import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));
const rooms = JSON.parse(fs.readFileSync(path.join(dir, 'rooms.json'), 'utf8'));

export const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'GET' && url.pathname === '/api/rooms') {
    const building = url.searchParams.get('building') || '';
    if (building.length > 20) {
      res.writeHead(400, { 'content-type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify({ error: 'invalid_building_param' }));
      return;
    }
    const list = building ? rooms.filter(r => r.building === building) : rooms;
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ rooms: list }));
    return;
  }
  res.writeHead(404, { 'content-type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ error: 'not_found' }));
});

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  server.listen(3001, '127.0.0.1', () => console.log('Study room API on http://127.0.0.1:3001'));
}
