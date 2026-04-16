/**
 * script.js — Rankup Static Site
 * Vanilla JS: navigation, counters, smooth scroll CTAs, inline form, scroll-reveal.
 */

/* ============================================================
   Helper: detect current page
   ============================================================ */
const isFormPage = document.querySelector('.form-page') !== null;
const isHomePage = !isFormPage;

/* ============================================================
  Lightweight Scroll Reveal (replaces heavy GSAP/ScrollTrigger)
  ============================================================ */
function initReveal() {
  const revealIds = [
    'hero-content', 'hero-image', 'problem-content', 'problem-image', 'how-header',
    'step-0', 'step-1', 'step-2', 'step-3', 'benefits-header', 'benefit-0', 'benefit-1',
    'benefit-2', 'benefit-3', 'proof-content', 'pricing-header', 'pricing-0',
    'pricing-1', 'pricing-2', 'finalcta-content', 'contact-content',
  ];

  const nodes = revealIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!nodes.length) return;

  nodes.forEach((node, index) => {
    node.style.opacity = '0';
    node.style.transform = 'translateY(18px)';
    node.style.transition = `opacity .45s ease ${Math.min(index * 0.03, 0.2)}s, transform .45s ease ${Math.min(index * 0.03, 0.2)}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });

  nodes.forEach((node) => observer.observe(node));
}

/* ============================================================
   Navigation: scroll state + mobile menu toggle
   ============================================================ */
function initNavigation() {
  const nav        = document.getElementById('main-nav');
  const hamburger  = document.getElementById('hamburger');
  const drawer     = document.getElementById('mobile-drawer');
  const overlay    = document.getElementById('overlay');
  const drawerClose = document.getElementById('drawer-close');

  if (!nav) return;

  let menuOpen = false;

  /* -- Scroll state (isScrolled) ---------------------------- */
  function onScroll() {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -- Open / close drawer ---------------------------------- */
  function openMenu() {
    menuOpen = true;
    hamburger.classList.add('open');
    drawer.classList.add('open');
    overlay.classList.add('visible');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('menu-open');
  }

  function closeMenu() {
    menuOpen = false;
    hamburger.classList.remove('open');
    drawer.classList.remove('open');
    overlay.classList.remove('visible');
    document.body.style.overflow = '';
    document.body.classList.remove('menu-open');
  }

  hamburger.addEventListener('click', () => {
    menuOpen ? closeMenu() : openMenu();
  });

  if (drawerClose) drawerClose.addEventListener('click', closeMenu);
  if (overlay)     overlay.addEventListener('click', closeMenu);

  /* -- Smooth scroll nav links ------------------------------ */
  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', (e) => {
      const target = link.getAttribute('data-target');
      if (!target) return;

      e.preventDefault();
      closeMenu();

      if (target === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ============================================================
   Smooth Scroll for all CTA buttons → #booking-form
   ============================================================ */
function initSmoothScrollCTA() {
  document.querySelectorAll('.scroll-to-form').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();

      // Close mobile drawer if open
      const drawer = document.getElementById('mobile-drawer');
      const hamburger = document.getElementById('hamburger');
      const overlay = document.getElementById('overlay');
      if (drawer && drawer.classList.contains('open')) {
        hamburger.classList.remove('open');
        drawer.classList.remove('open');
        overlay.classList.remove('visible');
        document.body.style.overflow = '';
      }

      // If this CTA button has a data-package, pre-select it on the form
      const pkg = btn.getAttribute('data-package');
      if (pkg) {
        setTimeout(() => selectInlinePackage(pkg), 300);
      }

      const formSection = document.getElementById('booking-form');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

/* ============================================================
   Animated Number Counters (including Top 3 countdown)
   ============================================================ */
function initCounters() {
  const counters = document.querySelectorAll('[data-counter]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el     = entry.target;
        const target = parseInt(el.getAttribute('data-counter'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        const prefix = el.getAttribute('data-prefix') || '';
        const countDown = el.hasAttribute('data-countdown');

        // Simple RAF counter
        let start = null;
        const duration = countDown ? 2000 : 1500;
        const startVal = countDown ? parseInt(el.getAttribute('data-countdown-start') || '25', 10) : 0;
        function step(timestamp) {
          if (!start) start = timestamp;
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = countDown
            ? Math.round(startVal - eased * (startVal - target))
            : Math.round(eased * target);
          el.textContent = prefix + current + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);

        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* ============================================================
   Footer Year
   ============================================================ */
function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ============================================================
   INLINE FORM LOGIC (homepage)
   ============================================================ */
let selectedPackage = 'growth';

function selectInlinePackage(pkgId) {
  selectedPackage = pkgId;
  document.querySelectorAll('.inline-form-card .pkg-option').forEach((opt) => {
    const isSelected = opt.getAttribute('data-pkg') === pkgId;
    opt.classList.toggle('selected', isSelected);
    const radio = opt.querySelector('input[type="radio"]');
    if (radio) radio.checked = isSelected;
  });
}

function initInlineForm() {
  const form = document.getElementById('booking-form-inline');
  if (!form) return;

  // Default package
  selectInlinePackage(selectedPackage);

  // Click handler for package options
  document.querySelectorAll('.inline-form-card .pkg-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      selectInlinePackage(opt.getAttribute('data-pkg'));
    });
  });

  /* -- Field references ------------------------------------- */
  const nameInput     = document.getElementById('field-name');
  const businessInput = document.getElementById('field-business');
  const phoneInput    = document.getElementById('field-phone');

  const errorName     = document.getElementById('error-name');
  const errorBusiness = document.getElementById('error-business');
  const errorPhone    = document.getElementById('error-phone');

  const submitBtn     = document.getElementById('submit-btn');
  const btnText       = document.getElementById('btn-text');
  const btnIcon       = document.getElementById('btn-icon');
  const btnArrow      = document.getElementById('btn-arrow');

  /* -- Validate form ---------------------------------------- */
  function validateForm() {
    let valid = true;

    if (!nameInput.value.trim()) {
      nameInput.classList.add('error');
      errorName.classList.add('visible');
      errorName.textContent = 'Name is required';
      valid = false;
    } else {
      nameInput.classList.remove('error');
      errorName.classList.remove('visible');
    }

    if (!businessInput.value.trim()) {
      businessInput.classList.add('error');
      errorBusiness.classList.add('visible');
      errorBusiness.textContent = 'Business name is required';
      valid = false;
    } else {
      businessInput.classList.remove('error');
      errorBusiness.classList.remove('visible');
    }

    const phoneVal = phoneInput.value.trim();
    if (!phoneVal) {
      phoneInput.classList.add('error');
      errorPhone.classList.add('visible');
      errorPhone.textContent = 'Phone number is required';
      valid = false;
    } else if (!/^[\d\s\-+()]{10,}$/.test(phoneVal)) {
      phoneInput.classList.add('error');
      errorPhone.classList.add('visible');
      errorPhone.textContent = 'Please enter a valid phone number';
      valid = false;
    } else {
      phoneInput.classList.remove('error');
      errorPhone.classList.remove('visible');
    }

    return valid;
  }

  /* -- Submit to Google Sheets silently ---------------------- */
  function submitToGoogleSheets(data) {
    const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbz-GBSidmFWNsAnfrfBdtl_QIIR3lkukiFtL2zdC1I5rWVPsN3X1m7tmJzngJLTFmc/exec';
    try {
      fetch(GOOGLE_SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch(() => {});
    } catch (_) {}
  }

  /* -- Set button to loading state -------------------------- */
  function setLoading(loading) {
    submitBtn.disabled = loading;
    if (loading) {
      btnText.textContent = 'Connecting...';
      btnIcon.setAttribute('data-lucide', 'loader-2');
      btnIcon.classList.add('spin');
      if (btnArrow) btnArrow.style.display = 'none';
    } else {
      btnText.textContent = 'Continue on WhatsApp';
      btnIcon.setAttribute('data-lucide', 'message-circle');
      btnIcon.classList.remove('spin');
      if (btnArrow) btnArrow.style.display = '';
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  const packageNames = {
    starter:   'Starter Plan',
    growth:    'Growth Plan',
    dominance: 'Dominance Plan',
  };

  /* -- Form submit ------------------------------------------ */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    const payload = {
      name:         nameInput.value.trim(),
      businessName: businessInput.value.trim(),
      phone:        phoneInput.value.trim(),
      package:      packageNames[selectedPackage] || selectedPackage,
      timestamp:    new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: true
      }),
    };

    submitToGoogleSheets(payload);

    const message =
      `Hi, I'm ${payload.name}. My business is ${payload.businessName}. ` +
      `I'm interested in the ${payload.package}.`;

    const whatsappUrl = `https://wa.me/+918939126080?text=${encodeURIComponent(message)}`;

    await new Promise((resolve) => setTimeout(resolve, 200));

    window.location.href = whatsappUrl;
  });

  /* -- Live clear errors ------------------------------------ */
  nameInput.addEventListener('input', () => {
    nameInput.classList.remove('error');
    errorName.classList.remove('visible');
  });
  businessInput.addEventListener('input', () => {
    businessInput.classList.remove('error');
    errorBusiness.classList.remove('visible');
  });
  phoneInput.addEventListener('input', () => {
    phoneInput.classList.remove('error');
    errorPhone.classList.remove('visible');
  });
}

/* ============================================================
   FORM PAGE LOGIC (form.html — kept for backwards compatibility)
   ============================================================ */
function initForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  const urlParams     = new URLSearchParams(window.location.search);
  const preselected   = urlParams.get('package') || 'growth';
  let selectedPkg = preselected;

  function selectPackage(pkgId) {
    selectedPkg = pkgId;
    document.querySelectorAll('.pkg-option').forEach((opt) => {
      const isSelected = opt.getAttribute('data-pkg') === pkgId;
      opt.classList.toggle('selected', isSelected);
      const radio = opt.querySelector('input[type="radio"]');
      if (radio) radio.checked = isSelected;
    });
  }

  selectPackage(selectedPkg);

  document.querySelectorAll('.pkg-option').forEach((opt) => {
    opt.addEventListener('click', () => {
      selectPackage(opt.getAttribute('data-pkg'));
    });
  });

  const nameInput     = document.getElementById('field-name');
  const businessInput = document.getElementById('field-business');
  const phoneInput    = document.getElementById('field-phone');
  const errorName     = document.getElementById('error-name');
  const errorBusiness = document.getElementById('error-business');
  const errorPhone    = document.getElementById('error-phone');
  const submitBtn     = document.getElementById('submit-btn');
  const btnText       = document.getElementById('btn-text');
  const btnIcon       = document.getElementById('btn-icon');
  const btnArrow      = document.getElementById('btn-arrow');

  function validateForm() {
    let valid = true;
    if (!nameInput.value.trim()) {
      nameInput.classList.add('error');
      errorName.classList.add('visible');
      errorName.textContent = 'Name is required';
      valid = false;
    } else {
      nameInput.classList.remove('error');
      errorName.classList.remove('visible');
    }
    if (!businessInput.value.trim()) {
      businessInput.classList.add('error');
      errorBusiness.classList.add('visible');
      errorBusiness.textContent = 'Business name is required';
      valid = false;
    } else {
      businessInput.classList.remove('error');
      errorBusiness.classList.remove('visible');
    }
    const phoneVal = phoneInput.value.trim();
    if (!phoneVal) {
      phoneInput.classList.add('error');
      errorPhone.classList.add('visible');
      errorPhone.textContent = 'Phone number is required';
      valid = false;
    } else if (!/^[\d\s\-+()]{10,}$/.test(phoneVal)) {
      phoneInput.classList.add('error');
      errorPhone.classList.add('visible');
      errorPhone.textContent = 'Please enter a valid phone number';
      valid = false;
    } else {
      phoneInput.classList.remove('error');
      errorPhone.classList.remove('visible');
    }
    return valid;
  }

  function submitToGoogleSheets(data) {
    const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbz-GBSidmFWNsAnfrfBdtl_QIIR3lkukiFtL2zdC1I5rWVPsN3X1m7tmJzngJLTFmc/exec';
    try {
      fetch(GOOGLE_SHEETS_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      }).catch(() => {});
    } catch (_) {}
  }

  function setLoading(loading) {
    submitBtn.disabled = loading;
    if (loading) {
      btnText.textContent = 'Connecting...';
      btnIcon.setAttribute('data-lucide', 'loader-2');
      btnIcon.classList.add('spin');
      if (btnArrow) btnArrow.style.display = 'none';
    } else {
      btnText.textContent = 'Continue on WhatsApp';
      btnIcon.setAttribute('data-lucide', 'message-circle');
      btnIcon.classList.remove('spin');
      if (btnArrow) btnArrow.style.display = '';
    }
    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  const packageNames = {
    starter:   'Starter Plan',
    growth:    'Growth Plan',
    dominance: 'Dominance Plan',
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

    const payload = {
      name:         nameInput.value.trim(),
      businessName: businessInput.value.trim(),
      phone:        phoneInput.value.trim(),
      package:      packageNames[selectedPkg] || selectedPkg,
      timestamp:    new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit', hour12: true
      }),
    };

    submitToGoogleSheets(payload);

    const message =
      `Hi, I'm ${payload.name}. My business is ${payload.businessName}. ` +
      `I'm interested in the ${payload.package}.`;
    const whatsappUrl = `https://wa.me/+918939126080?text=${encodeURIComponent(message)}`;

    await new Promise((resolve) => setTimeout(resolve, 200));
    window.location.href = whatsappUrl;
  });

  nameInput.addEventListener('input', () => {
    nameInput.classList.remove('error');
    errorName.classList.remove('visible');
  });
  businessInput.addEventListener('input', () => {
    businessInput.classList.remove('error');
    errorBusiness.classList.remove('visible');
  });
  phoneInput.addEventListener('input', () => {
    phoneInput.classList.remove('error');
    errorPhone.classList.remove('visible');
  });
}

/* ============================================================
   Init everything after DOM + deferred scripts are ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  initNavigation();

  if (isHomePage) {
    initCounters();
    initSmoothScrollCTA();
    initInlineForm();

    initReveal();
  }

  if (isFormPage) {
    initForm();
  }

  // Init Lucide icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  } else {
    window.addEventListener('load', () => {
      if (typeof lucide !== 'undefined') lucide.createIcons();
    });
  }
});
