const api = "../data/landing.json";

async function getProduk() {
  try {
    const response = await fetch(api);

    const products = await response.json();

    renderProduk(products);
  } catch (error) {
    console.error("Gagal mengambil produk:", error);;;
  }
}

function renderProduk(products) {
  const container = document.getElementById("produk-container");

  container.innerHTML = products
    .map(
      (item) => `

<div
    onclick="wajibLogin()"
    class="group bg-white rounded-3xl overflow-hidden shadow-md
    hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer">

    <div class="overflow-hidden">

        <img
            src="${item.image}"
            alt="${item.title}"
            onerror="this.src='https://via.placeholder.com/400x300?text=Gambar+tidak+tersedia'"
            class="w-full h-56 object-cover group-hover:scale-110 transition duration-500">

    </div>

    <div class="p-5">

        <span
            class="inline-block bg-yellow-100 text-yellow-700 text-xs font-semibold px-3 py-1 rounded-full capitalize">

            ${item.category}

        </span>

        <h2 class="font-bold text-lg mt-3">
            ${item.title}
        </h2>

        <p class="text-sm text-gray-500 mt-2 line-clamp-2">
            ${item.description}
        </p>

        <div class="flex justify-between items-center mt-5">

            <p class="text-xl font-bold text-yellow-600">
                Rp${item.price.toLocaleString("id-ID")}
            </p>

            <div class="flex items-center gap-1">

                <span class="text-yellow-400">★</span>

                <span>${item.rating}</span>

            </div>

        </div>

    </div>

</div>

`,
    )
    .join("");
}

document.addEventListener("DOMContentLoaded", () => {
  getProduk();
});

function wajibLogin() {
  const konfirmasi = confirm(
    "Anda wajib login terlebih dahulu!\n\nKlik OK untuk menuju halaman Login.",
  );

  if (konfirmasi) {
    window.location.href = "login.html";
  }
}
