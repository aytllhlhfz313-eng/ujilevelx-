function renderOrders() {
  const container = document.getElementById("orders-container");
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  if (!container) return;

  if (orders.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-3xl p-8 shadow text-center">
        <p class="text-gray-600">Belum ada pesanan.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = orders
    .map(
      (order) => `
    <div class="bg-white rounded-3xl p-6 shadow">
      <div class="flex justify-between items-center mb-4">
        <div>
          <h3 class="font-bold">Pesanan #${order.id}</h3>
          <p class="text-sm text-gray-500">${new Date(order.date).toLocaleString()}</p>
        </div>
        <div class="font-bold text-yellow-600">Rp${order.total.toLocaleString("id-ID")}</div>
      </div>

      <div class="space-y-3">
        ${order.items
          .map(
            (item) => `
          <div class="flex items-center gap-4">
            <img src="${item.image}" onerror="this.src='https://via.placeholder.com/100?text=No+Image'" class="w-16 h-16 rounded-lg object-cover">
            <div class="flex-1">
              <div class="font-semibold">${item.title}</div>
              <div class="text-sm text-gray-500">Qty: ${item.qty} • Rp${item.price.toLocaleString("id-ID")}</div>
            </div>
            <div class="font-bold">Rp${(item.price * item.qty).toLocaleString("id-ID")}</div>
          </div>
        `,
          )
          .join("")}
      </div>

    </div>
  `,
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderOrders();
});
