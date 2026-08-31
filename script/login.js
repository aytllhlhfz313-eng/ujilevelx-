const api = "../data/login.json";

async function login() {

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validasi kosong
  if (!email && !password) {
    alert("Email dan Password wajib diisi!");
    return;
  }

  if (!email) {
    alert("Email wajib diisi!");
    return;
  }

  if (!password) {
    alert("Password wajib diisi!");
    return;
  }

  try {

    const response = await fetch(api);
    const users = await response.json();

    const user = users.find(
      item =>
        item.email === email &&
        item.password === password
    );

    if (!user) {

      alert("Email atau Password salah!");
      return;

    }

    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    alert("Login berhasil!");

    setTimeout(() => {
      window.location.href = "../view/home.html";
    }, 1500);

  } catch (error) {

    console.error(error);

    alert("Terjadi kesalahan saat login!");

  }

}