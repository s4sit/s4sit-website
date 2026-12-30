/* One-system walk-through on the homepage: five animated steps with sample data.
   CSS runs every animation. This script only switches the steps, loops them,
   pauses when the block is off screen and handles the pause button. */
(function () {
  var film = document.getElementById('sysfilm');
  if (!film) return;

  var scenes = film.querySelectorAll('.sf-sc');
  var caps = film.querySelectorAll('.sysfilm-caps li');
  var steps = film.querySelectorAll('.sysfilm-steps button');
  var play = film.querySelector('.sysfilm-play');
  if (!scenes.length || scenes.length !== caps.length || scenes.length !== steps.length) return;

  var SECONDS = [6.4, 6.2, 6.8, 6.0, 5.8]; // how long each step stays on screen
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var current = 0;

  function show(i) {
    current = i;
    film.style.setProperty('--sd', (SECONDS[i] || 6) + 's');
    for (var k = 0; k < scenes.length; k++) {
      scenes[k].classList.remove('is-on');
      caps[k].classList.remove('is-on');
      steps[k].classList.remove('is-on');
      steps[k].classList.toggle('is-done', k < i);
      steps[k].removeAttribute('aria-current');
    }
    void film.offsetWidth; // restart the CSS animations of a step shown again
    scenes[i].classList.add('is-on');
    caps[i].classList.add('is-on');
    steps[i].classList.add('is-on');
    steps[i].setAttribute('aria-current', 'step');
  }

  function setPaused(paused) {
    film.classList.toggle('is-paused', paused);
    if (play) play.setAttribute('aria-label', paused ? 'Play the demo' : 'Pause the demo');
  }

  // The progress line of the current step ends: go to the next step, then loop.
  film.addEventListener('animationend', function (e) {
    if (e.animationName === 'sfFill') show((current + 1) % scenes.length);
  });

  Array.prototype.forEach.call(steps, function (btn, i) {
    btn.addEventListener('click', function () { setPaused(false); show(i); });
  });

  if (play) {
    play.addEventListener('click', function () { setPaused(!film.classList.contains('is-paused')); });
  }

  film.classList.add('is-live');
  show(0);

  if (reduce) return; // no autoplay: every step shows its finished state and the visitor picks steps

  // Hold the first frame until the block is on screen, and pause it when it leaves.
  if ('IntersectionObserver' in window) {
    film.classList.add('is-away');
    new IntersectionObserver(function (entries) {
      film.classList.toggle('is-away', !entries[0].isIntersecting);
    }, { threshold: 0.2 }).observe(film);
  }
})();
