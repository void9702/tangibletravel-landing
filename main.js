/* =================================================================
   TangibleTravel Landing Page — main.js
   Scroll animations, form handling, header behavior
   ================================================================= */

(function () {
  'use strict';

  // -----------------------------------------------------------------
  // Utilities
  // -----------------------------------------------------------------

  const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // -----------------------------------------------------------------
  // 1. Header scroll behavior
  // -----------------------------------------------------------------

  const header = document.querySelector('.tt-header');

  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 100) {
      header.classList.add('tt-header--scrolled');
    } else {
      header.classList.remove('tt-header--scrolled');
    }
  }

  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // -----------------------------------------------------------------
  // 2. Smooth scroll for CTA links
  // -----------------------------------------------------------------

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const headerHeight = header ? header.offsetHeight : 0;
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });

      // Set focus for accessibility
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
    });
  });

  // -----------------------------------------------------------------
  // 3. Scroll indicator fade
  // -----------------------------------------------------------------

  const scrollIndicator = document.getElementById('scroll-indicator');

  function updateScrollIndicator() {
    if (!scrollIndicator) return;
    const scrollPercent = window.scrollY / (window.innerHeight * 0.5);
    const opacity = Math.max(0, 0.4 - scrollPercent * 0.4);
    scrollIndicator.style.opacity = opacity;
  }

  window.addEventListener('scroll', updateScrollIndicator, { passive: true });

  // -----------------------------------------------------------------
  // 4. Scroll-triggered reveal animations
  // -----------------------------------------------------------------

  function initScrollReveal() {
    if (prefersReducedMotion()) {
      // Show everything immediately
      document.querySelectorAll('.tt-reveal').forEach(function (el) {
        el.classList.add('tt-reveal--visible');
      });
      return;
    }

    const observerOptions = {
      threshold: 0.2,
      rootMargin: '0px 0px -10% 0px'
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const section = entry.target;
        section.classList.add('tt-reveal--visible');

        // Stagger children
        const children = section.querySelectorAll('.tt-reveal-child');
        children.forEach(function (child, index) {
          var delay = Math.min(index * 80, 400); // Cap at 400ms
          child.style.transitionDelay = delay + 'ms';
        });

        // Add visible class to all children after a tick
        requestAnimationFrame(function () {
          children.forEach(function (child) {
            child.classList.add('tt-reveal-child--visible');
          });
        });

        observer.unobserve(section);
      });
    }, observerOptions);

    document.querySelectorAll('.tt-reveal').forEach(function (el) {
      observer.observe(el);
    });
  }

  // We need the reveal-child visible state in CSS
  // Since we already control this via the parent, the children
  // inherit visibility from .tt-reveal--visible .tt-reveal-child

  initScrollReveal();

  // -----------------------------------------------------------------
  // 5. Hero parallax (desktop only, respects reduced motion)
  // -----------------------------------------------------------------

  const heroBg = document.querySelector('.tt-hero__bg-image');

  function updateParallax() {
    if (!heroBg || prefersReducedMotion()) return;
    if (window.innerWidth < 1024) return;

    var scrollY = window.scrollY;
    var heroHeight = document.querySelector('.tt-hero').offsetHeight;

    if (scrollY <= heroHeight) {
      var offset = scrollY * 0.2;
      heroBg.style.transform = 'translateY(' + offset + 'px)';
    }
  }

  window.addEventListener('scroll', updateParallax, { passive: true });

  // -----------------------------------------------------------------
  // 6. Form handling
  // -----------------------------------------------------------------

  var form = document.getElementById('contact-form');
  var submitBtn = document.getElementById('submit-btn');
  var formAlert = document.getElementById('form-alert');
  var alertRetry = document.getElementById('alert-retry');
  var formSuccess = document.getElementById('form-success');
  var successHeading = document.getElementById('success-heading');

  var nameInput = document.getElementById('name');
  var emailInput = document.getElementById('email');
  var goalsInput = document.getElementById('goals');

  var nameError = document.getElementById('name-error');
  var emailError = document.getElementById('email-error');
  var goalsError = document.getElementById('goals-error');

  // ── Formspree endpoint ──
  // Replace this URL with your own Formspree form ID
  var FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID';

  // Validation helpers
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(fieldEl, errorEl, message) {
    if (message) errorEl.textContent = message;
    fieldEl.classList.add('tt-field--error');
    errorEl.classList.add('tt-field__error--visible');
    errorEl.setAttribute('aria-live', 'assertive');
  }

  function clearError(fieldEl, errorEl) {
    fieldEl.classList.remove('tt-field--error');
    errorEl.classList.remove('tt-field__error--visible');
  }

  // Validate on blur
  if (nameInput) {
    nameInput.addEventListener('blur', function () {
      if (this.value.trim().length < 2) {
        showError(document.getElementById('field-name'), nameError);
      } else {
        clearError(document.getElementById('field-name'), nameError);
      }
    });
  }

  if (emailInput) {
    emailInput.addEventListener('blur', function () {
      var val = this.value.trim();
      if (!val) {
        showError(document.getElementById('field-email'), emailError, "We need an email to get back to you");
      } else if (!isValidEmail(val)) {
        showError(document.getElementById('field-email'), emailError, "That doesn't look like an email address");
      } else {
        clearError(document.getElementById('field-email'), emailError);
      }
    });
  }

  if (goalsInput) {
    goalsInput.addEventListener('blur', function () {
      var val = this.value.trim();
      if (val.length > 0 && val.length < 10) {
        showError(document.getElementById('field-goals'), goalsError);
      } else {
        clearError(document.getElementById('field-goals'), goalsError);
      }
    });
  }

  // Form submit
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      // Hide previous alert
      formAlert.classList.remove('tt-alert--visible');

      // Validate all
      var hasErrors = false;

      if (nameInput.value.trim().length < 2) {
        showError(document.getElementById('field-name'), nameError);
        hasErrors = true;
      }

      var emailVal = emailInput.value.trim();
      if (!emailVal) {
        showError(document.getElementById('field-email'), emailError, "We need an email to get back to you");
        hasErrors = true;
      } else if (!isValidEmail(emailVal)) {
        showError(document.getElementById('field-email'), emailError, "That doesn't look like an email address");
        hasErrors = true;
      }

      // Soft warning for goals
      var goalsVal = goalsInput.value.trim();
      if (goalsVal.length > 0 && goalsVal.length < 10) {
        showError(document.getElementById('field-goals'), goalsError);
        // Soft — don't block submission
      }

      if (hasErrors) {
        // Scroll to and focus first error
        var firstError = form.querySelector('.tt-field--error');
        if (firstError) {
          var input = firstError.querySelector('input, textarea');
          if (input) {
            input.scrollIntoView({ behavior: 'smooth', block: 'center' });
            input.focus();
          }
        }
        return;
      }

      // ── Submit ──
      setLoadingState(true);

      var formData = new FormData(form);

      fetch(FORMSPREE_URL, {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (response) {
          if (response.ok) {
            showSuccess();
          } else {
            throw new Error('Server error');
          }
        })
        .catch(function () {
          setLoadingState(false);
          formAlert.classList.add('tt-alert--visible');
          formAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    });
  }

  function setLoadingState(loading) {
    if (loading) {
      submitBtn.classList.add('tt-submit--loading');
      submitBtn.setAttribute('aria-busy', 'true');
      submitBtn.setAttribute('aria-label', 'Submitting, please wait');
      form.classList.add('tt-form--loading');
      nameInput.disabled = true;
      emailInput.disabled = true;
      goalsInput.disabled = true;
    } else {
      submitBtn.classList.remove('tt-submit--loading');
      submitBtn.removeAttribute('aria-busy');
      submitBtn.setAttribute('aria-label', 'Submit your interest');
      form.classList.remove('tt-form--loading');
      nameInput.disabled = false;
      emailInput.disabled = false;
      goalsInput.disabled = false;
    }
  }

  function showSuccess() {
    var userName = nameInput.value.trim();

    // Personalize heading
    if (userName) {
      successHeading.textContent = 'Thank you, ' + userName + '.';
    }

    // Store form height to prevent layout shift
    var formHeight = form.offsetHeight;
    formSuccess.style.minHeight = formHeight + 'px';

    // Hide form, show success
    form.style.display = 'none';
    document.querySelector('.tt-privacy').style.display = 'none';
    formAlert.classList.remove('tt-alert--visible');

    formSuccess.classList.add('tt-form-success--visible');
  }

  // Alert retry button
  if (alertRetry) {
    alertRetry.addEventListener('click', function () {
      formAlert.classList.remove('tt-alert--visible');
      submitBtn.click();
    });
  }

  // Back to top
  var backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth'
      });
    });
  }

})();
