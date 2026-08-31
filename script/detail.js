const api = "../data/produk.json";

let quantity = 1;

async function getDetailProduk() {
  const params = new URLSearchParams(window.location.search);

  const id = parseInt(params.get("id"));

  const response = await fetch(api);

  const products = await response.json();

  const product = products.find((item) => item.id === id);

  renderDetail(product);
}

function renderDetail(product) {
  const container = document.getElementById("detail-produk");

  container.innerHTML = `

    <div>

      <img
        src="${product.image}"
        onerror="this.src='https://via.placeholder.com/600x500?text=Gambar+tidak+tersedia'"
        class="w-full h-[500px] object-cover rounded-3xl shadow-lg">

    </div>

    <div>

      <span
        class="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm">

        ${product.category}

      </span>

      <h1 class="text-4xl font-bold mt-5">

        ${product.title}

      </h1>

      <div class="flex items-center gap-2 mt-4">

        <span class="text-yellow-500 text-xl">
          ★
        </span>

        <span class="font-semibold">
          ${product.rating}
        </span>

      </div>

      <h2 class="text-3xl font-bold text-yellow-600 mt-6">

        Rp${product.price.toLocaleString("id-ID")}

      </h2>

      <p class="text-gray-600 leading-relaxed mt-6">

        ${product.description}

      </p>

      <!-- Quantity -->

      <div class="flex items-center gap-4 mt-8">

        <button
          onclick="decreaseQty()"
          class="w-12 h-12 bg-white rounded-xl border text-xl font-bold">

          -

        </button>

        <span
          id="qty"
          class="text-xl font-bold">

          1

        </span>

        <button
          onclick="increaseQty()"
          class="w-12 h-12 bg-white rounded-xl border text-xl font-bold">

          +

        </button>

      </div>

      <!-- Button -->

      <div class="flex gap-4 mt-8">

        <button
          onclick="addToCart(${product.id})"
          class="flex-1 bg-black text-white py-4 rounded-2xl font-semibold hover:bg-gray-800 transition">

          Tambah ke Keranjang

        </button>

        <button
          onclick="buyNow(${product.id})"
          class="flex-1 bg-yellow-600 text-white py-4 rounded-2xl font-semibold hover:bg-yellow-700 transition">

          Pesan Sekarang

        </button>

      </div>

    </div>

  `;

  feather.replace();
}

function increaseQty() {
  quantity++;

  document.getElementById("qty").innerText = quantity;
}

function decreaseQty() {
  if (quantity > 1) {
    quantity--;

    document.getElementById("qty").innerText = quantity;
  }
}

function addToCart(id) {
  fetch(api)
    .then((res) => res.json())
    .then((products) => {
      const product = products.find((item) => item.id === id);

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existing = cart.find((item) => item.id === id);

      if (existing) {
        existing.qty += quantity;
      } else {
        cart.push({
          ...product,
          qty: quantity,
          selected: false,
        });
      }

      localStorage.setItem("cart", JSON.stringify(cart));

      alert("Produk berhasil ditambahkan");
    });
}

function buyNow(id) {
  fetch(api)
    .then((res) => res.json())
    .then((products) => {
      const product = products.find((item) => item.id === id);
      if (!product) {
        alert("Produk tidak ditemukan.");
        return;
      }

      const orders = JSON.parse(localStorage.getItem("orders")) || [];
      const orderItem = {
        ...product,
        qty: quantity,
        selected: false,
      };
      const total = product.price * quantity;

      orders.push({
        id: Date.now(),
        date: new Date().toISOString(),
        items: [orderItem],
        total,
      });

      localStorage.setItem("orders", JSON.stringify(orders));

      alert("Pesanan berhasil dibuat dan disimpan ke riwayat pesanan");
      window.location.href = "pesanan.html";
    });
}

getDetailProduk();
