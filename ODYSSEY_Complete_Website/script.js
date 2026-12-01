(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Responsive mobile navigation
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-expanded', String(!open));
      menuToggle.setAttribute('aria-label', open ? 'Open navigation' : 'Close navigation');
      nav.classList.toggle('open', !open);
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    }));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation');
        menuToggle.focus();
      }
    });
  }

  // Progressive section reveals; content remains visible if observers are unavailable.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Route line follows progress through the expedition map.
  const map = document.querySelector('.map-wrap');
  const progress = document.querySelector('.route-progress');
  if (map && progress && 'IntersectionObserver' in window && !reduceMotion) {
    const updateRoute = () => {
      const rect = map.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      const total = rect.height + viewHeight * 0.4;
      const passed = Math.min(total, Math.max(0, viewHeight * 0.8 - rect.top));
      progress.style.height = `${Math.max(0, Math.min(100, (passed / total) * 100))}%`;
    };
    window.addEventListener('scroll', updateRoute, { passive: true });
    window.addEventListener('resize', updateRoute);
    updateRoute();
  }

  // Lightweight ambient particles. Paused when the tab is hidden and omitted for reduced motion.
  const canvas = document.getElementById('particles');
  if (canvas && !reduceMotion) {
    const ctx = canvas.getContext('2d', { alpha: true });
    if (ctx) {
      let width = 0, height = 0, particles = [], raf = 0;
      const isMobile = () => window.matchMedia('(max-width: 680px)').matches;
      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        width = window.innerWidth; height = window.innerHeight;
        canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(isMobile() ? 24 : 48, Math.floor(width / (isMobile() ? 16 : 28)));
        particles = Array.from({ length: count }, () => ({
          x: Math.random() * width, y: Math.random() * height,
          r: Math.random() * 1.3 + .3, speed: Math.random() * .18 + .035,
          alpha: Math.random() * .35 + .08, drift: (Math.random() - .5) * .12
        }));
      };
      const draw = () => {
        if (document.hidden) { raf = 0; return; }
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
          p.y -= p.speed; p.x += p.drift;
          if (p.y < -4) { p.y = height + 4; p.x = Math.random() * width; }
          if (p.x < -4) p.x = width + 4;
          if (p.x > width + 4) p.x = -4;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(107, 224, 240, ${p.alpha})`; ctx.fill();
        }
        raf = requestAnimationFrame(draw);
      };
      const start = () => { if (!document.hidden && !raf) raf = requestAnimationFrame(draw); };
      const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
      resize(); start();
      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    }
  }

  // Registration URL configuration: set window.ODYSSEY_REGISTRATION_URL in script.js
  // when the official Google Form or registration endpoint is ready.
  const registrationUrl = window.ODYSSEY_REGISTRATION_URL || '';
  const registerLinks = [document.getElementById('register-link'), ...document.querySelectorAll('.mobile-register')].filter(Boolean);
  if (registrationUrl) {
    registerLinks.forEach(link => {
      link.href = registrationUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    });
  } else {
    const mainLink = document.getElementById('register-link');
    if (mainLink) {
      mainLink.addEventListener('click', event => {
        event.preventDefault();
        const note = document.querySelector('.register-note');
        if (note) {
          note.textContent = 'Registration is opening soon. The organizers will publish the official registration link here.';
          note.setAttribute('role', 'status');
          note.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
        }
      });
    }
  }
})();
