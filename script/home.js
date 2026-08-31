const api = "../data/produk.json";

let allProducts = [];

async function getProduk() {
  try {
    const response = await fetch(api);

    const products = await response.json();

    allProducts = products;

    renderProduk(products);
  } catch (error) {
    console.error("Gagal mengambil produk:", error);
  }
}

function renderProduk(products) {
  const container = document.getElementById("produk-container");

  if (products.length === 0) {
    container.innerHTML = `
      <div class="col-span-full text-center py-10">
        <h2 class="text-2xl font-bold text-gray-400">
          Produk Tidak Ditemukan
        </h2>
      </div>
    `;

    return;
  }

  container.innerHTML = products
    .map(
      (item) => `

<a
  href="detail.html?id=${item.id}"
  class="group block bg-white rounded-3xl overflow-hidden border border-orange-100
  hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

  <div class="relative overflow-hidden">

    <img
      src="${item.image}"
      alt="${item.title}"
      onerror="this.src='https://via.placeholder.com/400x300?text=Gambar+tidak+tersedia'"
      class="w-full h-48 object-cover
      group-hover:scale-110 transition duration-500">

    <div
      class="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow flex items-center gap-1">

      <span class="text-yellow-400">★</span>

      <span class="font-semibold text-sm">
        ${item.rating}
      </span>

    </div>

  </div>

  <div class="p-5">

    <span
      class="inline-block bg-orange-100 text-orange-600
      text-xs font-semibold px-3 py-1 rounded-full capitalize">

      ${item.category}

    </span>

    <h2
      class="font-bold text-lg mt-3 text-gray-800 line-clamp-1">

      ${item.title}

    </h2>

    <p
      class="text-sm text-gray-500 mt-2 line-clamp-2 h-10">

      ${item.description}

    </p>

    <div class="mt-4">

      <p class="text-2xl font-bold text-orange-500">

        Rp${item.price.toLocaleString("id-ID")}

      </p>

    </div>

    <button
      class="w-full mt-5 bg-black text-white py-3 rounded-2xl
      font-medium hover:bg-orange-500 transition">

      Lihat Detail

    </button>

  </div>

</a>

`,
    )
    .join("");
}

function searchProduk(keyword) {
  const hasil = allProducts.filter(
    (item) =>
      item.title.toLowerCase().includes(keyword.toLowerCase()) ||
      item.category.toLowerCase().includes(keyword.toLowerCase()),
  );

  renderProduk(hasil);
}

document.addEventListener("DOMContentLoaded", () => {
  getProduk();

  const searchInput = document.getElementById("search-input");

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchProduk(e.target.value);
    });
  }
});
