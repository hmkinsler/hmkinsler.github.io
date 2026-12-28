/* Photo slideshows (_includes/slideshow.html). Without this script the photos can still be swiped. */
(function () {
  document.querySelectorAll(".slideshow:not(.is-ready)").forEach(function (show) {
    var track = show.querySelector(".slideshow__track");
    var count = show.querySelector(".slideshow__count");
    var captions = show.querySelectorAll(".slideshow__caption");
    var total = track.children.length;
    show.classList.add("is-ready");
    if (total < 2) return;

    var index = 0; // photo on screen
    var target = 0; // photo being scrolled to, so quick clicks add up
    var settle;

    function go(step) {
      var next = target + step;
      var wraps = next < 0 || next >= total;
      var still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      clearTimeout(settle);
      target = (next + total) % total;
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: wraps || still ? "auto" : "smooth"
      });
    }

    function update() {
      if (track.clientWidth) index = Math.round(track.scrollLeft / track.clientWidth);
      var text = "Photo " + (index + 1) + " of " + total;
      if (count.textContent !== text) count.textContent = text;
      captions.forEach(function (caption, i) {
        caption.classList.toggle("is-current", i === index);
      });
      if (!("onscrollend" in window)) {
        clearTimeout(settle);
        settle = setTimeout(settled, 600); // older browsers
      }
    }

    // After a swipe, the buttons continue from the photo it landed on.
    function settled() {
      target = index;
    }

    [["prev", -1], ["next", 1]].forEach(function (item) {
      var button = show.querySelector(".slideshow__button--" + item[0]);
      button.addEventListener("click", function () { go(item[1]); });
      button.hidden = false;
    });
    track.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      go(event.key === "ArrowRight" ? 1 : -1);
    });
    track.addEventListener("scroll", update, { passive: true });
    track.addEventListener("scrollend", settled);
    count.hidden = false;
    update();
  });
})();
