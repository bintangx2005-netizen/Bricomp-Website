/**
 * BRICOMP — script.js
 * All JavaScript & jQuery logic
 * ===============================
 */

$(document).ready(function () {

  /* =============================================
     1. LOADING SCREEN
     ============================================= */
  (function initLoading() {
    const canvas = document.getElementById('loadingParticles');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Simple particles on loading screen
    const dots = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      o: Math.random() * 0.5 + 0.1,
    }));

    let rafLoading;
    function drawLoading() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      dots.forEach(d => {
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 200, 255, ${d.o})`;
        ctx.fill();
        d.x += d.dx; d.y += d.dy;
        if (d.x < 0 || d.x > canvas.width) d.dx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.dy *= -1;
      });
      rafLoading = requestAnimationFrame(drawLoading);
    }
    drawLoading();

    // Progress bar animation
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 8 + 2;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => {
          cancelAnimationFrame(rafLoading);
          $('#loadingScreen').addClass('hidden');
          $('body').removeClass('loading');
          AOS.init({ duration: 700, once: true, offset: 60 });
        }, 400);
      }
      $('#loadingBar').css('width', progress + '%');
    }, 80);

    $('body').addClass('loading');
  })();


  /* =============================================
     2. CUSTOM CURSOR
     ============================================= */
  (function initCursor() {
    const dot     = $('#cursorDot');
    const outline = $('#cursorOutline');
    let mx = 0, my = 0, ox = 0, oy = 0;

    $(document).on('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      dot.css({ left: mx, top: my });
    });

    // Smooth outline follow
    function animateCursor() {
      ox += (mx - ox) * 0.14;
      oy += (my - oy) * 0.14;
      outline.css({ left: ox, top: oy });
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    $('a, button, .filter-btn, .pc-btn, .nav-link, .btn-sm').on('mouseenter', () => {
      outline.addClass('hovering');
    }).on('mouseleave', () => {
      outline.removeClass('hovering');
    });
  })();


  /* =============================================
     3. HERO PARTICLES CANVAS
     ============================================= */
  (function initHeroParticles() {
    const canvas = document.getElementById('heroParticles');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const count = 100;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.2 + 0.2,
      dx: (Math.random() - 0.5) * 0.25,
      dy: (Math.random() - 0.5) * 0.25,
      o: Math.random() * 0.35 + 0.05,
    }));

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 200, 255, ${(1 - dist / 100) * 0.08})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      // Draw dots
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 200, 255, ${p.o})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });

      requestAnimationFrame(draw);
    }
    draw();
  })();


  /* =============================================
     4. TYPED.JS — Hero Text Effect
     ============================================= */
  (function initTyped() {
    if (typeof Typed === 'undefined') return;
    new Typed('#typedText', {
      strings: [
        'Gaming PC Setup',
        'Workstation Beast',
        'Dream Build',
        'Ultimate Rig',
      ],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 2000,
      loop: true,
      showCursor: false,
    });
  })();


  /* =============================================
     5. NAVBAR — Scroll & Active Link
     ============================================= */
  (function initNavbar() {
    // Scrolled state
    $(window).on('scroll', function () {
      if ($(this).scrollTop() > 60) {
        $('#navbar').addClass('scrolled');
      } else {
        $('#navbar').removeClass('scrolled');
      }
    });

    // Smooth scroll + active link
    $('.nav-link').on('click', function (e) {
      const target = $(this).attr('href');
      if (target.startsWith('#')) {
        e.preventDefault();
        const $target = $(target);
        if ($target.length) {
          $('html, body').animate({ scrollTop: $target.offset().top - 70 }, 600, 'swing');
        }
        // Close mobile menu
        $('#navMenu').removeClass('open');
        $('#hamburger').removeClass('active');
      }
    });

    // Update active link on scroll
    $(window).on('scroll', function () {
      const scrollPos = $(this).scrollTop() + 100;
      $('section').each(function () {
        const top    = $(this).offset().top;
        const bottom = top + $(this).outerHeight();
        const id     = $(this).attr('id');
        if (scrollPos >= top && scrollPos < bottom) {
          $('.nav-link').removeClass('active');
          $(`.nav-link[href="#${id}"]`).addClass('active');
        }
      });
    });

    // Hamburger toggle
    $('#hamburger').on('click', function () {
      $(this).toggleClass('active');
      $('#navMenu').toggleClass('open');
    });

    // Close menu on outside click
    $(document).on('click', function (e) {
      if (!$(e.target).closest('.nav-container').length) {
        $('#navMenu').removeClass('open');
        $('#hamburger').removeClass('active');
      }
    });
  })();


  /* =============================================
     6. SCROLL PROGRESS BAR
     ============================================= */
  $(window).on('scroll', function () {
    const scrollTop  = $(this).scrollTop();
    const docHeight  = $(document).height() - $(window).height();
    const pct        = (scrollTop / docHeight) * 100;
    $('#scrollProgress').css('width', pct + '%');
  });


  /* =============================================
     7. THEME TOGGLE (Dark / Light)
     ============================================= */
  (function initTheme() {
    const savedTheme = localStorage.getItem('bricomp-theme') || 'dark';
    $('html').attr('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    $('#themeToggle').on('click', function () {
      const current = $('html').attr('data-theme');
      const next    = current === 'dark' ? 'light' : 'dark';
      $('html').attr('data-theme', next);
      localStorage.setItem('bricomp-theme', next);
      updateThemeIcon(next);
    });

    function updateThemeIcon(theme) {
      $('#themeIcon')
        .removeClass('fa-sun fa-moon')
        .addClass(theme === 'dark' ? 'fa-sun' : 'fa-moon');
    }
  })();


  /* =============================================
     8. COUNTER ANIMATION
     ============================================= */
  (function initCounters() {
    let counted = false;

    $(window).on('scroll', function () {
      if (counted) return;
      const aboutTop = $('.about').offset().top;
      const windowBottom = $(window).scrollTop() + $(window).height();
      if (windowBottom > aboutTop + 100) {
        counted = true;
        $('.stat-num[data-count]').each(function () {
          const $el  = $(this);
          const target = parseInt($el.data('count'));
          const duration = 1800;
          const step = Math.ceil(target / (duration / 16));
          let current = 0;

          const timer = setInterval(() => {
            current = Math.min(current + step, target);
            $el.text(current.toLocaleString('id-ID'));
            if (current >= target) clearInterval(timer);
          }, 16);
        });
      }
    });
  })();


  /* =============================================
     9. PRODUCT FILTER & SEARCH (jQuery)
     ============================================= */
  (function initProducts() {
    let currentFilter = 'all';
    let searchQuery   = '';

    function applyFilter() {
      let visible = 0;
      $('.product-card').each(function () {
        const cat  = $(this).data('category').toLowerCase();
        const name = $(this).find('.pc-name').text().toLowerCase();
        const matchCat    = currentFilter === 'all' || cat === currentFilter;
        const matchSearch = name.includes(searchQuery);

        if (matchCat && matchSearch) {
          $(this).removeClass('hide').fadeIn(300);
          visible++;
        } else {
          $(this).addClass('hide').fadeOut(200);
        }
      });

      if (visible === 0) {
        $('#noResults').fadeIn(200);
      } else {
        $('#noResults').fadeOut(200);
      }
    }

    // Filter buttons
    $('.filter-btn').on('click', function () {
      $('.filter-btn').removeClass('active');
      $(this).addClass('active');
      currentFilter = $(this).data('filter');
      applyFilter();
    });

    // Real-time search
    let searchTimer;
    $('#productSearch').on('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        searchQuery = $(this).val().toLowerCase().trim();
        applyFilter();
      }, 250);
    });
  })();


  /* =============================================
     10. FEATURED PRODUCTS SWIPER
     ============================================= */
  (function initFeaturedSwiper() {
    if (typeof Swiper === 'undefined') return;
    new Swiper('.featuredSwiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: {
        delay: 3500,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      pagination: {
        el: '.featuredSwiper .swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.featuredSwiper .swiper-button-next',
        prevEl: '.featuredSwiper .swiper-button-prev',
      },
      breakpoints: {
        600:  { slidesPerView: 2 },
        900:  { slidesPerView: 3 },
        1100: { slidesPerView: 3 },
      },
      speed: 700,
    });
  })();


  /* =============================================
     11. TESTIMONIAL SWIPER
     ============================================= */
  (function initTestiSwiper() {
    if (typeof Swiper === 'undefined') return;
    new Swiper('.testimonialSwiper', {
      slidesPerView: 1,
      spaceBetween: 24,
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      pagination: {
        el: '.testimonialSwiper .swiper-pagination',
        clickable: true,
      },
      breakpoints: {
        700:  { slidesPerView: 2 },
        1050: { slidesPerView: 3 },
      },
      speed: 700,
    });
  })();


  /* =============================================
     12. BACK TO TOP BUTTON
     ============================================= */
  (function initBackToTop() {
    $(window).on('scroll', function () {
      if ($(this).scrollTop() > 400) {
        $('#backToTop').addClass('visible');
      } else {
        $('#backToTop').removeClass('visible');
      }
    });

    $('#backToTop').on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 600, 'swing');
    });
  })();


  /* =============================================
     13. CONTACT FORM
     ============================================= */
  (function initContactForm() {
    $('#sendMessage').on('click', function () {
      const name    = $('#contactName').val().trim();
      const email   = $('#contactEmail').val().trim();
      const subject = $('#contactSubject').val().trim();
      const message = $('#contactMessage').val().trim();

      // Simple validation
      if (!name || !email || !message) {
        // Shake effect on empty fields
        ['#contactName', '#contactEmail', '#contactMessage'].forEach(id => {
          if (!$(id).val().trim()) {
            $(id).css('border-color', '#ef4444');
            setTimeout(() => $(id).css('border-color', ''), 1500);
          }
        });
        return;
      }

      // Simulate send
      const $btn = $(this);
      $btn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin"></i> Sending...');

      setTimeout(() => {
        $btn.html('<span>Send Message</span><i class="fas fa-paper-plane"></i>').prop('disabled', false);
        $('#formSuccess').fadeIn(300).css('display', 'flex');
        $('#contactName, #contactEmail, #contactSubject, #contactMessage').val('');
        setTimeout(() => $('#formSuccess').fadeOut(300), 5000);
      }, 1800);
    });

    // Floating label fix for autofill
    $('.form-input').on('change input', function () {
      if ($(this).val()) {
        $(this).siblings('.form-label').css('top', '-10px');
      }
    });
  })();


  /* =============================================
     14. HERO PARALLAX
     ============================================= */
  (function initParallax() {
    $(window).on('scroll', function () {
      const scrollY = $(this).scrollTop();
      $('.hero-content').css('transform', `translateY(${scrollY * 0.15}px)`);
      $('.hero-visual').css('transform', `translateY(${scrollY * 0.1}px)`);
    });
  })();


  /* =============================================
     15. PRODUCT CARD GLOW ON HOVER
     ============================================= */
  (function initCardGlow() {
    $('.product-card').on('mousemove', function (e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      $(this).find('.pc-glow').css({
        background: `radial-gradient(circle at ${x}px 0, rgba(0,200,255,0.4), transparent 70%)`,
      });
    });

    $('.product-card').on('mouseleave', function () {
      $(this).find('.pc-glow').css('background', '');
    });
  })();


  /* =============================================
     16. ADD TO CART FEEDBACK (Toast)
     ============================================= */
  (function initCartFeedback() {
    // Create toast container once
    if (!$('#toastWrap').length) {
      $('body').append('<div id="toastWrap" style="position:fixed;bottom:30px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;flex-direction:column;gap:10px;align-items:center;pointer-events:none;"></div>');
    }

    $(document).on('click', '.pc-btn', function () {
      const name = $(this).closest('.pc-body').find('.pc-name').text();
      showToast(`<i class="fas fa-check-circle"></i> "${name}" ditambahkan ke keranjang`);
    });

    function showToast(html) {
      const toast = $(`<div style="
        background: rgba(10,20,40,0.95);
        border: 1px solid rgba(0,200,255,0.3);
        color: #e8f4ff;
        padding: 12px 22px;
        border-radius: 999px;
        font-size: 0.85rem;
        font-family: 'Poppins', sans-serif;
        backdrop-filter: blur(12px);
        box-shadow: 0 4px 24px rgba(0,0,0,0.4);
        opacity: 0;
        transition: opacity 0.3s;
        display: flex; align-items: center; gap: 8px;
        pointer-events: none;
        color: #00c8ff;
      ">${html}</div>`);

      $('#toastWrap').append(toast);
      requestAnimationFrame(() => toast.css('opacity', '1'));
      setTimeout(() => {
        toast.css('opacity', '0');
        setTimeout(() => toast.remove(), 300);
      }, 3000);
    }
  })();


  /* =============================================
     17. SCROLL REVEAL for stat cards (fallback)
     ============================================= */
  // AOS is initialized after loading screen (section 1).
  // Additional vanilla reveal can be added here if needed.


  /* =============================================
     18. WINDOW RESIZE — Debounced
     ============================================= */
  let resizeTimer;
  $(window).on('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      // Close mobile menu on resize
      if ($(window).width() > 768) {
        $('#navMenu').removeClass('open');
        $('#hamburger').removeClass('active');
      }
    }, 200);
  });

}); // End document.ready
