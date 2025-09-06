export function initHamburger() {
  const header = document.querySelector(".header");
  const burger = document.querySelector(".burger");
  const nav = document.getElementById("nav");
  if (!header || !burger || !nav) return;

  const close = () => {
    header.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  };

  burger.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
  });

  nav.addEventListener("click", (e) => {
    if (e.target.matches(".nav__link")) close();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
}
