const FALLBACK_ROOMS = [
  { id: '101', building: '一教', room: '101', free: 24, total: 60 },
  { id: '204', building: '二教', room: '204', free: 8, total: 40 },
  { id: 'L3', building: '图书馆', room: '三层东区', free: 35, total: 80 }
];

function renderRooms(rooms) {
  const root = document.getElementById('room-list');
  if (!rooms.length) {
    root.innerHTML = '<div class="empty">当前筛选条件下暂无空闲自习室</div>';
    return;
  }
  root.innerHTML = rooms.map(r => (
    `<article class="card"><div><strong>${r.building} · ${r.room}</strong></div><div>剩余 <b>${r.free}</b> / ${r.total} 座</div></article>`
  )).join('');
}

const filter = document.getElementById('building-filter');
filter.addEventListener('change', () => {
  const b = filter.value;
  renderRooms(b ? FALLBACK_ROOMS.filter(r => r.building === b) : FALLBACK_ROOMS);
});
renderRooms(FALLBACK_ROOMS);
