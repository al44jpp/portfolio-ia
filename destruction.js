(function () {
  var controls = document.getElementById("destruction-controls");
  var toggle = controls && controls.querySelector(".destruction-toggle");
  var status = controls && controls.querySelector(".destruction-status");

  if (!controls || !toggle || !status) {
    return;
  }

  var active = false;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var destroyedElements = new Map();
  var animationDuration = reducedMotion.matches ? 0 : 600;

  function restoreAttribute(element, name, value) {
    if (value === null) {
      element.removeAttribute(name);
    } else {
      element.setAttribute(name, value);
    }
  }

  function restorePage() {
    destroyedElements.forEach(function (original, element) {
      window.clearTimeout(original.timer);
      restoreAttribute(element, "class", original.className);
      restoreAttribute(element, "style", original.style);
    });
    destroyedElements.clear();
  }

  toggle.addEventListener("click", function () {
    active = !active;
    document.documentElement.classList.toggle("destruction-mode", active);
    controls.classList.toggle("is-active", active);
    toggle.setAttribute("aria-pressed", String(active));

    if (active) {
      toggle.textContent = "Restaurer la page";
      status.textContent = "Cliquez sur un élément de la page pour le faire disparaître.";
      return;
    }

    restorePage();
    toggle.textContent = "Passer en mode destruction";
    status.textContent = "La page a été restaurée.";
  });

  document.addEventListener("click", function (event) {
    if (!active || !(event.target instanceof Element)) {
      return;
    }

    var element = event.target;
    if (
      element === document.body ||
      element === document.documentElement ||
      controls.contains(element)
    ) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    if (destroyedElements.has(element)) {
      return;
    }

    var original = {
      className: element.getAttribute("class"),
      style: element.getAttribute("style"),
      timer: 0
    };
    destroyedElements.set(element, original);
    element.classList.add("destruction-effect");

    original.timer = window.setTimeout(function () {
      element.classList.remove("destruction-effect");
      element.classList.add("destruction-hidden");
    }, animationDuration);
  }, true);
})();
