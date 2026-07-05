// Coronated Beauty: mobile nav + sticky book pill. No frameworks, no dependencies.
(function () {
  var header = document.getElementById('site-header');
  var toggle = document.querySelector('.nav-toggle');
  var pill = document.querySelector('.book-pill');

  if (toggle && header) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    // close the menu when a link inside it is chosen
    header.querySelectorAll('.mobile-nav a').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if (pill) {
    var reveal = function () {
      if (window.scrollY > 320) {
        pill.classList.add('is-visible');
      } else {
        pill.classList.remove('is-visible');
      }
    };
    window.addEventListener('scroll', reveal, { passive: true });
    reveal();
  }
})();
