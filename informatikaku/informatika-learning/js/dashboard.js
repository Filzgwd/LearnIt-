const transitionLinks = document.querySelectorAll(
  ".link-animate, .menu-item, .logout-btn"
);

const pageTransition = document.getElementById("pageTransition");

transitionLinks.forEach(link => {
  link.addEventListener("click", function (e) {

    const href = this.getAttribute("href");

    if (href && href !== "#" && pageTransition) {

      e.preventDefault();

      pageTransition.classList.add("active");

      setTimeout(() => {
        window.location.href = href;
      }, 350);

    }

  });
});