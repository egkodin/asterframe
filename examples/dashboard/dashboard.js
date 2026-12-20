// Shared by both versions so the comparison changes the design, not the underlying behavior.
const orders = [
  { id: 'S-1042', name: 'Northbank Books', items: 6, status: 'Needs review', time: '10:30' },
  { id: 'S-1041', name: 'Common Ground', items: 14, status: 'Ready', time: '11:00' },
  { id: 'S-1040', name: 'Maple Studio', items: 4, status: 'Ready', time: '11:30' },
  { id: 'S-1039', name: 'Field & Coast', items: 8, status: 'Dispatched', time: '09:15' },
];
const filter = document.querySelector('#status-filter');
const rows = document.querySelector('#orders-body');
const count = document.querySelector('#result-count');
function render() {
  const visible = orders.filter(order => !filter.value || order.status === filter.value);
  const elements = visible.map(order => {
    const row = document.createElement('tr');
    const orderId = document.createElement('th');
    orderId.scope = 'row';
    orderId.textContent = order.id;
    row.append(orderId);
    for (const [key, value] of Object.entries({ name: order.name, items: order.items, status: order.status, time: order.time })) {
      const cell = document.createElement('td');
      cell.textContent = value;
      cell.dataset.field = key;
      if (key === 'status') cell.dataset.status = order.status;
      row.append(cell);
    }
    return row;
  });
  rows.replaceChildren(...elements);
  count.textContent = `${visible.length} of ${orders.length} orders`;
}
filter.addEventListener('change', render);
render();
