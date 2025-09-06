export function initSlider() {
  const slider = document.querySelector(".slider");
  if (!slider) return;

  const track = slider.querySelector(".slider__track");
  const slides = [...slider.querySelectorAll(".slide")];
  const prev = slider.querySelector(".slider__prev");
  const next = slider.querySelector(".slider__next");

  let index = 0;
  const go = (i) => {
    index = (i + slides.length) % slides.length;
    track.scrollTo({ left: track.clientWidth * index, behavior: "smooth" });
  };

  prev.addEventListener("click", () => go(index - 1));
  next.addEventListener("click", () => go(index + 1));

  // swipe/keyboard (бонус)
  slider.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") go(index - 1);
    if (e.key === "ArrowRight") go(index + 1);
  });
}
