(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.nav');

  document.getElementById('year').textContent = new Date().getFullYear();

  window.addEventListener('scroll', function () {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  toggle.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', false);
    });
  });

  // Count-up for stats
  function countUp(el) {
    var target = parseInt(el.dataset.count, 10);
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / 1500, 1);
      el.textContent = Math.floor(target * (1 - Math.pow(1 - p, 3))).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var revealTargets = document.querySelectorAll('.section h2, .about-text, .card, .timeline li, .news-list, .contact-grid > div');
  revealTargets.forEach(function (el) { el.classList.add('reveal'); });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        if (entry.target.dataset.count) countUp(entry.target);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    revealTargets.forEach(function (el) { io.observe(el); });
    document.querySelectorAll('[data-count]').forEach(function (el) { io.observe(el); });
  } else {
    revealTargets.forEach(function (el) { el.classList.add('visible'); });
    document.querySelectorAll('[data-count]').forEach(function (el) {
      el.textContent = parseInt(el.dataset.count, 10).toLocaleString();
    });
  }
})();
