const items = document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {
  items.forEach((item) => {
    const top = item.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      item.classList.add("show");
    }
  });
});
