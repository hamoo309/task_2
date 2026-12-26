/* ============================================
   SPICE HAVEN — Main JavaScript
   Handles: Navbar height offset, mobile menu,
            scroll shadow, active link state
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {
  var nav       = document.getElementById('myTopnav');
  var hamburger = document.getElementById('navHamburger');
  var hero      = document.getElementById('heroSection');

  // Set top section margin equal to fixed navbar height
  function setHeroMargin() {
    if (nav && hero) {
      hero.style.marginTop = nav.offsetHeight + 'px';
    }
  }

  setHeroMargin();
  window.addEventListener('load', setHeroMargin);
  window.addEventListener('resize', setHeroMargin);

  // Mobile hamburger toggle
  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      setTimeout(setHeroMargin, 10);
    });
  }

  // Close mobile nav on link click
  if (nav) {
    nav.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        if (hamburger) {
          hamburger.setAttribute('aria-expanded', 'false');
        }
        setTimeout(setHeroMargin, 10);
      });
    });
  }

  // Deepen navbar shadow while scrolling
  window.addEventListener('scroll', function () {
    if (nav) {
      nav.style.boxShadow = window.scrollY > 10
        ? '0 2px 14px rgba(0, 0, 0, 0.14)'
        : '0 1px 4px rgba(0, 0, 0, 0.08)';
    }
  });

  // Highlight active navigation link
  function updateActiveNav() {
    if (!nav) return;
    var page = window.location.pathname.split('/').pop() || 'index.html';
    var hash = window.location.hash;
    var links = nav.querySelectorAll('.nav-links a');

    links.forEach(function (link) {
      link.classList.remove('active');
      var href = link.getAttribute('href');
      if (hash && href === page + hash) {
        link.classList.add('active');
      } else if (!hash && href === page) {
        link.classList.add('active');
      }
    });
  }

  updateActiveNav();
  window.addEventListener('hashchange', updateActiveNav);
});
