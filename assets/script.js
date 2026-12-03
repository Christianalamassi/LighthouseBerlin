(function () {
  const slides = document.querySelectorAll('.bg-slide');
  if (slides.length < 2) return;

  let current = 0;
  setInterval(function () {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }, 8000);
})();