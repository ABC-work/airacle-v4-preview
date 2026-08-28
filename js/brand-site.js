const header = document.querySelector(".site-header");
const menu = document.querySelector(".menu-button");
let menuEnterPending = false;

function closeMenu({ restoreFocus = false } = {}) {
  menuEnterPending = false;
  header?.classList.remove("menu-open");
  menu?.setAttribute("aria-expanded", "false");
  menu?.setAttribute("aria-label", menu?.dataset.closed || "Menu");
  if (restoreFocus) menu?.focus();
}

if (header && menu) {
  const closed = menu.dataset.closed || "Menu";
  const opened = menu.dataset.open || "Close";
  menu.setAttribute("aria-expanded", "false");
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    if (event.repeat) {
      event.preventDefault();
      return;
    }
    menuEnterPending = true;
  });
  menu.addEventListener("click", (event) => {
    if (event.detail > 0) menuEnterPending = false;
    const isOpen = header.classList.toggle("menu-open");
    menu.setAttribute("aria-expanded", String(isOpen));
    menu.setAttribute("aria-label", isOpen ? opened : closed);
    if (isOpen && !menuEnterPending) {
      document.querySelector(".main-nav a")?.focus();
    }
    if (!isOpen) menuEnterPending = false;
  });
  menu.addEventListener("keyup", (event) => {
    if (event.key !== "Enter" || !menuEnterPending) return;
    menuEnterPending = false;
    if (header.classList.contains("menu-open")) {
      document.querySelector(".main-nav a")?.focus();
    }
  });
  menu.addEventListener("blur", () => { menuEnterPending = false; });
  window.addEventListener("blur", () => { menuEnterPending = false; });
}

document.querySelectorAll(".main-nav a").forEach((link) => link.addEventListener("click", closeMenu));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header?.classList.contains("menu-open")) {
    event.preventDefault();
    closeMenu({ restoreFocus: true });
  }
});
