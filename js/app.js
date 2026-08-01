(() => {
  'use strict';

  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  const progress = document.querySelector('.scroll-progress span');
  const themeToggle = document.querySelector('.theme-toggle');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const safeStorage = {
    get(key) { try { return window.localStorage.getItem(key); } catch { return null; } },
    set(key, value) { try { window.localStorage.setItem(key, value); } catch { /* storage may be blocked */ } }
  };
  const savedTheme = safeStorage.get('resume-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') root.dataset.theme = savedTheme;
  updateThemeLabel();

  function updateThemeLabel() {
    if (!themeToggle) return;
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    themeToggle.setAttribute('aria-label', `Switch to ${next} theme`);
  }

  themeToggle?.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    safeStorage.set('resume-theme', root.dataset.theme);
    updateThemeLabel();
  });

  navToggle?.addEventListener('click', () => {
    const open = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!open));
    navLinks.classList.toggle('open', !open);
  });

  navLinks?.addEventListener('click', event => {
    if (event.target.matches('a')) {
      navLinks.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });

  function onScroll() {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 18);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .13, rootMargin: '0px 0px -40px' });
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  const counters = document.querySelectorAll('[data-count]');
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const end = Number(el.dataset.count || 0);
      if (reduceMotion) {
        el.textContent = String(end);
      } else {
        const startTime = performance.now();
        const duration = 900;
        const tick = now => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = String(Math.round(end * eased));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
      counterObserver.unobserve(el);
    });
  }, { threshold: .7 });
  counters.forEach(el => counterObserver.observe(el));

  const roles = [
    'Oracle SCM Functional Consultant',
    'Warehouse Transformation Specialist',
    'Global Implementation Lead',
    'Digital Process Builder'
  ];
  const roleEl = document.querySelector('.role-rotator');
  let roleIndex = 0;
  if (roleEl && !reduceMotion) {
    setInterval(() => {
      roleEl.classList.remove('swap');
      void roleEl.offsetWidth;
      roleEl.classList.add('swap');
      setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleEl.textContent = roles[roleIndex];
      }, 190);
    }, 3300);
  }

  const processContent = {
    source: { index: '01', label: 'SOURCE-TO-PAY', title: 'Design a controlled flow from supplier master to warehouse receipt.', text: 'Requirements, supplier and item governance, Fit-Gap analysis, S2P alignment and inbound integration design across Oracle Fusion, EBS and WMS.', tags: ['Supplier master', 'Item governance', 'OIC integration', 'Fit-Gap'], mini: ['Supplier', 'PO / ASN', 'Validated'] },
    receive: { index: '02', label: 'INBOUND EXECUTION', title: 'Convert expected supply into accurate, traceable inventory.', text: 'Receiving process design, inbound touchpoints, LPN labels, mobile execution and integration alignment from host systems into warehouse operations.', tags: ['Inbound', 'LPN', 'VBCS Mobile', '3PL'], mini: ['Inbound dock', 'Receipt / LPN', 'Available'] },
    store: { index: '03', label: 'WAREHOUSE CONTROL', title: 'Create a warehouse structure that is usable, governable and scalable.', text: 'Facility, location, menu, LPN and wave configuration supported by inventory controls, master data integrity and operational training.', tags: ['Facilities', 'Locations', 'LPN', 'Inventory'], mini: ['Facility', 'Location / LPN', 'Controlled'] },
    make: { index: '04', label: 'MANUFACTURING FLOW', title: 'Connect material movement and warehouse execution to production needs.', text: 'Cross-functional process design spanning inventory, mobile workflows, host-system touchpoints and the operational dependencies around manufacturing supply.', tags: ['Material flow', 'Mobile', 'Host systems', 'Visibility'], mini: ['Demand', 'Material flow', 'Ready'] },
    ship: { index: '05', label: 'ORDER-TO-CASH', title: 'Synchronise picking, shipping and transport hand-offs.', text: 'Outbound execution, wave templates, shipping configuration and WMS-to-OTM or host-system integration for dependable customer fulfilment.', tags: ['Outbound', 'Shipping', 'OTM', 'Wave planning'], mini: ['Order', 'Pick / Ship', 'Dispatched'] },
    improve: { index: '06', label: 'CONTINUOUS IMPROVEMENT', title: 'Stabilise the platform, strengthen adoption and remove recurring friction.', text: 'Hypercare, defect resolution, training, process standardisation and operational optimisation grounded in real warehouse behaviour.', tags: ['Hypercare', 'Training', 'Defects', 'Optimisation'], mini: ['Signal', 'Analyse / Fix', 'Improved'] }
  };

  const processPanel = document.querySelector('#process-panel');
  document.querySelectorAll('.process-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.process-tab').forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const item = processContent[tab.dataset.stage];
      if (!processPanel || !item) return;
      processPanel.animate([{ opacity: .55, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 350, easing: 'cubic-bezier(.2,.75,.2,1)' });
      processPanel.querySelector('.panel-index').textContent = item.index;
      processPanel.querySelector('.panel-label').textContent = item.label;
      processPanel.querySelector('h3').textContent = item.title;
      processPanel.querySelector('p').textContent = item.text;
      processPanel.querySelector('.tag-row').innerHTML = item.tags.map(tag => `<span>${tag}</span>`).join('');
      const mini = processPanel.querySelector('.stack-card.active');
      mini.innerHTML = `<span>${item.mini[0]}</span><b>${item.mini[1]}</b><em>${item.mini[2]}</em>`;
    });
  });

  const deliveryContent = {
    discover: ['DISCOVER / 01', 'Turn operational reality into a shared problem statement.', 'Facilitate stakeholder workshops, map as-is processes, identify constraints and define measurable outcomes before configuration begins.'],
    design: ['DESIGN / 02', 'Translate business intent into a scalable Oracle solution.', 'Shape to-be processes, complete Fit-Gap analysis and document solution decisions through Lean Specs, user stories, BR100 and MD50 deliverables.'],
    configure: ['CONFIGURE / 03', 'Build the warehouse, inventory and integration foundation.', 'Configure facilities, locations, LPN, menus, waves, shipping and mobile flows while coordinating integration and custom development touchpoints.'],
    validate: ['VALIDATE / 04', 'Prove the process across business and system boundaries.', 'Govern CRP, SIT and UAT execution, support defect triage and ensure stakeholders understand both the configured solution and operational change.'],
    cutover: ['CUT OVER / 05', 'Move data, operations and teams into production with control.', 'Plan pre- and post-conversion activities, readiness checks, master data, sign-offs and fallback decisions for a dependable go-live.'],
    stabilize: ['STABILISE / 06', 'Convert go-live momentum into sustainable operating performance.', 'Provide training, hypercare, defect coordination and process optimisation until users and operations can own the new way of working.']
  };
  const detail = document.querySelector('#delivery-detail');
  const deliverySteps = [...document.querySelectorAll('.delivery-step')];
  const deliveryLine = document.querySelector('.delivery-line span');
  deliverySteps.forEach((step, index) => {
    step.addEventListener('click', () => {
      deliverySteps.forEach(s => s.classList.remove('active'));
      step.classList.add('active');
      if (deliveryLine) deliveryLine.style.width = `${(index / (deliverySteps.length - 1)) * 100}%`;
      const content = deliveryContent[step.dataset.delivery];
      if (!detail || !content) return;
      detail.animate([{ opacity: .5, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 320, easing: 'ease-out' });
      detail.querySelector('span').textContent = content[0];
      detail.querySelector('h3').textContent = content[1];
      detail.querySelector('p').textContent = content[2];
    });
  });

  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = `perspective(900px) rotateX(${y * -4}deg) rotateY(${x * 5}deg) translateY(-2px)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.nav-links a')];
  const navObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => navObserver.observe(section));

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
