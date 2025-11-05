// ===== LOGIN MANUAL (ADMIN SAJA) =====
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault(); // mencegah reload halaman

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Jika admin
  if (username === "admin" && password === "admin") {
    const user = {
      name: "Admin",
      email: "rikkarikku1@gmail.com",
      picture: "images/default-user.png",
      method: "manual",
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Login berhasil sebagai Admin!");
    window.location.href = "admin.html";
  } else {
    alert("Username atau kata sandi salah!");
  }
});

// ===== LOGIN GOOGLE =====
function handleCredentialResponse(response) {
  const data = decodeJwtResponse(response.credential);

  const user = {
    name: data.name,
    email: data.email,
    picture: data.picture,
    method: "google",
  };

  localStorage.setItem("user", JSON.stringify(user));

  // Arahkan sesuai role
  if (data.email === "rikkarikku1@gmail.com") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "index.html";
  }
}

// ===== FUNGSI DECODE TOKEN JWT GOOGLE =====
function decodeJwtResponse(token) {
  const base64Url = token.split(".")[1];
  const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
  const jsonPayload = decodeURIComponent(
    atob(base64)
      .split("")
      .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
      .join("")
  );
  return JSON.parse(jsonPayload);
}

// ===== DETEKSI USER SUDAH LOGIN =====
const currentUser = JSON.parse(localStorage.getItem("user"));
if (currentUser) {
  if (currentUser.email === "rikkarikku1@gmail.com") {
    window.location.href = "admin.html";
  } else {
    window.location.href = "index.html";
  }
}

if (username === "admin" && password === "admin") {
  const user = {
    name: "Rikka Rikku",
    email: "rikkarikku1@gmail.com",
    phone: "+6281229397753",
    picture: "images/default-user.png",
  };
  localStorage.setItem("user", JSON.stringify(user));
  window.location.href = "index.html";
}

document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  // Ambil data user dari localStorage
  const storedUser = JSON.parse(localStorage.getItem("userData"));

  if (!storedUser) {
    alert("Belum ada akun yang terdaftar. Silakan register terlebih dahulu.");
    return;
  }

  // Cek apakah username/email dan password sesuai
  if (
    (storedUser.username === username || storedUser.email === username) &&
    storedUser.password === password
  ) {
    alert("Login berhasil!");
    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "index.html"; // arahkan ke halaman utama
  } else {
    alert("Username/email atau kata sandi salah!");
  }
});
