/* ============================================
   LA SUFRIDA — script.js
   Estética cartel mexicano. Caos con criterio.
   ============================================ */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const COLORS = ['#F5C518', '#D42B2B', '#2D6A1F', '#FFF8E7', '#E8710A', '#4A0E6B'];

/* === INTRO MARACAS === */
window.addEventListener('DOMContentLoaded', () => {
  const intro = document.getElementById('intro-screen');

  if (!intro) {
    initSite();
    return;
  }

  if (prefersReducedMotion) {
    intro.style.display = 'none';
    initSite();
    return;
  }

  let opened = false;

  function openIntro() {
    if (opened) return;
    opened = true;

    // Crear confeti burst desde centro
    for (let i = 0; i < 40; i++) {
      const c = document.createElement('div');
      c.className = 'confetti-burst';
      const angle = (Math.PI * 2 * i) / 40 + Math.random() * 0.3;
      const distance = 250 + Math.random() * 400;
      const tx = Math.cos(angle) * distance;
      const ty = Math.sin(angle) * distance;
      const tr = (Math.random() - 0.5) * 720;
      c.style.cssText = `
        --tx:${tx}px;
        --ty:${ty}px;
        --tr:${tr}deg;
        background:${COLORS[Math.floor(Math.random() * COLORS.length)]};
        width:${8 + Math.random() * 10}px;
        height:${8 + Math.random() * 10}px;
        animation-delay:${Math.random() * 0.1}s;
      `;
      intro.appendChild(c);
    }

    // Flash
    document.body.classList.add('flash');
    setTimeout(() => document.body.classList.remove('flash'), 200);

    // Abrir maracas
    intro.classList.add('open');

    // Ocultar intro
    setTimeout(() => {
      intro.style.opacity = '0';
      setTimeout(() => {
        intro.style.display = 'none';
        initSite();
      }, 300);
    }, 1100);
  }

  // Click para abrir
  intro.addEventListener('click', openIntro);

  // Auto-abrir después de 2.5s
  setTimeout(openIntro, 2500);
});

/* === INIT === */
function initSite() {
  initCursorChile();
  initMenuMobile();
  initReveal();
  initParallax();
  initCounter();
  initReservaForm();
  initTabs();
}

if (!document.getElementById('intro-screen')) {
  document.addEventListener('DOMContentLoaded', initSite);
}

/* === CURSOR CHILE === */
function initCursorChile() {
  const cursor = document.getElementById('cursor-chile');
  if (!cursor) return;

  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    cursor.style.display = 'none';
    return;
  }

  document.body.classList.add('cursor-active');

  let mouseX = 0, mouseY = 0;
  let curX = 0, curY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function loop() {
    curX += (mouseX - curX) * 0.22;
    curY += (mouseY - curY) * 0.22;
    cursor.style.left = curX + 'px';
    cursor.style.top = curY + 'px';
    requestAnimationFrame(loop);
  }
  loop();

  const hoverables = 'a, button, input, select, .tab, .collage-card';
  document.querySelectorAll(hoverables).forEach(el => {
    el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
  });
}

/* === MENÚ MÓVIL === */
function initMenuMobile() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      nav.classList.remove('open');
    });
  });
}

/* === REVEAL === */
function initReveal() {
  const sections = document.querySelectorAll('.reveal-section');
  if (!sections.length) return;

  if (window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    sections.forEach(el => el.classList.add('will-animate'));
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -50px 0px' });

  sections.forEach(el => observer.observe(el));
}

/* === PARALLAX CAÓTICO === */
function initParallax() {
  if (prefersReducedMotion) return;
  if (window.innerWidth < 1000) return;

  const elements = document.querySelectorAll('[data-speed]');
  if (!elements.length) return;

  const initialTransforms = new Map();
  elements.forEach(el => {
    initialTransforms.set(el, getComputedStyle(el).transform);
  });

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        elements.forEach(el => {
          const speed = parseFloat(el.dataset.speed);
          const baseTransform = el.style.transform.split('translateY')[0] || '';
          const original = window.getComputedStyle(el).getPropertyValue('--orig-transform') || '';
          el.style.translate = `0 ${y * speed * -0.1}px`;
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}

/* === CONTADOR === */
function initCounter() {
  const counters = document.querySelectorAll('.count-up');
  if (!counters.length) return;

  const animate = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 2000;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.floor(eased * target);
      el.textContent = value.toLocaleString('es-ES');
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString('es-ES');
    };

    requestAnimationFrame(tick);
  };

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animate(e.target);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });

  counters.forEach(c => obs.observe(c));
}

/* === FORMULARIO RESERVA === */
function initReservaForm() {
  const form = document.getElementById('reservaForm');
  const backdrop = document.getElementById('modalBackdrop');
  const close = document.getElementById('modalClose');
  const data = document.getElementById('modalData');
  if (!form || !backdrop) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    const fecha = fd.get('fecha');
    const hora = fd.get('hora');
    const personas = fd.get('personas');
    const nombre = fd.get('nombre');

    const fechaFmt = fecha ? new Date(fecha).toLocaleDateString('es-ES', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
    }) : '';

    data.innerHTML = `
      <p><strong>NOMBRE:</strong> ${escapeHtml(nombre)}</p>
      <p><strong>FECHA:</strong> ${escapeHtml(fechaFmt)}</p>
      <p><strong>HORA:</strong> ${escapeHtml(hora)}</p>
      <p><strong>PERSONAS:</strong> ${escapeHtml(personas)}</p>
    `;
    backdrop.classList.add('open');
  });

  close.addEventListener('click', () => backdrop.classList.remove('open'));
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) backdrop.classList.remove('open');
  });

  const fechaInput = document.getElementById('fecha');
  if (fechaInput) {
    fechaInput.min = new Date().toISOString().split('T')[0];
  }
}

function escapeHtml(str) {
  if (str == null) return '';
  return String(str).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

/* === TABS CARTA === */
function initTabs() {
  const tabsContainer = document.getElementById('tabs');
  if (!tabsContainer) return;

  const tabs = tabsContainer.querySelectorAll('.tab');
  const sections = document.querySelectorAll('.carta-section');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.target;
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const section = document.getElementById(target);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        tabs.forEach(t => {
          t.classList.toggle('active', t.dataset.target === id);
        });
      }
    });
  }, { rootMargin: '-200px 0px -50% 0px', threshold: 0 });

  sections.forEach(s => obs.observe(s));
}
