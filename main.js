// Van Atta Est. 1886 -- NeonFrame Web Design
// Vanilla JS, ES modules. Loader, nav, scroll reveal, gallery lightbox.

/* ============================================================
   LOADER
   ============================================================ */
const loader = document.getElementById('loader');

if (loader) {
  // Fade out and remove after 1.4s total (logo 0.6s + rule 0.5s + 0.3s pause)
  setTimeout(() => {
    loader.classList.add('is-done');
    // Remove from accessibility tree after fade
    setTimeout(() => {
      loader.remove();
    }, 400);
  }, 1200);
}

/* ============================================================
   NAV -- sticky active link + mobile overlay
   ============================================================ */
const nav      = document.getElementById('nav');
const burger   = document.getElementById('navBurger');
const overlay  = document.getElementById('navOverlay');
const navClose = document.getElementById('navClose');

// Mobile overlay toggle
function openOverlay() {
  overlay.classList.add('is-open');
  overlay.removeAttribute('aria-hidden');
  burger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeOverlay() {
  overlay.classList.remove('is-open');
  overlay.setAttribute('aria-hidden', 'true');
  burger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

if (burger) burger.addEventListener('click', openOverlay);
if (navClose) navClose.addEventListener('click', closeOverlay);

// Close overlay on link click
document.querySelectorAll('.nav-overlay__link').forEach(link => {
  link.addEventListener('click', closeOverlay);
});

// Close on Escape
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
    closeOverlay();
    burger.focus();
  }
});

// Active nav link via IntersectionObserver on sections
const sections = document.querySelectorAll('[id]');
const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.classList.toggle(
          'is-active',
          link.getAttribute('href') === '#' + entry.target.id
        );
      });
    }
  });
}, { threshold: 0.3, rootMargin: `-${nav ? nav.offsetHeight : 68}px 0px 0px 0px` });

sections.forEach(s => sectionObserver.observe(s));

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings within the same parent
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
      const idx = siblings.indexOf(entry.target);
      entry.target.style.transitionDelay = (idx * 80) + 'ms';
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

/* ============================================================
   GALLERY LIGHTBOX
   ============================================================ */
const galleryItems = document.querySelectorAll('.gallery__item');
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt || '';
  lightbox.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.setAttribute('hidden', '');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

galleryItems.forEach(item => {
  item.setAttribute('tabindex', '0');
  item.setAttribute('role', 'button');

  const img = item.querySelector('img');
  const src = item.dataset.src || (img ? img.src : '');
  const alt = img ? img.alt : '';

  item.addEventListener('click', () => openLightbox(src, alt));
  item.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openLightbox(src, alt);
    }
  });
});

if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

if (lightbox) {
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox && !lightbox.hasAttribute('hidden')) {
    closeLightbox();
  }
});

/* ============================================================
   NAV ACTIVE STATE FALLBACK (highlight on manual scroll)
   ============================================================ */
// Already handled by IntersectionObserver above.
