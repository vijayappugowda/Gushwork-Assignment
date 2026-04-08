/* ============================================================
   SCRIPT.JS — Mangalam HDPE Pipes
   Interactive functionality: sticky header, carousel + zoom,
   process tabs, application carousel, FAQ accordion,
   form handling, scroll animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================
     1. STICKY HEADER
     Shows header when user scrolls past the first viewport
     height (~600px). Hides when scrolling back up near top.
     ========================================================== */
  const header = document.getElementById('main-header');
  const SHOW_THRESHOLD = 400;

  function handleScroll() {
    if (window.scrollY > SHOW_THRESHOLD) {
      if (!header.classList.contains('sticky')) {
        header.classList.add('sticky');
        // Add spacer to prevent content jump
        if (!document.getElementById('header-spacer')) {
          const spacer = document.createElement('div');
          spacer.id = 'header-spacer';
          spacer.style.height = header.offsetHeight + 'px';
          header.parentNode.insertBefore(spacer, header.nextSibling);
        }
      }
    } else {
      header.classList.remove('sticky');
      const spacer = document.getElementById('header-spacer');
      if (spacer) spacer.remove();
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* ==========================================================
     2. MOBILE HAMBURGER MENU
     ========================================================== */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      // Animate hamburger to X
      const spans = menuToggle.querySelectorAll('span');
      if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });
  }

  /* ==========================================================
     3. PRODUCT IMAGE CAROUSEL
     Supports: arrow click, thumbnail click, auto-rotate
     ========================================================== */
  const heroImages = [
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1541888087405-eb81f5c6c078?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=800',
  ];
  let currentSlide = 0;
  const mainImg = document.getElementById('main-carousel-image');
  const thumbStrip = document.getElementById('thumbnail-strip');
  const thumbs = thumbStrip ? thumbStrip.querySelectorAll('.thumb') : [];
  const prevBtn = document.getElementById('hero-prev');
  const nextBtn = document.getElementById('hero-next');

  function goToSlide(i) {
    if (i < 0) i = heroImages.length - 1;
    if (i >= heroImages.length) i = 0;
    currentSlide = i;
    if (mainImg) {
      mainImg.style.opacity = '0';
      setTimeout(() => {
        mainImg.src = heroImages[currentSlide];
        mainImg.style.opacity = '1';
      }, 150);
    }
    thumbs.forEach((t, idx) => t.classList.toggle('active', idx === currentSlide));
  }

  if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
  thumbs.forEach(t => {
    t.addEventListener('click', () => goToSlide(parseInt(t.dataset.index, 10)));
  });

  /* ==========================================================
     4. IMAGE ZOOM ON HOVER
     When hovering the main product image, a zoomed preview
     appears to the right with a magnification lens effect.
     ========================================================== */
  const zoomContainer = document.getElementById('zoom-container');
  const zoomLens = document.getElementById('zoom-lens');
  const zoomPreview = document.getElementById('zoom-preview');
  const zoomPreviewImg = document.getElementById('zoom-preview-img');
  const ZOOM = 2.5;

  if (zoomContainer && zoomLens && zoomPreview && zoomPreviewImg && mainImg) {

    zoomContainer.addEventListener('mouseenter', () => {
      // Only show zoom on desktop
      if (window.innerWidth <= 1024) return;
      zoomPreviewImg.src = mainImg.src;
      zoomPreview.style.display = 'block';
      zoomLens.style.display = 'block';
    });

    zoomContainer.addEventListener('mouseleave', () => {
      zoomPreview.style.display = 'none';
      zoomLens.style.display = 'none';
    });

    zoomContainer.addEventListener('mousemove', (e) => {
      if (window.innerWidth <= 1024) return;

      const rect = zoomContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const lW = zoomLens.offsetWidth;
      const lH = zoomLens.offsetHeight;

      // Clamp lens inside container
      let lx = Math.max(0, Math.min(x - lW / 2, rect.width - lW));
      let ly = Math.max(0, Math.min(y - lH / 2, rect.height - lH));
      zoomLens.style.left = lx + 'px';
      zoomLens.style.top = ly + 'px';

      // Position zoom preview to the right of the gallery using fixed positioning
      const previewLeft = rect.right + 16;
      const previewTop = rect.top;
      zoomPreview.style.left = previewLeft + 'px';
      zoomPreview.style.top = previewTop + 'px';

      // Scale factors for preview
      const px = lx / (rect.width - lW);
      const py = ly / (rect.height - lH);
      const pw = zoomPreview.offsetWidth;
      const ph = zoomPreview.offsetHeight;
      const iw = rect.width * ZOOM;
      const ih = rect.height * ZOOM;

      zoomPreviewImg.style.width = iw + 'px';
      zoomPreviewImg.style.height = ih + 'px';
      zoomPreviewImg.style.objectFit = 'cover';
      zoomPreviewImg.style.marginLeft = -(px * (iw - pw)) + 'px';
      zoomPreviewImg.style.marginTop = -(py * (ih - ph)) + 'px';
    });
  }

  /* ==========================================================
     5. MANUFACTURING PROCESS TABS
     ========================================================== */
  const processTabs = document.querySelectorAll('.process-tab');
  const processContent = document.getElementById('process-content');

  const processData = [
    { title: 'High-Grade Raw Material Selection', desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.', points: ['PE100 grade material', 'Optimal molecular weight distribution'] },
    { title: 'Precision Extrusion Process', desc: 'State-of-the-art single-screw extruders melt and homogenize the PE material, pushing it through an annular die to form the pipe profile.', points: ['Consistent melt temperature', 'Uniform wall thickness'] },
    { title: 'Controlled Cooling System', desc: 'Multi-stage cooling with spray and immersion tanks ensures uniform crystallization and dimensional stability.', points: ['Spray cooling chambers', 'Immersion cooling tanks'] },
    { title: 'Vacuum Sizing Technology', desc: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness.', points: ['Precise diameter control', 'Wall thickness uniformity'] },
    { title: 'Rigorous Quality Control', desc: 'Every pipe undergoes comprehensive testing including hydrostatic pressure, dimensional checks, and material analysis.', points: ['Hydrostatic pressure testing', 'Dimensional verification'] },
    { title: 'Permanent Marking System', desc: 'Laser and inkjet marking systems apply permanent identification including size, pressure rating, and production details.', points: ['Laser engraving', 'Batch traceability'] },
    { title: 'Automated Cutting', desc: 'Programmable cutting systems produce clean, square cuts at precise lengths with minimal material waste.', points: ['Programmable length control', 'Clean square cuts'] },
    { title: 'Protective Packaging', desc: 'Finished pipes are carefully packaged to prevent damage during storage and transportation.', points: ['Coil wrapping for small diameters', 'Bundle strapping for straight lengths'] },
  ];

  const processImages = [
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1541888087405-eb81f5c6c078?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1541888087405-eb81f5c6c078?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&q=80&w=600',
    'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600',
  ];

  processTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const idx = parseInt(tab.dataset.tab, 10);
      processTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      if (!processContent) return;
      // Hide all panes
      processContent.querySelectorAll('.process-pane').forEach(p => p.classList.remove('active'));

      // Create pane if not exists
      let pane = processContent.querySelector(`[data-pane="${idx}"]`);
      if (!pane) {
        const d = processData[idx] || processData[0];
        pane = document.createElement('div');
        pane.className = 'process-pane';
        pane.setAttribute('data-pane', idx);
        pane.innerHTML = `
          <div class="process-text">
            <h3>${d.title}</h3>
            <p>${d.desc}</p>
            <ul class="process-points">
              ${d.points.map(p => `<li><span class="check-icon"></span> ${p}</li>`).join('')}
            </ul>
          </div>
          <div class="process-image-wrap">
            <img src="${processImages[idx]}" alt="${d.title}">
            <button class="carousel-arrow carousel-arrow--prev" aria-label="Previous"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M15 18l-6-6 6-6"/></svg></button>
            <button class="carousel-arrow carousel-arrow--next" aria-label="Next"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><path d="M9 18l6-6-6-6"/></svg></button>
          </div>`;
        processContent.appendChild(pane);
      }
      pane.classList.add('active');
    });
  });

  /* ==========================================================
     6. APPLICATIONS CAROUSEL (horizontal scroll)
     ========================================================== */
  const appTrack = document.getElementById('app-carousel-track');
  const appPrev = document.getElementById('app-prev');
  const appNext = document.getElementById('app-next');
  let appIdx = 0;

  function getAppCardWidth() {
    if (!appTrack) return 0;
    const card = appTrack.querySelector('.app-card');
    return card ? card.offsetWidth + 20 : 0;
  }
  function getVisibleAppCards() {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 4;
  }
  function getMaxAppIdx() {
    if (!appTrack) return 0;
    return Math.max(0, appTrack.querySelectorAll('.app-card').length - getVisibleAppCards());
  }
  function moveApp(dir) {
    appIdx = Math.max(0, Math.min(appIdx + dir, getMaxAppIdx()));
    appTrack.style.transform = `translateX(-${appIdx * getAppCardWidth()}px)`;
  }
  if (appPrev) appPrev.addEventListener('click', () => moveApp(-1));
  if (appNext) appNext.addEventListener('click', () => moveApp(1));

  /* ==========================================================
     7. FAQ ACCORDION
     ========================================================== */
  document.querySelectorAll('.accordion-item').forEach(item => {
    const trigger = item.querySelector('.accordion-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      // Close all
      document.querySelectorAll('.accordion-item').forEach(i => {
        i.classList.remove('active');
        const t = i.querySelector('.accordion-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });
      // Toggle this one
      if (!isOpen) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ==========================================================
     8. FORM SUBMISSIONS (prevent reload, show feedback)
     ========================================================== */
  document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button[type="submit"]');
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = '✓ Submitted!';
        btn.style.opacity = '.7';
        btn.disabled = true;
        setTimeout(() => {
          btn.textContent = orig;
          btn.style.opacity = '';
          btn.disabled = false;
          form.reset();
        }, 2500);
      }
    });
  });

  /* ==========================================================
     9. SMOOTH SCROLL for anchor links
     ========================================================== */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id === '#') return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (navLinks) navLinks.classList.remove('open');
      }
    });
  });

  /* ==========================================================
     10. INTERSECTION OBSERVER — fade-in on scroll
     ========================================================== */
  const animTargets = document.querySelectorAll(
    '.feature-card, .portfolio-card, .testimonial-card, .app-card, .process-card, .contact-box, .table-wrap, .didnt-find-bar, .catalogue-cta'
  );

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add('revealed');
          obs.unobserve(en.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

    animTargets.forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(28px)';
      el.style.transition = 'opacity .65s ease, transform .65s ease';
      obs.observe(el);
    });
  }

  // Inject reveal class
  const s = document.createElement('style');
  s.textContent = '.revealed{opacity:1!important;transform:translateY(0)!important}';
  document.head.appendChild(s);

  /* ==========================================================
     11. WINDOW RESIZE — reset carousel offsets
     ========================================================== */
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      appIdx = 0;
      if (appTrack) appTrack.style.transform = 'translateX(0)';
    }, 200);
  });

  /* ==========================================================
     MODAL FUNCTIONALITY - EMAIL & CALLBACK FORMS
     ========================================================== */

  // Open modal by modal ID
  window.openModal = function (modalId) {
    const overlay = document.getElementById('modal-' + modalId + '-overlay');
    if (overlay) {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  };

  // Close modal by modal ID
  window.closeModal = function (modalId) {
    const overlay = document.getElementById('modal-' + modalId + '-overlay');
    if (overlay) {
      overlay.classList.remove('active');
      document.body.style.overflow = 'auto';
    }
  };

  // Handle form submission
  window.handleFormSubmit = function (event, formType) {
    event.preventDefault();

    // Get form data
    let formData = {};

    if (formType === 'email') {
      formData = {
        email: document.getElementById('email-input').value,
        contact: document.getElementById('contact-input').value,
      };
      console.log('Email Form Submitted:', formData);
    } else if (formType === 'callback') {
      formData = {
        name: document.getElementById('name-input').value,
        company: document.getElementById('company-input').value,
        email: document.getElementById('email-callback-input').value,
        country_code: document.getElementById('country-code').value,
        phone: document.getElementById('phone-input').value,
      };
      console.log('Callback Form Submitted:', formData);
    }

    // Here you would typically send the form data to a server
    // alert('Form submitted! Check console for data.');

    // Close the modal after submission
    closeModal(formType);

    // Reset form
    const form = document.getElementById('form-' + formType);
    if (form) form.reset();
  };

  // Close modal when clicking on overlay background
  const emailOverlay = document.getElementById('modal-email-overlay');
  const callbackOverlay = document.getElementById('modal-callback-overlay');

  if (emailOverlay) {
    emailOverlay.addEventListener('click', (e) => {
      if (e.target === emailOverlay) {
        closeModal('email');
      }
    });
  }

  if (callbackOverlay) {
    callbackOverlay.addEventListener('click', (e) => {
      if (e.target === callbackOverlay) {
        closeModal('callback');
      }
    });
  }

  // Close modal with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const emailOverlay = document.getElementById('modal-email-overlay');
      const callbackOverlay = document.getElementById('modal-callback-overlay');
      if (emailOverlay && emailOverlay.classList.contains('active')) {
        closeModal('email');
      }
      if (callbackOverlay && callbackOverlay.classList.contains('active')) {
        closeModal('callback');
      }
    }
  });

});

