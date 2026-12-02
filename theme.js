/* Bascule entre thème clair et thème sombre.
   Par défaut, la page suit le thème du navigateur ; un clic sur le bouton
   force l'autre thème, et ce choix est mémorisé pour les prochaines visites. */
(function () {
  var root = document.documentElement;
  var STORAGE_KEY = "theme";
  var systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  // Appliquer le choix mémorisé tout de suite (script chargé dans le <head>)
  try {
    var saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    }
  } catch (e) {
    // Stockage indisponible : on reste sur le thème du navigateur
  }

  function currentTheme() {
    var forced = root.getAttribute("data-theme");
    if (forced === "light" || forced === "dark") {
      return forced;
    }
    return systemDark.matches ? "dark" : "light";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var button = document.getElementById("theme-toggle");
    if (!button) {
      return;
    }

    function updateLabel() {
      var label = currentTheme() === "dark"
        ? "Passer en mode clair"
        : "Passer en mode sombre";
      button.setAttribute("aria-label", label);
      button.setAttribute("title", label);
    }

    button.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch (e) {
        // Le choix s'applique quand même pour cette visite
      }
      updateLabel();
    });

    // Si le thème du système change et qu'aucun choix n'a été fait
    systemDark.addEventListener("change", updateLabel);

    updateLabel();
  });
})();
