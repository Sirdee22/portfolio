/* The site's behaviour. You don't need to edit this file.
   All your text, links and videos live in content.js.
   This one script runs on every page. Each page says which one it is with
   <body data-page="home | work | folder | about | contact">. */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const root = document.documentElement;
  const page = document.body.dataset.page || 'home';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const touchMode = !finePointer;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function store(key, value) {
    try {
      if (value === undefined) return sessionStorage.getItem(key);
      if (value === null) sessionStorage.removeItem(key);
      else sessionStorage.setItem(key, value);
    } catch (e) { /* storage can be blocked; the site still works */ }
    return null;
  }

  root.classList.add('js');

  /* ---------- Page title ---------- */
  const current = SITE.pages.find((p) => p.id === (page === 'folder' ? 'work' : page));
  document.title = current ? `${current.label}, ${SITE.name}` : `${SITE.name}, ${SITE.role}`;

  /* ---------- Menu and footer, shared by every page ---------- */
  (function shell() {
    const header = el('header', 'nav');
    const brand = el('a', 'pill', SITE.name);
    brand.href = 'index.html';
    brand.id = 'brand';
    const nav = el('nav');
    nav.setAttribute('aria-label', 'Main');
    SITE.pages.forEach((p) => {
      const a = el('a', '', p.label);
      a.href = p.href;
      if (p.id === (page === 'folder' ? 'work' : page)) a.setAttribute('aria-current', 'page');
      nav.append(a);
    });
    header.append(brand, nav);
    document.body.prepend(header);

    const footer = el('footer', 'footer');
    const links = el('nav', 'footer-links');
    links.setAttribute('aria-label', 'Footer');
    [{ label: 'Home', href: 'index.html' }, ...SITE.pages].forEach((p) => {
      const a = el('a', '', p.label);
      a.href = p.href;
      links.append(a);
    });
    const top = el('button', 'to-top', 'Back to top');
    top.type = 'button';
    top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
    footer.append(el('span', '', `© ${new Date().getFullYear()} ${SITE.name}`), links, top);
    document.body.append(footer);
  })();

  /* ---------- Page change wipe ---------- */
  (function curtain() {
    if (root.classList.contains('curtain-in')) {
      if (!reduce) {
        const c = el('div', 'curtain');
        c.append(el('span', 'curtain-track'));
        document.body.append(c);
        c.animate(
          [{ transform: 'translateY(0)' }, { transform: 'translateY(-100%)' }],
          { duration: 600, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' }
        ).onfinish = () => c.remove();
      }
      root.classList.remove('curtain-in');
    }
    if (reduce) return;

    // Coming back with the browser's Back button can show a stale page: reset it
    addEventListener('pageshow', (e) => {
      if (e.persisted) document.querySelectorAll('.curtain').forEach((c) => c.remove());
    });

    document.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      let url;
      try { url = new URL(a.href, location.href); } catch (err) { return; }
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      store('curtain', '1');
      const c = el('div', 'curtain');
      c.style.transform = 'translateY(100%)';
      const track = el('span', 'curtain-track');
      const wheel = el('span', 'curtain-wheel');
      c.append(track, wheel);
      document.body.append(c);
      const W = innerWidth;
      const D = wheel.offsetWidth || 100;
      wheel.style.transform = `translateX(${-D}px)`;
      track.style.clipPath = `inset(0 ${W + D / 2}px 0 0)`;
      let gone = false;
      const go = () => { if (!gone) { gone = true; location.href = a.href; } };
      c.animate(
        [{ transform: 'translateY(100%)' }, { transform: 'translateY(0)' }],
        { duration: 340, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' }
      );
      /* The play button rolls like a wheel and leaves its tyre track behind it.
         Turning = distance travelled / radius, so it rolls without slipping. */
      const deg = ((W + D) / (D / 2)) * (180 / Math.PI);
      const roll = { duration: 720, delay: 180, easing: 'cubic-bezier(.5,.05,.35,1)', fill: 'both' };
      wheel.animate(
        [{ transform: `translateX(${-D}px) rotate(0deg)` }, { transform: `translateX(${W}px) rotate(${deg}deg)` }],
        roll
      );
      track.animate(
        [{ clipPath: `inset(0 ${W + D / 2}px 0 0)` }, { clipPath: `inset(0 ${-D / 2}px 0 0)` }],
        roll
      ).onfinish = () => setTimeout(go, 60);
      setTimeout(go, 2400); // never get stuck if the animation does not finish
    });
  })();

  /* ---------- Video popup ---------- */
  const dlg = el('dialog');
  dlg.id = 'player';
  dlg.setAttribute('aria-label', 'Video player');
  const box = el('div', 'player-box');
  const bar = el('div', 'player-bar');
  const playerTitle = el('p', 'player-title');
  const closeBtn = el('button', 'player-close', 'Close');
  closeBtn.type = 'button';
  const body = el('div', 'player-body');
  bar.append(playerTitle, closeBtn);
  box.append(bar, body);
  dlg.append(box);
  document.body.append(dlg);

  function embedFor(url) {
    let m;
    if ((m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/))) {
      return { frame: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0` };
    }
    if ((m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/))) {
      return { frame: `https://player.vimeo.com/video/${m[1]}?autoplay=1` };
    }
    if ((m = url.match(/drive\.google\.com\/file\/d\/([\w-]+)/))) {
      return { frame: `https://drive.google.com/file/d/${m[1]}/preview` };
    }
    return { file: url };
  }

  function openPlayer(p) {
    playerTitle.textContent = p.title;
    body.textContent = '';
    body.classList.toggle('vertical', !!p.vertical);
    box.classList.toggle('vertical', !!p.vertical);
    const target = embedFor(p.video);
    if (target.frame) {
      const f = document.createElement('iframe');
      f.src = target.frame;
      f.title = p.title;
      f.allow = 'autoplay; fullscreen; picture-in-picture';
      f.allowFullscreen = true;
      body.append(f);
    } else {
      const v = document.createElement('video');
      v.src = target.file;
      v.controls = true; v.autoplay = true; v.playsInline = true;
      body.append(v);
    }
    root.classList.remove('has-cursor', 'cursor-play', 'cursor-link');
    dlg.showModal();
    requestAnimationFrame(() => box.scrollIntoView({ block: 'center' }));
  }
  dlg.addEventListener('close', () => {
    body.textContent = '';
    if (finePointer) root.classList.add('has-cursor');
  });
  closeBtn.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  /* ---------- Custom cursor (mouse only) ---------- */
  if (finePointer) {
    root.classList.add('has-cursor');
    const cursor = el('div', 'cursor');
    cursor.setAttribute('aria-hidden', 'true');
    const ring = el('div', 'cursor-ring');
    const label = el('span');
    ring.append(label);
    const dot = el('div', 'cursor-dot');
    cursor.append(ring, dot);
    document.body.append(cursor);
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, seen = false;

    addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; rx = mx; ry = my; cursor.classList.add('on'); }
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
    }, { passive: true });
    root.addEventListener('mouseleave', () => cursor.classList.remove('on'));
    root.addEventListener('mouseenter', () => { if (seen) cursor.classList.add('on'); });

    (function follow() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      requestAnimationFrame(follow);
    })();

    document.addEventListener('pointerover', (e) => {
      const t = e.target.closest && e.target.closest('[data-cursor], a, button');
      const play = !!t && t.matches('[data-cursor="play"]');
      root.classList.toggle('cursor-play', play);
      root.classList.toggle('cursor-link', !!t && !play);
      label.textContent = play ? 'Play' : '';
    });
  }

  /* ---------- Big headline: every letter is its own element so it can bounce ---------- */
  function splitLetters(node, text) {
    node.textContent = '';
    node.setAttribute('aria-label', text);
    let i = 0;
    const words = text.split(' ');
    words.forEach((word, wi) => {
      const w = el('span', 'w');
      w.setAttribute('aria-hidden', 'true');
      [...word].forEach((ch) => {
        const s = el('span', 'ch', ch);
        s.style.setProperty('--i', i++);
        w.append(s);
      });
      node.append(w);
      if (wi < words.length - 1) node.append(document.createTextNode(' '));
    });
  }

  /* ---------- Project cards (Home and Work pages) ---------- */
  const lazy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target.querySelector('video');
      if (!v.dataset.src) return;
      if (e.isIntersecting) {
        loadPreview(v);
        if (touchMode && !reduce && e.intersectionRatio > 0.6) playPreview(v);
      } else if (touchMode) {
        stopPreview(v);
      }
    });
  }, { rootMargin: '300px 0px', threshold: [0, 0.6] });

  function loadPreview(v) {
    if (!v.getAttribute('src') && v.dataset.src) {
      v.preload = 'metadata';
      v.src = `${v.dataset.src}#t=0.1`;
    }
  }
  function playPreview(v) { loadPreview(v); v.play().catch(() => {}); }
  function stopPreview(v) { v.pause(); try { v.currentTime = 0.1; } catch (e) { /* not loaded yet */ } }

  let tone = 0;
  function buildCards(grid, list, opts = {}) {
    return list.map((p) => {
      const card = el('button', 'card');
      card.type = 'button';
            card.dataset.cursor = 'play';
      if (p.wide) card.classList.add('wide');
      card.setAttribute('aria-label', `Play ${p.title}`);

      const v = document.createElement('video');
      v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      if (p.preview) v.dataset.src = p.preview;
      else {
        card.classList.add('no-preview', `tone-${(tone++ % 3) + 1}`);
        const gd = (p.video || '').match(/drive\.google\.com\/file\/d\/([\w-]+)/);
        const src = p.thumb || (gd ? `https://drive.google.com/thumbnail?id=${gd[1]}&sz=w800` : '');
        if (src) {
          const img = document.createElement('img');
          img.alt = '';
          img.loading = 'lazy';
          img.referrerPolicy = 'no-referrer';
          img.addEventListener('error', () => img.remove());
          img.src = src;
          card.append(img);
        }
        card.append(el('span', 'card-play'));
      }

      const info = el('span', 'card-info');
      const folder = FOLDERS.find((f) => f.id === p.folder);
      info.append(el('span', 'card-title', p.title), el('span', 'card-tag', folder ? folder.title : ''));
      card.append(v, info);
      grid.append(card);
      if (opts.cylinder) loadPreview(v); else lazy.observe(card);

      if (!touchMode && p.preview) {
        card.addEventListener('pointerenter', () => playPreview(v));
        card.addEventListener('pointerleave', () => stopPreview(v));
        card.addEventListener('focus', () => playPreview(v));
        card.addEventListener('blur', () => stopPreview(v));
      }
      card.addEventListener('click', () => openPlayer(p));
      return card;
    });
  }

  /* ======================= HOME ======================= */
  if (page === 'home') {
    $('#heroTag').textContent = SITE.tagline;
    splitLetters($('#heroName'), SITE.name);

    const hero = $('#heroVideo');
    if (SITE.heroPoster) hero.poster = SITE.heroPoster;
    hero.src = SITE.heroVideo;
    hero.play().catch(() => {});

    /* Spinning cylinder of featured videos */
    (function cylinder() {
      const cyl = $('#cyl'), ring = $('#cylRing');
      const marked = PROJECTS.filter((p) => p.featured);
      const picks = (marked.length ? marked : PROJECTS).slice(0, marked.length ? 12 : 8);
      const cards = buildCards(ring, picks, { cylinder: true });
      const n = cards.length;
      const step = 360 / n;
      let angle = 0, target = 0, radius = 0, visible = false, raf = 0, last = 0;
      let down = false, moved = 0, lastX = 0, vel = 0, idleUntil = 0, over = false, front = -1, suppress = false;
      const vids = cards.map((c) => c.querySelector('video'));

      function layout() {
        const w = cards[0].offsetWidth || 260;
        radius = Math.round(((w + 28) / 2) / Math.tan(Math.PI / Math.max(n, 5)));
        cards.forEach((c, i) => { c.style.transform = `rotateY(${i * step}deg) translateZ(${radius}px)`; });
      }
      function tick(now) {
        raf = 0;
        if (!visible) return;
        const dt = Math.min(48, now - (last || now));
        last = now;
        if (!down && !over && !reduce && now > idleUntil) target -= 0.008 * dt;
        angle += (target - angle) * (reduce ? 1 : 0.1);
        ring.style.transform = `translateZ(${-radius}px) rotateY(${angle}deg)`;
        let best = 0, bestF = -2;
        cards.forEach((c, i) => {
          const th = ((((i * step + angle) % 360) + 540) % 360) - 180;
          const f = Math.cos((th * Math.PI) / 180);
          c.style.opacity = String(Math.max(0, Math.min(1, 0.25 + f * 0.9)));
          c.style.pointerEvents = f > 0.3 ? 'auto' : 'none';
          if (f > bestF) { bestF = f; best = i; }
        });
        if (touchMode && best !== front) {
          if (front >= 0 && vids[front] && vids[front].dataset.src) stopPreview(vids[front]);
          front = best;
          if (!reduce && vids[front] && vids[front].dataset.src) playPreview(vids[front]);
        }
        kick();
      }
      function kick() { if (!raf && visible) raf = requestAnimationFrame(tick); }
      function snapBy(dir) {
        target = Math.round(target / step) * step + dir * step;
        idleUntil = performance.now() + 3000;
        kick();
      }

      cyl.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        down = true; moved = 0; lastX = e.clientX; vel = 0;
      });
      addEventListener('pointermove', (e) => {
        if (!down) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        moved += Math.abs(dx);
        if (moved > 6) {
          if (!cyl.classList.contains('drag')) {
            cyl.classList.add('drag');
            try { cyl.setPointerCapture(e.pointerId); } catch (err) { /* fine */ }
          }
          vel = dx * 0.35;
          target += vel;
        }
      });
      function release() {
        if (!down) return;
        down = false;
        if (moved > 6) {
          suppress = true;
          setTimeout(() => { suppress = false; }, 80);
          target = Math.round((target + vel * 14) / step) * step;
        }
        cyl.classList.remove('drag');
        idleUntil = performance.now() + 2500;
        kick();
      }
      addEventListener('pointerup', release);
      addEventListener('pointercancel', release);
      cyl.addEventListener('click', (e) => { if (suppress) { e.stopPropagation(); e.preventDefault(); } }, true);
      cyl.addEventListener('wheel', (e) => {
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          e.preventDefault();
          target -= e.deltaX * 0.2;
          idleUntil = performance.now() + 2500;
          kick();
        }
      }, { passive: false });
      cyl.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') { e.preventDefault(); snapBy(1); }
        if (e.key === 'ArrowRight') { e.preventDefault(); snapBy(-1); }
      });
      if (finePointer) {
        cyl.addEventListener('pointerenter', () => { over = true; });
        cyl.addEventListener('pointerleave', () => { over = false; idleUntil = performance.now() + 800; });
      }
      $('#cylPrev').addEventListener('click', () => snapBy(1));
      $('#cylNext').addEventListener('click', () => snapBy(-1));

      let rz = 0;
      addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(layout, 120); });
      new IntersectionObserver((es) => {
        visible = es[0].isIntersecting;
        if (visible) { last = 0; kick(); }
        else if (touchMode && front >= 0 && vids[front] && vids[front].dataset.src) { stopPreview(vids[front]); front = -1; }
      }, { rootMargin: '100px 0px' }).observe(cyl);
      layout();
    })();

    /* ---------- Home extras: stats, steps, finder, quotes, FAQ, brief form ---------- */
    (function homeExtras() {
      const H = typeof HOME !== 'undefined' ? HOME : {};
      const vals = { videos: PROJECTS.length, folders: FOLDERS.length, tools: SITE.tools.length };
      const fill = (v) => String(v).replace(/\{(\w+)\}/g, (_, k) => (k in vals ? vals[k] : ''));

      // Big numbers (count up once when they scroll into view)
      const stats = $('#stats');
      (H.stats || []).forEach((s) => {
        const box = el('div', 'stat');
        const num = el('strong', 'stat-n', fill(s.value));
        box.append(num, el('span', 'stat-l', s.label));
        stats.append(box);
        const end = parseInt(num.textContent, 10);
        if (!reduce && /^\d+$/.test(num.textContent) && end > 0) {
          num.textContent = '0';
          new IntersectionObserver((es, io) => {
            if (!es[0].isIntersecting) return;
            io.disconnect();
            const t0 = performance.now();
            (function run(t) {
              const p = Math.min(1, (t - t0) / 900);
              num.textContent = String(Math.round(end * (1 - Math.pow(1 - p, 3))));
              if (p < 1) requestAnimationFrame(run);
            })(t0);
          }, { threshold: 0.6 }).observe(box);
        }
      });

      // How a project moves
      if (H.stepsTitle) $('#stepsTitle').textContent = H.stepsTitle;
      (H.steps || []).forEach((s, i) => {
        const li = el('li', 'step');
        li.append(el('span', 'step-n', String(i + 1)), el('h3', '', s.title), el('p', '', s.text));
        $('#steps').append(li);
      });

      // Find your kind of video
      const chips = $('#findChips'), grid = $('#findGrid'), more = $('#findMore');
      function showFolder(f) {
        chips.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === f.id)));
        const all = PROJECTS.filter((p) => p.folder === f.id);
        const list = all.slice().sort((a, b) => (b.preview ? 1 : 0) - (a.preview ? 1 : 0)).slice(0, 3);
        grid.replaceChildren();
        buildCards(grid, list);
        more.href = `folder.html?f=${encodeURIComponent(f.id)}`;
        more.textContent = `Open ${f.title} (${all.length})`;
      }
      FOLDERS.forEach((f) => {
        const b = el('button', 'find-chip', f.title);
        b.type = 'button';
        b.dataset.id = f.id;
        b.addEventListener('click', () => showFolder(f));
        chips.append(b);
      });
      if (FOLDERS.length) showFolder(FOLDERS[0]);

      // Client words (hidden until you add some)
      const qs = H.testimonials || [];
      if (qs.length) {
        $('#quotes').hidden = false;
        let qi = 0;
        const showQ = () => {
          const q = qs[qi];
          $('#quoteText').textContent = `\u201C${q.quote}\u201D`;
          $('#quoteName').textContent = q.name || '';
          $('#quoteRole').textContent = q.role ? `, ${q.role}` : '';
        };
        $('#quotePrev').addEventListener('click', () => { qi = (qi - 1 + qs.length) % qs.length; showQ(); });
        $('#quoteNext').addEventListener('click', () => { qi = (qi + 1) % qs.length; showQ(); });
        if (qs.length < 2) document.querySelectorAll('#quotes .cyl-ctrl').forEach((x) => { x.hidden = true; });
        showQ();
      }

      // FAQ
      if (H.faqTitle) $('#faqTitle').textContent = H.faqTitle;
      (H.faq || []).forEach((f) => {
        const d = el('details', 'faq-item');
        d.append(el('summary', '', f.q), el('p', '', f.a));
        $('#faqList').append(d);
      });

      // Brief form: opens an email to you with the answers filled in
      if (H.briefTitle) $('#briefTitle').textContent = H.briefTitle;
      $('#briefText').textContent = H.briefText || '';
      $('#briefWhere').textContent = H.location || '';
      $('#briefReply').textContent = H.replyTime || '';
      const mail = $('#briefMail');
      mail.href = `mailto:${SITE.email}`;
      mail.textContent = SITE.email;
      $('#briefForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const f = e.target;
        const subject = f.subject.value.trim() || 'New video brief';
        const body = `Name: ${f.name.value}\nEmail: ${f.email.value}\n\n${f.concept.value}`;
        location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        $('#briefNote').textContent = `Your email app should open. If nothing happens, write to ${SITE.email}.`;
      });
    })();

    /* Scrolling tools strip: speeds up when you scroll */
    (function marquee() {
      const track = $('#marqueeTrack');
      const REPEAT = 6;
      for (let r = 0; r < REPEAT; r++) SITE.tools.forEach((t) => track.append(el('span', '', t)));
      if (reduce) return;

      let cycle = 0, x = 0, lastY = scrollY, vel = 0, onScreen = true;
      const measure = () => { cycle = track.scrollWidth / REPEAT; };
      measure();
      addEventListener('resize', measure);
      addEventListener('load', measure);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
      new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }).observe(track.parentElement);

      (function tick() {
        const dy = Math.abs(scrollY - lastY);
        lastY = scrollY;
        vel += (dy - vel) * 0.1;
        if (onScreen && cycle) {
          x -= 0.7 + Math.min(vel, 60) * 0.35;
          if (x <= -cycle) x += cycle;
          track.style.transform = `translate3d(${x}px,0,0)`;
        }
        requestAnimationFrame(tick);
      })();
    })();

    /* Opening animation. Slots are [x%, y%, width in vw, height/width, rotation].
       y is a % of the first-screen height. */
    const SLOTS_DESKTOP = [
      [14, 30, 16.3, 1.7, -6], [30, 68, 13.8, 1.4, 4], [50, 24, 12.5, 1.7, 3], [68, 70, 16.3, 1.0, -4],
      [86, 32, 15, 1.7, 5], [50, 80, 11.3, 1.5, -3], [8, 76, 11.3, 1.4, 6], [92, 78, 10.6, 1.5, -5]
    ];
    const SLOTS_MOBILE = [
      [28, 23, 40, 1.5, -5], [74, 36, 36, 1.5, 5], [30, 77, 38, 1.5, 4], [76, 84, 34, 1.0, -4]
    ];

    (async function runIntro() {
      const intro = $('#intro');
      const forced = /[?&]intro\b/.test(location.search);
      const seen = store('introSeen') === '1';
      if (reduce || (seen && !forced) || !SITE.introClips.length) {
        intro.remove();
        root.classList.add('site-ready');
        return;
      }

      intro.hidden = false;
      root.classList.add('intro-lock');
      const slots = matchMedia('(max-width: 700px)').matches ? SLOTS_MOBILE : SLOTS_DESKTOP;
      const clips = SITE.introClips.slice(0, slots.length);

      const stage = el('div', 'stage');
      intro.append(stage);
      const tiles = [];
      const vids = [];
      clips.forEach((src, i) => {
        const [x, y, w, ratio, rot] = slots[i];
        const tile = el('div', 'tile');
        tile.style.left = `${x}%`;
        tile.style.top = `${y}%`;
        tile.style.width = `${w}vw`;
        tile.style.aspectRatio = `1 / ${ratio}`;
        tile.dataset.rot = rot;
        const v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        v.src = src;
        tile.append(v);
        stage.append(tile);
        tiles.push(tile);
        vids.push(v);
      });

      const name = el('div', 'intro-name');
      splitLetters(name, SITE.name);
      name.removeAttribute('aria-label');
      stage.append(name);

      const skip = el('button', 'intro-skip', 'Skip intro');
      skip.type = 'button';
      stage.append(skip);
      skip.focus({ preventScroll: true });

      let skipped = false;
      let leaving = false;
      function leave(fast) {
        if (leaving) return;
        leaving = true;
        root.classList.add('site-ready');
        store('introSeen', '1');
        const wipe = intro.animate(
          [{ clipPath: 'inset(0 0 0 0)' }, { clipPath: 'inset(0 0 100% 0)' }],
          { duration: fast ? 350 : 850, easing: 'cubic-bezier(.77,0,.18,1)', fill: 'forwards' }
        );
        wipe.onfinish = () => {
          vids.forEach((v) => v.pause());
          intro.remove();
          root.classList.remove('intro-lock');
        };
      }
      skip.addEventListener('click', () => { skipped = true; leave(true); });

      // Start once the first few clips can play, but never wait more than 2 seconds
      const ready = vids.slice(0, 3).map((v) => new Promise((resolve) => {
        if (v.readyState >= 2) return resolve();
        v.addEventListener('loadeddata', resolve, { once: true });
        v.addEventListener('error', resolve, { once: true });
      }));
      await Promise.race([Promise.all(ready), wait(2000)]);

      for (let i = 0; i < tiles.length; i++) {
        if (skipped) return;
        const rot = Number(tiles[i].dataset.rot);
        tiles[i].animate(
          [
            { opacity: 0, transform: `translate(-50%, -50%) scale(.2) rotate(${rot - 30}deg)` },
            { opacity: 1, transform: `translate(-50%, -50%) scale(1) rotate(${rot}deg)` }
          ],
          { duration: 520, easing: 'cubic-bezier(.2,1.4,.3,1)', fill: 'forwards' }
        );
        vids[i].play().catch(() => {});
        await wait(280);
      }
      if (skipped) return;
      intro.classList.add('show-name');
      await wait(1400);
      leave(false);
    })();
  } else {
    root.classList.add('site-ready');
  }

  /* ======================= WORK (list of folders) ======================= */
  if (page === 'work') {
    const wrap = $('#folderGrid');
    $('#workCount').textContent = `${PROJECTS.length} videos in ${FOLDERS.length} folders. Open a folder to watch.`;
    FOLDERS.forEach((f, i) => {
      const n = PROJECTS.filter((p) => p.folder === f.id).length;
      const a = el('a', `folder-card tone-${(i % 3) + 1}`);
      a.href = `folder.html?f=${encodeURIComponent(f.id)}`;
      a.dataset.cursor = 'link';
      const media = el('span', 'folder-media');
      if (f.preview) {
        const v = document.createElement('video');
        v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
        v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
        v.dataset.src = f.preview;
        media.append(v);
        lazy.observe(a);
        let hover = false;
        const start = () => {
          hover = true;
          loadPreview(v);
          v.preload = 'auto';
          const go = () => { if (hover) v.play().catch(() => {}); };
          if (v.readyState < 3) v.addEventListener('canplay', go, { once: true });
          go();
        };
        const stop = () => { hover = false; stopPreview(v); };
        if (!touchMode) {
          ['pointerenter', 'mouseenter', 'focus'].forEach((ev) => a.addEventListener(ev, start));
          ['pointerleave', 'mouseleave', 'blur'].forEach((ev) => a.addEventListener(ev, stop));
        }
      } else {
        media.append(el('span', 'card-play'));
      }
      const text = el('span', 'folder-text');
      text.append(el('span', 'folder-count', `${n} ${n === 1 ? 'video' : 'videos'}`), el('span', 'folder-name', f.title), el('span', 'folder-blurb', f.blurb), el('span', 'folder-open', 'Open folder \u2192'));
      a.append(media, text);
      wrap.append(a);
    });
  }

  /* ======================= ONE FOLDER ======================= */
  if (page === 'folder') {
    const id = new URLSearchParams(location.search).get('f') || decodeURIComponent(location.hash.slice(1));
    const f = FOLDERS.find((x) => x.id === id) || FOLDERS[0];
    document.title = `${f.title}, ${SITE.name}`;
    $('#folderTitle').textContent = f.title;
    $('#folderBlurb').textContent = f.blurb;
    const list = PROJECTS.filter((p) => p.folder === f.id);
    const body = $('#folderBody');
    const sections = [...new Set(list.map((p) => p.section || ''))];
    sections.forEach((s) => {
      if (s) body.append(el('h2', 'section-title', s));
      const grid = el('div', 'grid');
      body.append(grid);
      buildCards(grid, list.filter((p) => (p.section || '') === s));
    });

    /* Share button: copies this folder's own link */
    const link = new URL(`folder.html?f=${encodeURIComponent(f.id)}`, location.href).href;
    const note = $('#shareNote');
    $('#shareBtn').addEventListener('click', async () => {
      let ok = false;
      try { await navigator.clipboard.writeText(link); ok = true; } catch (e) { /* try the older way */ }
      if (!ok) {
        const t = document.createElement('textarea');
        t.value = link; document.body.append(t); t.select();
        try { ok = document.execCommand('copy'); } catch (e) { /* ignore */ }
        t.remove();
      }
      if (!ok && navigator.share) { try { await navigator.share({ title: f.title, url: link }); return; } catch (e) { return; } }
      note.textContent = ok ? 'Link copied' : link;
      setTimeout(() => { note.textContent = ''; }, 3000);
    });
  }

  /* ======================= ABOUT ======================= */
  if (page === 'about') {
    $('#aboutLead').textContent = SITE.about;
    SITE.services.forEach((s) => {
      const li = el('li');
      li.append(el('h3', '', s.title), el('p', '', s.text));
      $('#services').append(li);
    });
    SITE.tools.forEach((t) => $('#toolList').append(el('li', '', t)));
  }

  /* ======================= CONTACT ======================= */
  if (page === 'contact') {
    const mail = $('#mail');
    mail.textContent = SITE.email;
    mail.href = `mailto:${SITE.email}`;
    SITE.socials.forEach((s) => {
      const li = el('li');
      const a = el('a', '', s.label);
      a.href = s.url;
      a.target = '_blank';
      a.rel = 'noopener';
      li.append(a);
      $('#socials').append(li);
    });

    const note = $('#copyNote');
    $('#copyMail').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(SITE.email);
        note.textContent = 'Email copied.';
      } catch (err) {
        // Some browsers block copying: select the address so it can be copied by hand
        const r = document.createRange();
        r.selectNodeContents(mail);
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
        note.textContent = 'Press Ctrl+C (or Cmd+C) to copy.';
      }
    });
  }
})();
