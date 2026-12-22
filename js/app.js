/* ══════════════════════════════════════════════════════
   FACILITY AS-01 — interaction layer
   Every career fact is modelled as inventory:
   trailers = roles, pallets = achievements,
   rack locations = skills, transactions = delivery method.
   ══════════════════════════════════════════════════════ */
(() => {
  'use strict';

  const root = document.documentElement;
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const store = {
    get(k){ try { return localStorage.getItem(k); } catch { return null; } },
    set(k,v){ try { localStorage.setItem(k,v); } catch {} }
  };

  /* ── DATA ─────────────────────────────────────────── */

  const COMPANIES = [
    {
      id:'avery', co:'Avery Dennison RBIS', role:'Senior Business Analyst',
      period:'Jan 2023 — Present', asn:'ASN-2023-0117', po:'PO-AD-88041', pieces:4,
      summary:'Leading Oracle Fusion Inventory, Shipping and WMS design across global sites — standardising process, locking down master data and landing go-lives that hold.',
      meta:[
        ['Scope','Multi-site, multi-company global SCM'],
        ['Platform','Oracle Fusion SCM'],
        ['Governance','MD50 · BR100 · CRP/SIT/UAT'],
        ['Control','Items, suppliers, locations to SOX']
      ],
      cartons:[
        'Partner with business stakeholders and IT vendors on requirements, Fit-Gap analysis and end-to-end solution design aligned to S2P standards.',
        'Design pre- and post-conversion cutover plans that support zero-downtime go-lives.',
        'Drive process standardisation and operational efficiency across multiple global sites.',
        'Keep item, supplier and location master data aligned to SOX control requirements.'
      ],
      tags:['Fusion Inventory','Shipping','WMS','Master data','Cutover']
    },
    {
      id:'ibm', co:'IBM India', role:'Senior Advisory Consultant',
      period:'Jun 2021 — Jan 2023', asn:'ASN-2021-0602', po:'PO-IBM-51190', pieces:3,
      summary:'Stood up Oracle Fusion WMS Cloud from an empty instance and shaped the inbound integration layer joining OIC and EBS R12 to enterprise S2P workflows.',
      meta:[
        ['Build','Greenfield WMS configuration'],
        ['Integration','OIC + EBS R12 inbound'],
        ['Artefacts','User stories · Lean Specs'],
        ['Team','Developers, consultants, superusers']
      ],
      cartons:[
        'Led as-is/to-be assessment, gap analysis, user stories, Lean Specs and configuration documentation.',
        'Ran requirements workshops with superusers and produced solution design plus training material.',
        'Managed cross-functional delivery across developers, consultants and business superusers.'
      ],
      tags:['WMS Cloud','OIC','EBS R12','Workshops','Lean Spec']
    },
    {
      id:'itorizon', co:'ITOrizon Inc.', role:'Senior Functional Consultant',
      period:'Apr 2020 — May 2021', asn:'ASN-2020-0409', po:'PO-ITO-30772', pieces:4,
      summary:'Delivered Oracle Fusion WMS, VBCS Mobile and Workforce Management into a live 3PL — warehouse, transport and host systems, all four companies live.',
      meta:[
        ['Result','100% go-live · 6 facilities'],
        ['Model','3PL, 4 companies'],
        ['Flows','WMS ↔ OTM ↔ host systems'],
        ['Extras','Activity billing · LPN labels']
      ],
      cartons:[
        'Achieved a 100% go-live across 6 facilities and 4 companies.',
        'Integrated inbound and outbound flows from WMS to OTM and host systems.',
        'Designed activity-based billing reports and inbound/outbound LPN labels.',
        'Identified product defects and drove them to resolution with Oracle.'
      ],
      tags:['3PL','VBCS Mobile','OTM','Billing','LPN labels']
    },
    {
      id:'infosys', co:'Infosys Ltd.', role:'Senior Associate Consultant',
      period:'Sep 2015 — Mar 2020', asn:'ASN-2015-0921', po:'PO-INF-10045', pieces:4,
      summary:'Built the warehouse foundation — onsite Oracle WMS EBS and OCWMS implementations for a global semiconductor enterprise, configuring facilities from the ground up.',
      meta:[
        ['Setup','Company · facility · menus · waves'],
        ['Depth','LPN, locations, putaway, picking'],
        ['Quality','RICE testing · iSetup migration'],
        ['Award','Infosys WMS excellence, 2017']
      ],
      cartons:[
        'Owned full setup: company, facility, menus, wave templates, LPN and location structures.',
        'Delivered warehouse, logistics and inventory processes for a global semiconductor leader.',
        'Authored MD50 and solution design documents and trained warehouse end users.',
        'Recognised with the 2017 Infosys award for WMS configuration and rapid issue resolution.'
      ],
      tags:['Oracle WMS EBS','OCWMS','RICE','iSetup','Training']
    }
  ];

  const RACK = [
    { loc:'A-01-01', sku:'WMS CLOUD', qty:'10 YR', title:'Oracle WMS Cloud',
      body:'End-to-end configuration from an empty instance: company and facility setup, menus, screens, wave templates, LPN structures, location design, putaway and picking rules.',
      list:['Greenfield WMS builds across multiple clients','Inbound and outbound execution design','Wave, task and labour flow configuration'],
      tags:['Facility setup','Waves','LPN','Locations'] },
    { loc:'A-01-02', sku:'INVENTORY', qty:'10 YR', title:'Inventory management',
      body:'Inventory control across Fusion and EBS — on-hand accuracy, transactions, sub-inventories, counting programmes and the master data discipline that keeps balances trustworthy.',
      list:['On-hand accuracy and cycle count programmes','Item and location master governance','Transaction design across sites'],
      tags:['Fusion Inventory','Cycle count','Item master'] },
    { loc:'A-01-03', sku:'SHIPPING', qty:'08 YR', title:'Shipping & outbound',
      body:'Shipping execution and outbound logistics — pick release, ship confirm, documentation, carrier and OTM touchpoints, plus the 3PL billing and label design around them.',
      list:['Pick-to-ship flow design','WMS to OTM integration','Activity billing and LPN labelling'],
      tags:['Ship confirm','OTM','3PL billing'] },
    { loc:'A-01-04', sku:'—', qty:'', empty:true },
    { loc:'A-02-01', sku:'INTEGRATION', qty:'06 YR', title:'Enterprise integration',
      body:'Cross-application design joining WMS, Fusion, EBS R12, OTM, OIC and VBCS Mobile to host systems — the inbound and outbound touchpoints that make a warehouse part of the business.',
      list:['OIC and EBS R12 inbound architecture','Custom middleware coordination','RICE testing and iSetup migration'],
      tags:['OIC','REST','Middleware','RICE'] },
    { loc:'A-02-02', sku:'SOURCE-TO-PAY', qty:'07 YR', title:'Source-to-Pay',
      body:'Controlled flow from supplier master to warehouse receipt: supplier and item governance, PO and ASN design, receiving alignment and Fit-Gap against S2P standards.',
      list:['Supplier and item master governance','PO / ASN to receipt alignment','Fit-Gap against enterprise S2P standards'],
      tags:['Supplier master','PO/ASN','Fit-Gap'] },
    { loc:'A-02-03', sku:'PROGRAMME', qty:'09 YR', title:'Programme delivery',
      body:'Structured ownership from requirements through CRP, SIT, UAT, cutover and hypercare — with the documents, decisions and stakeholder alignment that keep a programme honest.',
      list:['BR100, MD50 and Lean Spec authorship','Stakeholder and vendor leadership','Zero-downtime rollout planning'],
      tags:['CRP','SIT','UAT','Cutover'] },
    { loc:'A-02-04', sku:'—', qty:'', empty:true },
    { loc:'A-03-01', sku:'3PL OPS', qty:'04 YR', title:'3PL operations',
      body:'Multi-company third-party logistics: separate client entities in one facility, activity-based billing, workforce management and the mobile flows the floor actually uses.',
      list:['4 companies live across 6 facilities','Activity-based billing reports','VBCS Mobile and workforce management'],
      tags:['3PL','Multi-company','Mobile'] },
    { loc:'A-03-02', sku:'DIGITAL', qty:'03 YR', title:'Digital build',
      body:'AI-assisted application engineering, API integrations, cloud deployments and low-code development—grounded in enterprise process expertise and functional validation.',
      list:['Krivyo process capture and TestOps','FlowStock inventory, WMS and manufacturing','Custom business automation and AI-assisted engineering'],
      tags:['JavaScript','REST','AppSheet','GitHub'] },
    { loc:'A-03-03', sku:'TRAINING', qty:'09 YR', title:'Training & adoption',
      body:'Solution design documents, training material and floor-level sessions — because a correctly configured system that nobody trusts is still a failed go-live.',
      list:['End-user training across warehouse teams','Superuser enablement workshops','Documentation that survives handover'],
      tags:['Training','Documentation','Hypercare'] },
    { loc:'A-03-04', sku:'—', qty:'', empty:true }
  ];

  const PHASES = [
    { code:'RCPT', short:'Discover — as-is walk, pain points, requirements', ref:'PH-01',
      title:'Discover', kicker:'PHASE 01 · RECEIPT',
      body:'Turn operational reality into a problem statement everyone signs up to. Walk the floor, map the as-is, find the constraints and agree what "better" measures as — before a single setup screen opens.',
      list:['Stakeholder workshops and floor observation','As-is process mapping and pain-point capture','Measurable outcomes agreed up front'],
      note:'Most failed implementations are decided here, not at go-live.' },
    { code:'PUTAWAY', short:'Design — to-be, Fit-Gap, solution blueprint', ref:'PH-02',
      title:'Design', kicker:'PHASE 02 · PUTAWAY',
      body:'Everything found in discovery gets a home. To-be process design, Fit-Gap analysis, and a blueprint that says what standard functionality covers and what genuinely needs an extension.',
      list:['To-be process and solution blueprint','Fit-Gap analysis against standard functionality','MD50, BR100 and Lean Spec authorship'],
      note:'A gap you accept knowingly is a decision. One you discover in UAT is a defect.' },
    { code:'CONFIG', short:'Configure — WMS, inventory, shipping, mobile', ref:'PH-03',
      title:'Configure', kicker:'PHASE 03 · CONFIGURATION',
      body:'Build it. Company and facility structures, menus and screens, wave templates, LPN and location design, putaway and picking rules, shipping setup and the mobile flows the floor lives in.',
      list:['WMS Cloud and Fusion configuration','Location, LPN and wave design','Mobile and RF flow setup'],
      note:'Configured from scratch on greenfield instances more than once.' },
    { code:'CYCCNT', short:'Validate — CRP, SIT, UAT, defect closure', ref:'PH-04',
      title:'Validate', kicker:'PHASE 04 · CYCLE COUNT',
      body:'Count what you built against what you promised. Conference room pilots, system integration testing, user acceptance testing, and defect triage that runs to closure rather than to a spreadsheet.',
      list:['CRP, SIT and UAT cycles','Integration and RICE component testing','Defect triage through to closure with Oracle'],
      note:'Variances get investigated, not written off.' },
    { code:'LOAD', short:'Cut over — data, readiness, zero-downtime plan', ref:'PH-05',
      title:'Cut over', kicker:'PHASE 05 · LOAD',
      body:'The weekend everything moves. Pre- and post-conversion data plans, readiness checkpoints, rehearsed sequences and a rollback position — designed so operations restart without losing a shift.',
      list:['Pre and post-conversion cutover planning','Data migration and reconciliation','Zero-downtime go-live sequencing'],
      note:'100% go-live across 6 facilities and 4 companies on one such weekend.' },
    { code:'REPLEN', short:'Stabilise — training, hypercare, optimisation', ref:'PH-06',
      title:'Stabilise', kicker:'PHASE 06 · REPLENISHMENT',
      body:'Top the operation back up. Training, floor-side hypercare, issue resolution and the round of optimisation that turns a working system into one people actually prefer.',
      list:['End-user training and superuser enablement','Hypercare and rapid issue resolution','Post-go-live process optimisation'],
      note:'Adoption is the only measure of a go-live that matters after month one.' }
  ];

  const PACK_ITEMS = [
    '11+ years Oracle SCM across Fusion, WMS Cloud and EBS R12',
    'Greenfield WMS configuration, not just support',
    'Integration fluency: OIC, OTM, VBCS Mobile, REST',
    'Cutover planning that protects the operating window',
    'Documentation and training that outlast the consultant',
    'Three consecutive Oracle WMS Cloud certifications'
  ];

  /* ── STATUS BAR ───────────────────────────────────── */

  const readout = {
    zone: $('[data-readout="zone"]'),
    txn:  $('[data-readout="txn"]'),
    clock:$('[data-readout="clock"]')
  };
  let txnCount = 0;
  const bumpTxn = () => {
    txnCount++;
    if (readout.txn) readout.txn.textContent = String(txnCount).padStart(4,'0');
  };

  const tickClock = () => {
    if (!readout.clock) return;
    const t = new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',minute:'2-digit'});
    readout.clock.textContent = t;
  };
  tickClock(); setInterval(tickClock, 30000);

  const savedTheme = store.get('as01-theme');
  if (savedTheme) root.dataset.theme = savedTheme;
  $('[data-theme-toggle]')?.addEventListener('click', e => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    store.set('as01-theme', next);
    e.currentTarget.setAttribute('aria-label', next === 'dark' ? 'Switch to day shift' : 'Switch to night shift');
  });

  const scanBtn = $('[data-scan-toggle]');
  scanBtn?.addEventListener('click', () => {
    const on = document.body.classList.toggle('scan-mode');
    scanBtn.setAttribute('aria-pressed', String(on));
    scanBtn.textContent = on ? 'Full site' : 'Quick scan';
    if (on) $('#dossier')?.scrollIntoView({behavior:'smooth', block:'start'});
  });

  const bar = $('.statusbar-progress span');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = `${max > 0 ? Math.min(100,(window.scrollY/max)*100) : 0}%`;
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  onScroll();

  const yearEl = $('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── INSPECTOR ────────────────────────────────────── */

  const inspector = $('[data-inspector]');
  const inspTag = $('[data-insp-tag]');
  const inspId  = $('[data-insp-id]');

  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function inspect({ tag, id, kicker, title, sub, body, meta, list, note, tags, bol }){
    if (inspTag) inspTag.textContent = tag || 'RECORD';
    if (inspId)  inspId.textContent  = id || '—';
    let html = '<div class="insp-card">';
    if (kicker) html += `<span class="insp-kicker">${esc(kicker)}</span>`;
    if (title)  html += `<h3>${esc(title)}</h3>`;
    if (sub)    html += `<span class="insp-role">${esc(sub)}</span>`;
    if (body)   html += `<p>${esc(body)}</p>`;
    if (meta && meta.length){
      html += '<dl class="insp-meta">' + meta.map(([k,v]) =>
        `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('') + '</dl>';
    }
    if (list && list.length){
      html += '<ul class="insp-list">' + list.map(i => `<li>${esc(i)}</li>`).join('') + '</ul>';
    }
    if (bol && bol.length){
      html += '<div class="insp-bol">' + bol.map(([k,v]) =>
        `<div class="insp-bol-row"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('') + '</div>';
    }
    if (note) html += `<p class="insp-note">${esc(note)}</p>`;
    if (tags && tags.length){
      html += '<div class="insp-tags">' + tags.map(t => `<span>${esc(t)}</span>`).join('') + '</div>';
    }
    html += '</div>';
    inspector.innerHTML = html;
    bumpTxn();
  }

  /* ── ZONE SWITCHING ───────────────────────────────── */

  const zoneNames = { yard:'YARD', receiving:'RCV', storage:'STORAGE', floor:'FLOOR', outbound:'OUTBOUND' };

  $$('[data-zone-tab]').forEach(tab => {
    tab.addEventListener('click', () => {
      const z = tab.dataset.zoneTab;
      $$('[data-zone-tab]').forEach(t => {
        const on = t === tab;
        t.classList.toggle('is-active', on);
        t.setAttribute('aria-selected', String(on));
      });
      $$('.zone').forEach(el => el.classList.toggle('is-active', el.dataset.zone === z));
      if (readout.zone) readout.zone.textContent = zoneNames[z] || z.toUpperCase();
      if (z === 'floor') startFloor();
    });
  });

  const goZone = z => $(`[data-zone-tab="${z}"]`)?.click();

  /* ── ZONE 1: YARD ─────────────────────────────────── */

  const lot = $('[data-truck-lot]');
  const door = $('[data-door]');
  const dockLight = $('[data-dock-light]');
  let activeCo = null;

  if (lot){
    lot.innerHTML = COMPANIES.map(c => `
      <button class="truck" type="button" data-truck="${c.id}" aria-label="Dock trailer for ${esc(c.co)}">
        <span class="tk-trailer">
          <span class="tk-co">${esc(c.co)}</span>
          <span class="tk-meta">
            <span>${esc(c.period)}</span>
            <em>${esc(c.pieces)} PLT</em>
          </span>
        </span>
        <span class="tk-cab"></span>
        <span class="tk-wheel w1"></span><span class="tk-wheel w2"></span><span class="tk-wheel w3"></span>
      </button>`).join('');

    lot.addEventListener('click', e => {
      const btn = e.target.closest('[data-truck]');
      if (!btn) return;
      const c = COMPANIES.find(x => x.id === btn.dataset.truck);
      if (!c) return;
      activeCo = c.id;

      $$('.truck', lot).forEach(t => {
        t.classList.toggle('is-docked', t === btn);
        t.classList.toggle('is-dim', t !== btn);
      });
      door?.classList.add('is-open');
      dockLight?.classList.add('is-go');
      const lbl = dockLight?.querySelector('b');
      if (lbl) lbl.textContent = 'GO';

      inspect({
        tag:'INBOUND', id:c.asn,
        kicker:`DOCKED · DOOR 01 · ${c.po}`,
        title:c.co, sub:c.role + ' · ' + c.period,
        body:c.summary, meta:c.meta, tags:c.tags,
        note:`Trailer holds ${c.pieces} pallets. Open Receiving to break them down.`
      });
      renderPallets(c.id);
    });
  }

  /* ── ZONE 2: RECEIVING ────────────────────────────── */

  const asnStrip = $('[data-asn-strip]');
  const palletFloor = $('[data-pallet-floor]');
  const cartonOut = $('[data-carton-out]');

  if (asnStrip){
    asnStrip.innerHTML = COMPANIES.map(c =>
      `<button class="asn-pill" type="button" data-asn="${c.id}">${esc(c.asn)} · ${esc(c.co)}</button>`).join('');
    asnStrip.addEventListener('click', e => {
      const p = e.target.closest('[data-asn]');
      if (p) renderPallets(p.dataset.asn);
    });
  }

  function renderPallets(coId){
    const c = COMPANIES.find(x => x.id === coId);
    if (!c || !palletFloor) return;
    activeCo = coId;
    $$('[data-asn]').forEach(p => p.classList.toggle('is-on', p.dataset.asn === coId));
    if (cartonOut) cartonOut.innerHTML = '';

    palletFloor.innerHTML = c.cartons.map((_, i) => {
      const lpn = `LPN${String(4000 + i * 137 + coId.length * 11).padStart(8,'0')}`;
      const boxes = 2 + (i % 3);
      return `
      <button class="pallet" type="button" data-pallet="${i}" data-lpn="${lpn}" aria-label="Break down pallet ${lpn}">
        <span class="pl-stack">${'<span class="carton"></span>'.repeat(boxes)}</span>
        <span class="pl-base"></span>
        <span class="pl-label">${lpn}</span>
      </button>`;
    }).join('');
  }

  palletFloor?.addEventListener('click', e => {
    const p = e.target.closest('[data-pallet]');
    if (!p) return;
    const c = COMPANIES.find(x => x.id === activeCo);
    if (!c) return;
    const i = Number(p.dataset.pallet);
    const open = p.classList.toggle('is-open');

    if (open && cartonOut){
      const text = c.cartons[i];
      const card = document.createElement('div');
      card.className = 'carton-card';
      card.innerHTML = `<span class="cc-lpn">${esc(p.dataset.lpn)} · ${esc(c.co)}</span><p>${esc(text)}</p>`;
      cartonOut.appendChild(card);
      inspect({
        tag:'RECEIVED', id:p.dataset.lpn,
        kicker:`BROKEN DOWN · ${c.asn}`,
        title:c.co, sub:c.role,
        body:text,
        meta:[['Pallet',`${i+1} of ${c.cartons.length}`],['Status','Put away · verified']],
        note:'Break down the rest of the pallets to see the full role.'
      });
    } else if (cartonOut){
      cartonOut.innerHTML = '';
      $$('.pallet.is-open', palletFloor).forEach(el => {
        const idx = Number(el.dataset.pallet);
        const card = document.createElement('div');
        card.className = 'carton-card';
        card.innerHTML = `<span class="cc-lpn">${esc(el.dataset.lpn)} · ${esc(c.co)}</span><p>${esc(c.cartons[idx])}</p>`;
        cartonOut.appendChild(card);
      });
    }
  });

  /* ── ZONE 3: STORAGE ──────────────────────────────── */

  const rack = $('[data-rack]');
  const forklift = $('[data-forklift]');

  if (rack){
    rack.innerHTML = RACK.map((b, i) => b.empty
      ? `<div class="bay bay-empty"><span class="bay-loc">${esc(b.loc)}</span><span class="bay-sku">EMPTY</span></div>`
      : `<button class="bay bay-filled" type="button" data-bay="${i}" aria-label="Query location ${esc(b.loc)}">
           <span class="bay-loc">${esc(b.loc)}</span>
           <span class="bay-sku">${esc(b.sku)}</span>
           <span class="bay-qty">QTY ${esc(b.qty)}</span>
         </button>`).join('');

    rack.addEventListener('click', e => {
      const btn = e.target.closest('[data-bay]');
      if (!btn) return;
      const b = RACK[Number(btn.dataset.bay)];
      $$('.bay-filled', rack).forEach(x => x.classList.toggle('is-picked', x === btn));

      if (forklift && !reduce){
        const col = Number(btn.dataset.bay) % 4;
        forklift.style.left = `${4 + col * 23}%`;
      }
      inspect({
        tag:'ON HAND', id:b.loc,
        kicker:`LOCATION ${b.loc} · QTY ${b.qty}`,
        title:b.title, body:b.body, list:b.list, tags:b.tags
      });
    });
  }

  /* ── ZONE 4: FLOOR ────────────────────────────────── */

  const iht = $('[data-iht]');
  let floorStarted = false, feedTimer = null, feedIdx = 0;

  function addRow(phase, idx){
    if (!iht) return;
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'iht-row';
    row.dataset.phase = phase.ref;
    row.dataset.state = idx % 4 === 3 ? 'run' : 'done';
    const num = String(1040 + idx * 7).padStart(6,'0');
    row.innerHTML = `
      <span class="iht-txn">${num}</span>
      <span class="iht-code">${esc(phase.code)}</span>
      <span class="iht-desc">${esc(phase.short)}</span>
      <span class="iht-ref">${esc(phase.ref)}</span>
      <span class="iht-status">${idx % 4 === 3 ? 'RUNNING' : 'DONE'}</span>`;
    iht.prepend(row);
    while (iht.children.length > 14) iht.lastElementChild.remove();
  }

  function startFloor(){
    if (floorStarted || !iht) return;
    floorStarted = true;
    PHASES.forEach((p, i) => addRow(p, i));
    if (reduce) return;
    feedTimer = setInterval(() => {
      feedIdx++;
      addRow(PHASES[feedIdx % PHASES.length], feedIdx + 6);
    }, 3200);
  }

  iht?.addEventListener('click', e => {
    const row = e.target.closest('.iht-row');
    if (!row) return;
    const p = PHASES.find(x => x.ref === row.dataset.phase);
    if (!p) return;
    $$('.iht-row', iht).forEach(r => r.classList.toggle('is-open', r === row));
    inspect({
      tag:'TRANSACTION', id:p.ref,
      kicker:p.kicker, title:p.title,
      body:p.body, list:p.list, note:p.note
    });
  });

  /* ── ZONE 5: OUTBOUND ─────────────────────────────── */

  const packList = $('[data-pack-list]');
  const shipBtn = $('[data-ship-btn]');
  const departTruck = $('[data-depart-truck]');

  if (packList) packList.innerHTML = PACK_ITEMS.map(i => `<li>${esc(i)}</li>`).join('');

  shipBtn?.addEventListener('click', () => {
    departTruck?.classList.add('is-gone');
    shipBtn.disabled = true;
    shipBtn.textContent = 'Released — BOL generated';
    shipBtn.style.opacity = '.65';
    inspect({
      tag:'BILL OF LADING', id:'BOL-AS01-2026',
      kicker:'LOAD RELEASED · DOOR 01',
      title:'Abhishek Sinha', sub:'Oracle SCM Functional Consultant · Bengaluru, India',
      bol:[
        ['SHIP FROM','Facility AS-01, Bengaluru'],
        ['SHIP TO','Your transformation programme'],
        ['COMMODITY','Oracle Fusion SCM · WMS Cloud · EBS'],
        ['WEIGHT','11+ years, 5+ global rollouts'],
        ['CERTIFICATIONS','Oracle WMS Cloud ×3 (2021–23)'],
        ['EMAIL','abhisheksinha.consulting@gmail.com'],
        ['PHONE','+91 96858 58101'],
        ['STATUS','Available — in transit']
      ],
      note:'Load released and on the road. Reply to the email above to book the delivery window.'
    });
    setTimeout(() => {
      if (departTruck){
        departTruck.style.transition = 'none';
        departTruck.classList.remove('is-gone');
        requestAnimationFrame(() => { departTruck.style.transition = ''; });
      }
      shipBtn.disabled = false;
      shipBtn.textContent = 'Load trailer & release';
      shipBtn.style.opacity = '';
    }, 5200);
  });

  /* ── REVEAL + COUNTERS ────────────────────────────── */

  $$('.job-card, .build-card, .cert, .sec-head, .console, .gate-stats').forEach(el => el.classList.add('reveal'));

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold:.12, rootMargin:'0px 0px -40px' });
  $$('.reveal').forEach(el => io.observe(el));

  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const end = Number(el.dataset.count || 0);
      if (reduce){ el.textContent = String(end); }
      else {
        const t0 = performance.now();
        const tick = now => {
          const t = Math.min(1,(now - t0)/900);
          el.textContent = String(Math.round(end * (1 - Math.pow(1-t,3))));
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
      counterIO.unobserve(el);
    });
  }, { threshold:.6 });
  $$('[data-count]').forEach(el => counterIO.observe(el));

  /* ── FIRST RUN ────────────────────────────────────── */

  renderPallets(COMPANIES[0].id);
  if (!reduce){
    setTimeout(() => {
      const first = $('.truck', lot);
      if (first && !activeCo) first.classList.add('is-docked');
    }, 900);
  }
})();
