export function initTabs() {
  const root = document.querySelector(".tabs");
  if (!root) return;

  const btns = Array.from(root.querySelectorAll(".tabs__btn"));
  const panes = Array.from(root.querySelectorAll(".tabs__pane"));

  const activate = (idx) => {
    btns.forEach((b, i) => {
      const active = i === idx;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
      panes[i]?.classList.toggle("is-active", active);
    });
    btns[idx].focus();
  };

  btns.forEach((btn, i) => {
    btn.addEventListener("click", () => activate(i));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") activate((i + 1) % btns.length);
      if (e.key === "ArrowLeft") activate((i - 1 + btns.length) % btns.length);
      if (e.key === "Home") activate(0);
      if (e.key === "End") activate(btns.length - 1);
    });
  });
}
