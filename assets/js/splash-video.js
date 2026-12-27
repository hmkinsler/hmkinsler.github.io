/* Homepage and page banner background video: pause/play button, reduced motion, poster fallback.
   Loaded right after the hero markup so autoplay can be cancelled before it starts. */
(function () {
  var hero = document.querySelector(".page__hero--splash-video");
  if (!hero) return;

  var video = hero.querySelector("video");
  var button = hero.querySelector(".splash-video__toggle");
  var sources = video.querySelectorAll("source");
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // The button is optional: everything else must work without it.
  function updateButton() {
    if (!button) return;
    var label = video.paused ? "Play video" : "Pause video";
    button.setAttribute("aria-label", label);
    button.title = label;
    button.classList.toggle("is-paused", video.paused);
  }

  // Nothing playable: leave the poster up and remove the useless button.
  function fail() {
    hero.classList.remove("is-started");
    if (button) button.hidden = true;
  }

  function play() {
    var attempt = video.play();
    if (attempt) {
      attempt.catch(function (error) {
        if (error.name === "NotSupportedError") fail();
        updateButton(); // autoplay blocked: poster stays, button offers "Play video"
      });
    }
  }

  function stopForReducedMotion() {
    video.removeAttribute("autoplay");
    video.pause();
  }

  // The video stays hidden behind the poster until frames are really playing.
  video.addEventListener("playing", function () {
    hero.classList.add("is-started");
  });
  video.addEventListener("play", updateButton);
  video.addEventListener("pause", updateButton);
  video.addEventListener("error", fail);
  sources[sources.length - 1].addEventListener("error", fail);

  if (button) {
    button.addEventListener("click", function () {
      if (video.paused) play();
      else video.pause();
      updateButton();
    });
    button.hidden = false;
  }

  if (reducedMotion.addEventListener) {
    reducedMotion.addEventListener("change", function () {
      if (reducedMotion.matches) stopForReducedMotion();
    });
  }

  video.muted = true;
  if (reducedMotion.matches) stopForReducedMotion();
  else play();
  updateButton();
})();
