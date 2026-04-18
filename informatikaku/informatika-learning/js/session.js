localStorage.setItem("isLoggedIn", "true");
const isLoggedIn = localStorage.getItem("isLoggedIn");
const activeUserName = localStorage.getItem("activeUserName");

const userDisplayName = document.getElementById("userDisplayName");

if (userDisplayName)
  userDisplayName.textContent = activeUserName ? activeUserName : "Pengguna";

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", function (e) {

    e.preventDefault();

    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("activeUserName");
    localStorage.removeItem("activeUserEmail");

    if (
      window.location.pathname.includes("/pages/materi/") ||
      window.location.pathname.includes("/pages/quiz/")
    ) {

      window.location.href = "../../index.html";

    } else if (window.location.pathname.includes("/pages/")) {

      window.location.href = "../index.html";

    } else {

      window.location.href = "index.html";

    }

  });
}

const protectedPages = [
  "dashboard.html",
  "materi.html",
  "nilai.html",
  "pengenalan-informatika.html",
  "algoritma.html",
  "html-dasar.html",
  "css-dasar.html",
  "javascript-dasar.html",
  "basis-data.html",
  "pengenalan-informatika-quiz.html",
  "algoritma-quiz.html",
  "html-quiz.html",
  "css-quiz.html",
  "javascript-quiz.html",
  "basis-data-quiz.html"
];

const currentPage = window.location.pathname;

const isProtected = protectedPages.some(page =>
  currentPage.includes(page)
);

if (isProtected && isLoggedIn !== "true") {

  if (
    currentPage.includes("/pages/materi/") ||
    currentPage.includes("/pages/quiz/")
  )

    window.location.href = "../login.html";

  else if (currentPage.includes("/pages/"))

    window.location.href = "login.html";

}

