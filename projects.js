(function () {
  var revealTargets = document.querySelectorAll(".reveal-fade, .reveal-up");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    document.documentElement.classList.add("js-reveal-ready");

    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealTargets.forEach(function (target) {
      revealObserver.observe(target);
    });
  }

  var carousel = document.querySelector(".projects-carousel");
  if (!carousel) {
    return;
  }

  var track = carousel.querySelector(".projects-track");
  var allSlides = Array.from(track.children);
  var slides = allSlides;
  var buttons = Array.from(carousel.querySelectorAll(".carousel-button"));
  var skillButtons = Array.from(document.querySelectorAll(".skill-filter"));
  var status = carousel.querySelector(".carousel-status");
  var currentIndex = 0;
  var mobileQuery = window.matchMedia("(max-width: 640px)");
  var selectedSkill = "";

  function visibleCount() {
    return mobileQuery.matches ? 1 : 3;
  }

  function updateCarousel() {
    var maxIndex = Math.max(0, slides.length - visibleCount());
    currentIndex = Math.min(currentIndex, maxIndex);

    if (slides.length === 0) {
      track.style.transform = "translateX(0)";
      buttons.forEach(function (button) {
        button.disabled = true;
      });
      status.textContent = "Aucun projet ne correspond à cette compétence.";
      return;
    }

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

  skillButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      selectedSkill = selectedSkill === button.dataset.skill ? "" : button.dataset.skill;

      skillButtons.forEach(function (skillButton) {
        skillButton.setAttribute("aria-pressed", String(skillButton.dataset.skill === selectedSkill));
      });

      allSlides.forEach(function (slide) {
        var matchesSkill = !selectedSkill || Array.from(slide.querySelectorAll(".tags li")).some(function (tag) {
          return tag.textContent.trim().toLowerCase() === selectedSkill.toLowerCase();
        });
        slide.hidden = !matchesSkill;
        slide.toggleAttribute("inert", !matchesSkill);
        slide.setAttribute("aria-hidden", String(!matchesSkill));
      });

      slides = allSlides.filter(function (slide) {
        return !slide.hidden;
      });
      currentIndex = 0;
      updateCarousel();
    });
  });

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
