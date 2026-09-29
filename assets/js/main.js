(function() {
  /* ── Theme toggle ── */
  var themeToggle = document.getElementById('themeToggle');

  function setTheme(isDark) {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggle) {
      var icon = themeToggle.querySelector('i');
      icon.classList.toggle('fa-sun', isDark);
      icon.classList.toggle('fa-moon', !isDark);
    }
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }

  var savedTheme = localStorage.getItem('theme');
  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  setTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

  if (themeToggle) {
    themeToggle.addEventListener('click', function() {
      setTheme(document.documentElement.getAttribute('data-theme') !== 'dark');
    });
  }

  /* ── Section reveal on scroll ── */
  var sections = document.querySelectorAll('.section');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    sections.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    sections.forEach(function(el) {
      el.classList.add('visible');
    });
  }

  /* ── Back to top ── */
  var backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', function() {
      backToTop.classList.toggle('show', window.scrollY > 400);
    }, { passive: true });

    backToTop.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Highlight the nav link for the section in view ── */
  var navLinks = Array.prototype.filter.call(
    document.querySelectorAll('.nav-links a'),
    function(a) { return a.getAttribute('href').charAt(0) === '#'; }
  );

  if (navLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    navLinks.forEach(function(a) {
      byId[a.getAttribute('href').slice(1)] = a;
    });

    var targets = Object.keys(byId)
      .map(function(id) { return document.getElementById(id); })
      .filter(Boolean);

    var navObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function(a) { a.classList.remove('active'); });
        byId[entry.target.id].classList.add('active');
      });
    }, { rootMargin: '-72px 0px -65% 0px' });

    targets.forEach(function(el) {
      navObserver.observe(el);
    });
  }
})();
