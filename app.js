// SUKHAN storefront — collection filtering and gentle reveal.
(function () {
  "use strict";

  // Scent-family filters
  var chips = document.querySelectorAll(".chip");
  var cards = document.querySelectorAll(".card");
  // The result of a filter is spoken, not just drawn: a status line that only a
  // screen reader reaches, created here so the page stays usable without this file.
  var status = document.createElement("p");
  status.id = "filterStatus";
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  status.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0";
  if (chips.length && chips[0].parentNode) chips[0].parentNode.parentNode.insertBefore(status, chips[0].parentNode.nextSibling);

  // The active chip is marked in the markup as well as coloured.
  chips.forEach(function (c) {
    c.setAttribute("aria-pressed", c.classList.contains("is-active") ? "true" : "false");
  });

  function applyFilter(chip) {
    chips.forEach(function (c) {
      var on = c === chip;
      c.classList.toggle("is-active", on);
      // A colour change alone tells a screen reader nothing, so the state is
      // carried on the button and the result is announced.
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    var filter = chip.getAttribute("data-filter");
    var shown = 0;
    cards.forEach(function (card) {
      var show = filter === "all" || card.getAttribute("data-family") === filter;
      card.classList.toggle("is-hidden", !show);
      if (show) shown += 1;
    });
    if (status) {
      status.textContent = filter === "all"
        ? "Showing all " + shown + " pieces."
        : "Showing " + shown + " " + chip.textContent.trim().toLowerCase() + " piece" + (shown === 1 ? "" : "s") + ".";
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () { applyFilter(chip); });
  });

  // Reveal-on-scroll (disabled when the user prefers reduced motion)
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".card, .section-head, .steps li, .about-inner");
    targets.forEach(function (el) { el.classList.add("reveal"); });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    targets.forEach(function (el) { io.observe(el); });
  }
})();
