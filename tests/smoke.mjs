const BASE = process.argv[2] || 'http://127.0.0.1:3001';
const res = await fetch(`${BASE}/api/rooms`);
const data = await res.json();
if (res.status !== 200 || !Array.isArray(data.rooms)) {
  throw new Error('rooms endpoint failed');
}
console.log('smoke ok:', data.rooms.length);
