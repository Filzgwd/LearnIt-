const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

if (registerForm) {
  registerForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("registerName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value.trim();

    localStorage.setItem(
      "user",
      JSON.stringify({
        name,
        email,
        password,
      })
    );

    registerMessage.textContent =
      "Registrasi berhasil. Silakan login dengan akun kamu.";
    registerMessage.className = "form-message success";

    registerForm.reset();
  });
}

const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      loginMessage.textContent =
        "Akun belum terdaftar. Silakan registrasi terlebih dahulu.";
      loginMessage.className = "form-message error";
      return;
    }

    if (email === savedUser.email && password === savedUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("activeUserName", savedUser.name);
      localStorage.setItem("activeUserEmail", savedUser.email);

      loginMessage.textContent =
        "Login berhasil. Mengalihkan ke dashboard...";
      loginMessage.className = "form-message success";

      setTimeout(() => {
        window.location.href = "dashboard.html";
      }, 1000);
    } else {
      loginMessage.textContent = "Email atau password salah.";
      loginMessage.className = "form-message error";
    }
  });
}