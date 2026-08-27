const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu-button");

function closeMenu() {
  header?.classList.remove("menu-open");
  menu?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("aria-label", menu?.dataset.closed || "Menu");
}

if (header && menu) {
  const closed = menu.dataset.closed || "Menu";
  const opened = menu.dataset.open || "Close";
  menu.setAttribute("aria-expanded", "false");
  menu.addEventListener("click", () => {
    const isOpen = header.classList.toggle("menu-open");
    menu.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-label", isOpen ? opened : closed);
  });
}

document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});
