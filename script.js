/**
 * Madhumathi V — Portfolio Interactive Script
 * Pure Vanilla JavaScript (zero framework dependencies).
 *
 * Features:
 * 1. Light/Dark theme switching with localStorage persistence
 * 2. Accessible mobile navigation drawer
 * 3. Active navigation link tracking via IntersectionObserver
 * 4. Subtle scroll-reveal animations respecting prefers-reduced-motion
 * 5. Image fallback handling for zero broken image states
 * 6. Accessible project details modal with focus restoration & Escape close
 * 7. Copy email button with screen-reader announcement
 * 8. Contact form client-side validation & mailto handoff
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'portfolio-theme';
  const CONTACT_EMAIL = 'vmadhumathi05@gmail.com';

  const PROJECT_DETAILS = {
    'robot-tutor': {
      category: 'AI Learning Concept',
      title: 'Personalized Learning / Robot Tutor',
      image: '/src/assets/images/project_robot_tutor_1797703133500.jpg',
      imageAlt: 'Friendly white and lavender AI robot tutor companion illustration',
      summary:
        'An AI-based learning companion designed to adapt explanations, study pacing, and practice questions to each learner’s progress—making self-paced study more interactive and encouraging.',
      highlights: [
        'Adapts question difficulty based on learner accuracy and response pacing.',
        'Breaks down unfamiliar concepts into progressive, bite-sized hints.',
        'Tracks topic mastery over time with clear visual progress indicators.',
        'Focused on accessible, distraction-free study sessions for students.'
      ],
      tags: ['Python', 'AI Concepts', 'Adaptive UI'],
      githubUrl: 'https://github.com/madhumathi-v'
    },
    'finance-tracker': {
      category: 'Money Management Application',
      title: 'Personal Finance Tracker',
      image: '/src/assets/images/project_finance_tracker_1797703134530.jpg',
      imageAlt: 'Personal finance tracker application showing spending charts and monthly cashflow',
      summary:
        'A clean money management application for logging income and daily expenses, organizing spending categories, and reviewing monthly budget summaries at a glance.',
      highlights: [
        'Logs daily income and expense transactions with custom categories.',
        'Visualizes monthly cashflow and category-level spending breakdowns.',
        'Models structured relational records cleanly using SQL schemas.',
        'Built with responsive HTML, CSS, and Vanilla JavaScript layouts.'
      ],
      tags: ['HTML', 'CSS', 'JavaScript', 'SQL'],
      githubUrl: 'https://github.com/madhumathi-v'
    }
  };

  /* ------------------------------------------------------------------------
     1. Theme Management (Light / Dark)
     ------------------------------------------------------------------------ */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const metaThemeColor = document.getElementById('meta-theme-color');

  function applyTheme(theme) {
    const isDark = theme === 'dark';

    if (isDark) {
      root.setAttribute('data-theme', 'dark');
      root.classList.add('dark');
    } else {
      root.removeAttribute('data-theme');
      root.classList.remove('dark');
    }

    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', isDark ? '#15152B' : '#F8F7FC');
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }
  }

  function getCurrentTheme() {
    return root.classList.contains('dark') ? 'dark' : 'light';
  }

  applyTheme(getCurrentTheme());

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const nextTheme = getCurrentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(STORAGE_KEY, nextTheme);
      } catch (err) {
        /* Ignore storage restrictions in sandboxed environments */
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileNavLinks = document.querySelectorAll('[data-mobile-nav-link]');

  function setMobileMenuOpen(isOpen) {
    if (!mobileMenu || !mobileMenuToggle) return;
    if (isOpen) {
      mobileMenu.removeAttribute('hidden');
      mobileMenuToggle.setAttribute('aria-expanded', 'true');
      mobileMenuToggle.setAttribute('aria-label', 'Close navigation menu');
    } else {
      mobileMenu.setAttribute('hidden', '');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileMenuToggle.setAttribute('aria-label', 'Open navigation menu');
    }
  }

  if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', function () {
      const isHidden = mobileMenu.hasAttribute('hidden');
      setMobileMenuOpen(isHidden);
    });

    mobileNavLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMobileMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !mobileMenu.hasAttribute('hidden')) {
        setMobileMenuOpen(false);
        mobileMenuToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      const header = document.getElementById('site-header');
      if (
        header &&
        !mobileMenu.hasAttribute('hidden') &&
        !header.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Active Section Tracking in Navigation
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('[data-nav-link], [data-mobile-nav-link]');
  const sections = document.querySelectorAll('main section[id]');

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      const isMatch = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if ('IntersectionObserver' in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0
      }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  /* ------------------------------------------------------------------------
     4. Subtle Scroll-Reveal Animations
     ------------------------------------------------------------------------ */
  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealElements = document.querySelectorAll('.reveal');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealElements.length > 0) {
    root.classList.add('js-reveal-ready');

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.05
      }
    );

    revealElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Resilient Image Fallback Handling
     ------------------------------------------------------------------------ */
  const fallbackImages = document.querySelectorAll('img[data-fallback-title]');
  fallbackImages.forEach(function (img) {
    img.addEventListener('error', function () {
      const parent = img.parentElement;
      if (!parent || parent.querySelector('.img-fallback')) return;
      const fallback = document.createElement('div');
      fallback.className = 'img-fallback';
      fallback.textContent = img.getAttribute('data-fallback-title') || img.alt;
      img.hidden = true;
      parent.appendChild(fallback);
    });
  });

  /* ------------------------------------------------------------------------
     6. Accessible Project Details Modal
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById('project-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalDismissBtn = document.getElementById('modal-dismiss-btn');
  const modalImage = document.getElementById('modal-image');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSummary = document.getElementById('modal-summary');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalGithubLink = document.getElementById('modal-github-link');
  const detailButtons = document.querySelectorAll('[data-project-detail]');

  let lastFocusedTrigger = null;

  function openProjectModal(projectId, trigger) {
    const project = PROJECT_DETAILS[projectId];
    if (!project || !modalBackdrop) return;

    lastFocusedTrigger = trigger || document.activeElement;

    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;
    modalGithubLink.href = project.githubUrl;

    modalHighlights.innerHTML = '';
    project.highlights.forEach(function (item) {
      const li = document.createElement('li');
      li.textContent = item;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = '';
    project.tags.forEach(function (tag) {
      const li = document.createElement('li');
      li.className = 'chip chip--neutral';
      li.textContent = tag;
      modalTags.appendChild(li);
    });

    modalBackdrop.removeAttribute('hidden');
    document.body.classList.add('modal-open');
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hasAttribute('hidden')) return;
    modalBackdrop.setAttribute('hidden', '');
    document.body.classList.remove('modal-open');
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
      lastFocusedTrigger.focus();
    }
  }

  detailButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      openProjectModal(btn.getAttribute('data-project-detail'), btn);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener('click', closeProjectModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (event) {
      if (event.target === modalBackdrop) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (modalBackdrop && !modalBackdrop.hasAttribute('hidden') && event.key === 'Escape') {
      closeProjectModal();
    }
  });

  /* ------------------------------------------------------------------------
     7. Copy Email Action
     ------------------------------------------------------------------------ */
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');
  const copyEmailStatus = document.getElementById('copy-email-status');
  let copyTimer = null;

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-email') || CONTACT_EMAIL;

      function announceCopied() {
        copyEmailLabel.textContent = 'Email copied';
        if (copyEmailStatus) {
          copyEmailStatus.textContent = email + ' copied to clipboard';
        }
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(function () {
          copyEmailLabel.textContent = 'Copy email address';
          if (copyEmailStatus) copyEmailStatus.textContent = '';
        }, 2500);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(announceCopied)
          .catch(function () {
            copyEmailLabel.textContent = email;
          });
      } else {
        copyEmailLabel.textContent = email;
      }
    });
  }

  /* ------------------------------------------------------------------------
     8. Accessible Contact Form Validation & Mailto Preparation
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  const formMailtoWrap = document.getElementById('form-mailto-wrap');
  const formMailtoLink = document.getElementById('form-mailto-link');

  function setFieldError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;

    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
      errorEl.removeAttribute('hidden');
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
      errorEl.setAttribute('hidden', '');
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (contactForm && formStatus) {
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const subjectInput = document.getElementById('contact-subject');
    const messageInput = document.getElementById('contact-message');

    [
      [nameInput, 'error-name'],
      [emailInput, 'error-email'],
      [subjectInput, 'error-subject'],
      [messageInput, 'error-message']
    ].forEach(function (pair) {
      if (!pair[0]) return;
      pair[0].addEventListener('input', function () {
        setFieldError(pair[0], pair[1], '');
      });
    });

    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      let firstInvalid = null;

      if (!name) {
        setFieldError(nameInput, 'error-name', 'Please enter your name.');
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, 'error-name', '');
      }

      if (!email) {
        setFieldError(emailInput, 'error-email', 'Please enter your email address.');
        firstInvalid = firstInvalid || emailInput;
      } else if (!isValidEmail(email)) {
        setFieldError(emailInput, 'error-email', 'Please enter a valid email address.');
        firstInvalid = firstInvalid || emailInput;
      } else {
        setFieldError(emailInput, 'error-email', '');
      }

      if (!subject) {
        setFieldError(subjectInput, 'error-subject', 'Please enter a subject.');
        firstInvalid = firstInvalid || subjectInput;
      } else {
        setFieldError(subjectInput, 'error-subject', '');
      }

      if (!message) {
        setFieldError(messageInput, 'error-message', 'Please enter a message.');
        firstInvalid = firstInvalid || messageInput;
      } else {
        setFieldError(messageInput, 'error-message', '');
      }

      if (firstInvalid) {
        formStatus.setAttribute('hidden', '');
        if (formMailtoWrap) formMailtoWrap.setAttribute('hidden', '');
        firstInvalid.focus();
        return;
      }

      const bodyText =
        message + '\n\n---\nFrom: ' + name + ' (' + email + ')';
      const mailtoHref =
        'mailto:' +
        CONTACT_EMAIL +
        '?subject=' +
        encodeURIComponent(subject) +
        '&body=' +
        encodeURIComponent(bodyText);

      if (formMailtoLink && formMailtoWrap) {
        formMailtoLink.href = mailtoHref;
        formMailtoWrap.removeAttribute('hidden');
      }

      formStatus.removeAttribute('hidden');
      contactForm.reset();
    });
  }
})();
