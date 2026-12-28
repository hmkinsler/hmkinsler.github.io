/* Homepage and page banner background video: autoplay, pause/play button, poster fallback.
   Always starts playing, even when the visitor's system asks for reduced motion;
   the pause button lets people stop it. */
(function () {
  var hero = document.querySelector(".page__hero--splash-video");
  if (!hero) return;

  var video = hero.querySelector("video");
  var button = hero.querySelector(".splash-video__toggle");
  var sources = video.querySelectorAll("source");
  var pausedByVisitor = false;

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
        if (error.name === "NotAllowedError") playOnFirstInteraction();
        updateButton(); // autoplay blocked: poster stays, button offers "Play video"
      });
    }
  }

  // Some browsers block autoplay (battery saver, browser settings) until the
  // visitor clicks, taps or presses a key. The button handles its own clicks.
  function playOnFirstInteraction() {
    function start(event) {
      document.removeEventListener("click", start, true);
      document.removeEventListener("keydown", start, true);
      if (button && button.contains(event.target)) return;
      if (video.paused) video.play().catch(updateButton);
    }
    document.addEventListener("click", start, true);
    document.addEventListener("keydown", start, true);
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
      pausedByVisitor = !video.paused;
      if (video.paused) play();
      else video.pause();
      updateButton();
    });
    button.hidden = false;
  }

  // Browsers sometimes pause background video themselves (hidden tab, Back button).
  function resume() {
    if (video.paused && !pausedByVisitor && !document.hidden) play();
  }
  document.addEventListener("visibilitychange", resume);
  window.addEventListener("pageshow", resume);
  window.addEventListener("focus", resume);

  // If the download stalls before the first frame, ask for the file again (twice at most).
  var lastProgress = Date.now();
  var retries = 0;
  video.addEventListener("progress", function () {
    lastProgress = Date.now();
  });
  var watchdog = setInterval(function () {
    if (hero.classList.contains("is-started") || retries === 2) {
      clearInterval(watchdog);
    } else if (!document.hidden && !video.paused && Date.now() - lastProgress > 4000) {
      retries += 1;
      lastProgress = Date.now();
      video.load();
      play();
    }
  }, 1000);

  video.muted = true;
  play();
  updateButton();
})();
