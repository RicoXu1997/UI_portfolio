(function () {
  var canvas = document.getElementById('canvas');

  function fit() {
    var s = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    document.documentElement.style.setProperty('--s', s);
  }
  fit();
  window.addEventListener('resize', fit);

  requestAnimationFrame(function () {
    setTimeout(function () { canvas.classList.add('ready'); }, 60);
  });

  function replay() {
    canvas.classList.remove('ready');
    void canvas.offsetWidth;
    canvas.classList.add('ready');
  }

  document.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'r' || k === 'R') replay();
    if (k === 't' || k === 'T') canvas.classList.toggle('light');
  });

  // keep chart text from stretching inside non-uniform svg boxes
  document.querySelectorAll('.chart svg').forEach(function (svg) {
    svg.removeAttribute('preserveAspectRatio');
  });
})();
