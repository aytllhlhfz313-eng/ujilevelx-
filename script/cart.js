let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {
  const container = document.getElementById("cart-container");

  if (!container) return;

  if (!cart || cart.length === 0) {
    container.innerHTML = `
      <div class="bg-white rounded-3xl p-8 shadow text-center">
        <p class="text-gray-600">Keranjang kosong.</p>
      </div>
    `;
    updateTotal();
    return;
  }

  container.innerHTML = cart
    .map(
      (item, index) => `

    <div
      class="bg-white rounded-3xl p-5 shadow flex items-center gap-5">

      <input
        type="checkbox"
        ${item.selected ? "checked" : ""}
        onchange="toggleSelect(${index})"
        class="w-5 h-5">

      <img
        src="${item.image}"
        onerror="this.src='https://via.placeholder.com/150?text=Gambar+tidak+tersedia'"
        class="w-24 h-24 rounded-2xl object-cover">

      <div class="flex-1">

        <h2 class="font-bold text-lg">
          ${item.title}
        </h2>

        <p class="text-orange-500 font-bold">
          Rp${item.price.toLocaleString("id-ID")}
        </p>

      </div>

      <div class="flex items-center gap-3">

        <button
          onclick="decreaseQty(${index})"
          class="w-10 h-10 rounded-lg border">

          -

        </button>

        <span>
          ${item.qty}
        </span>

        <button
          onclick="increaseQty(${index})"
          class="w-10 h-10 rounded-lg border">

          +

        </button>

      </div>

      <button
        onclick="deleteItem(${index})"
        class="bg-red-500 text-white px-4 py-2 rounded-xl">

        Hapus

      </button>

    </div>

  `,
    )
    .join("");

  updateTotal();
}

function updateTotal() {
  const selectedItems = cart.filter((item) => item.selected);

  const total = selectedItems.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);

  const totalEl = document.getElementById("total-price");
  if (totalEl) {
    totalEl.innerText = "Rp" + total.toLocaleString("id-ID");
  }
}

function toggleSelect(index) {
  cart[index].selected = !cart[index].selected;

  saveCart();
}

function increaseQty(index) {
  cart[index].qty++;

  saveCart();
}

function decreaseQty(index) {
  if (cart[index].qty > 1) {
    cart[index].qty--;
  }

  saveCart();
}

function deleteItem(index) {
  cart.splice(index, 1);

  saveCart();
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();
}

function checkout() {
  const selected = cart.filter((item) => item.selected);

  if (selected.length === 0) {
    alert("Pilih produk terlebih dahulu");

    return;
  }

  const total = selected.reduce((sum, item) => sum + item.price * item.qty, 0);

  // Save to orders history
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  orders.push({
    id: Date.now(),
    date: new Date().toISOString(),
    items: selected,
    total,
  });

  localStorage.setItem("orders", JSON.stringify(orders));

  // Remove selected items from cart
  cart = cart.filter((item) => !item.selected);
  localStorage.setItem("cart", JSON.stringify(cart));

  renderCart();

  alert("Pesanan berhasil dibuat dan disimpan ke riwayat pesanan");

  // Redirect to pesanan (order history) page
  window.location.href = "pesanan.html";
}

// Ensure render runs when page is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderCart);
} else {
  renderCart();
}
