(function () {
  var cards = Array.prototype.slice.call(document.querySelectorAll(".asset-card"));
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".filter-button"));
  var visibleCount = document.getElementById("visible-count");
  var totalCount = document.getElementById("total-count");

  function setCounts(count) {
    if (visibleCount) {
      visibleCount.textContent = String(count);
    }
    if (totalCount) {
      totalCount.textContent = String(cards.length);
    }
  }

  function applyFilter(category) {
    var shown = 0;

    cards.forEach(function (card) {
      var matches = category === "all" || card.dataset.category === category;
      card.classList.toggle("is-hidden", !matches);
      if (matches) {
        shown += 1;
      }
    });

    buttons.forEach(function (button) {
      var active = button.dataset.filter === category;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });

    setCounts(shown);
  }

  cards.forEach(function (card) {
    var image = card.querySelector("img");
    if (!image) {
      return;
    }

    image.addEventListener("error", function () {
      card.classList.add("image-failed");
      image.alt = image.alt + " (image failed to load)";
    });
  });

  buttons.forEach(function (button) {
    button.setAttribute("aria-pressed", button.classList.contains("is-active") ? "true" : "false");
    button.addEventListener("click", function () {
      applyFilter(button.dataset.filter || "all");
    });
  });

  setCounts(cards.length);
})();
