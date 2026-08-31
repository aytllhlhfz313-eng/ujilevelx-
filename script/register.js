async function register() {

  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  // Validasi kosong
  if (!username && !email && !password) {
    alert("Username, Email, dan Password wajib diisi!");
    return;
  }

  if (!username) {
    alert("Username wajib diisi!");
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

  alert("Register berhasil!");

  setTimeout(() => {
    window.location.href = "home.html";
  }, 1500);

}