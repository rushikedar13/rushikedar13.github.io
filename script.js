/* ==========================================================
   Rushikesh Kedar — Portfolio Interactivity
   ========================================================== */

const PROJECT_DETAILS = {
  'ai-resume-builder': {
    stack: 'MERN Stack',
    title: 'AI Resume Builder',
    subtitle: 'AI-powered full-stack resume platform with REST APIs, data processing, and job matching.',
    bullets: [
      'Developed a full-stack application using React.js, Node.js, Express.js, MongoDB, and REST APIs for resume creation and management.',
      'Implemented authentication, resume management, ATS analysis, job-description matching, and automated resume content generation.',
      'Developed backend workflows for data processing, API integration, validation, and database operations, while debugging application and deployment issues.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Authentication', 'ATS Analysis'],
  },
  dropidex: {
    stack: 'MERN Stack',
    title: 'Dropidex',
    subtitle: 'Intercity Goods Transportation System',
    bullets: [
      'Developed a full-stack web application using React.js, Node.js, Express.js, MongoDB, and REST APIs for intercity goods transportation workflows.',
      'Implemented frontend, backend, and database functionality including API integration, data processing, validation, and error handling.',
      'Debugged frontend, backend, API, and database issues and used Git/GitHub for version control and iterative development.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git/GitHub', 'Debugging'],
  },
  'mark-ease': {
    stack: 'PHP, MySQL',
    title: 'Mark Ease',
    subtitle: 'Student Marks Management System',
    bullets: [
      'Developed a web-based student marks management system using PHP, MySQL, HTML, CSS, and JavaScript.',
      'Implemented CRUD operations, SQL queries, relational database workflows, and data validation.',
      'Performed functional testing, debugging, error handling, and validation of application workflows and fixes.',
    ],
    tags: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'SQL', 'CRUD'],
  },
};

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  themeToggle?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('rk-theme', next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', next === 'dark' ? '#0b0f14' : '#f8fafc');
    }
  });

  // Mobile drawer menu
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    mobileDrawer.hidden = !isOpen;
  };

  menuToggle?.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!isExpanded);
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  // Scroll progress bar
  const scrollProgress = document.getElementById('scrollProgress');
  const updateProgress = () => {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = `${percent}%`;
  };
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  // Scroll reveal animations
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add('is-visible'));
  }

  // Active nav highlight on scroll
  const navLinks = document.querySelectorAll('.nav-links a[data-nav]');
  const sections = Array.from(navLinks)
    .map((link) => document.getElementById(link.dataset.nav))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.dataset.nav === id);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((section) => navObserver.observe(section));
  }

  // Project filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !match);
      });
    });
  });

  // Project details modal
  const modal = document.getElementById('projectModal');
  const modalClose = document.getElementById('modalClose');
  const modalDoneBtn = document.getElementById('modalDoneBtn');
  const modalStack = document.getElementById('modalStack');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalBullets = document.getElementById('modalBullets');
  const modalTags = document.getElementById('modalTags');
  let lastFocusedEl = null;

  const openModal = (projectId) => {
    const data = PROJECT_DETAILS[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;
    modalStack.textContent = data.stack;
    modalTitle.textContent = data.title;
    modalSubtitle.textContent = data.subtitle;
    modalBullets.innerHTML = data.bullets.map((item) => `<li>${item}</li>`).join('');
    modalTags.innerHTML = data.tags.map((tag) => `<span class="tag">${tag}</span>`).join('');

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll('.open-project-modal').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.project));
  });

  modalClose?.addEventListener('click', closeModal);
  modalDoneBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setMenuOpen(false);
    }
  });

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer;
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  };

  // Copy buttons
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied: ${value}`);
      } catch {
        const helper = document.createElement('textarea');
        helper.value = value;
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
        showToast(`Copied: ${value}`);
      }
    });
  });

  // Mailto contact form
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const message = document.getElementById('senderMessage').value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Hi Rushikesh,\n\n${message}\n\nBest,\n${name}\n${email}`);
    window.location.href = `mailto:rushikedar1394@gmail.com?subject=${subject}&body=${body}`;
    showToast('Opening your email client…');
  });
});
