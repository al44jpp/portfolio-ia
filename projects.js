(function () {
  var carousel = document.querySelector(".projects-carousel");
  if (!carousel) {
    return;
  }

  var track = carousel.querySelector(".projects-track");
  var slides = Array.from(track.children);
  var buttons = Array.from(carousel.querySelectorAll(".carousel-button"));
  var status = carousel.querySelector(".carousel-status");
  var currentIndex = 0;
  var mobileQuery = window.matchMedia("(max-width: 640px)");

  function visibleCount() {
    return mobileQuery.matches ? 1 : 3;
  }

  function updateCarousel() {
    var maxIndex = Math.max(0, slides.length - visibleCount());
    currentIndex = Math.min(currentIndex, maxIndex);

    var offset = slides[currentIndex].offsetLeft - slides[0].offsetLeft;
    track.style.transform = "translateX(-" + offset + "px)";
    buttons[0].disabled = currentIndex === 0;
    buttons[1].disabled = currentIndex === maxIndex;

    var lastVisible = Math.min(currentIndex + visibleCount(), slides.length);
    slides.forEach(function (slide, index) {
      var isVisible = index >= currentIndex && index < lastVisible;
      slide.toggleAttribute("inert", !isVisible);
      slide.setAttribute("aria-hidden", String(!isVisible));
    });

    status.textContent = visibleCount() === 1
      ? "Projet " + (currentIndex + 1) + " sur " + slides.length
      : "Projets " + (currentIndex + 1) + " à " + lastVisible + " sur " + slides.length;
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      var maxIndex = Math.max(0, slides.length - visibleCount());
      currentIndex = Math.max(0, Math.min(maxIndex, currentIndex + Number(button.dataset.direction)));
      updateCarousel();
    });
  });

  window.addEventListener("resize", updateCarousel);
  mobileQuery.addEventListener("change", updateCarousel);
  updateCarousel();
})();
