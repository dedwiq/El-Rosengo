/* =========================================================
   EL ROSENGO — interações do site
   ========================================================= */
(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const nav = document.getElementById('nav');
  const menuBtn = document.querySelector('.menu-btn');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header ao rolar ---------- */
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const closeMenu = () => {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menu');
  };
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    });
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
    document.addEventListener('click', (e) => {
      if (nav.classList.contains('open') && !e.target.closest('#nav') && !e.target.closest('.menu-btn')) closeMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menuBtn.focus(); }
    });
    window.addEventListener('resize', () => { if (window.innerWidth > 1040) closeMenu(); });
  }

  /* ---------- Link ativo na navegação ---------- */
  const navLinks = nav ? [...nav.querySelectorAll('a')] : [];
  const sections = [...document.querySelectorAll('main section[id]')];
  if ('IntersectionObserver' in window && navLinks.length) {
    const visibility = new Map();
    const spy = new IntersectionObserver((entries) => {
      for (const entry of entries) visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
      let bestId = null;
      let bestVal = 0;
      for (const [id, val] of visibility) if (val > bestVal) { bestId = id; bestVal = val; }
      navLinks.forEach((a) => a.classList.toggle('active', bestId !== null && a.getAttribute('href') === '#' + bestId));
    }, { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.15, 0.4, 0.75, 1] });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Revelação ao rolar ---------- */
  const reveals = [...document.querySelectorAll('.reveal')];
  if (!('IntersectionObserver' in window) || reduceMotion) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const revObs = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => revObs.observe(el));
  }

  /* ---------- O grito: som + textos flutuantes ---------- */
  let audioCtx = null;
  function mariachi() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const t0 = audioCtx.currentTime + 0.02;
      const master = audioCtx.createGain();
      master.gain.value = 0.42;
      master.connect(audioCtx.destination);
      const notes = [
        [392.00, 0.00, 0.16],
        [523.25, 0.17, 0.15],
        [659.25, 0.33, 0.15],
        [783.99, 0.50, 0.62]
      ];
      notes.forEach(([freq, offset, dur]) => {
        const start = t0 + offset;
        const env = audioCtx.createGain();
        env.gain.setValueAtTime(0.0001, start);
        env.gain.exponentialRampToValueAtTime(0.17, start + 0.025);
        env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        const filter = audioCtx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.Q.value = 1.1;
        filter.frequency.setValueAtTime(2300, start);
        filter.frequency.exponentialRampToValueAtTime(1250, start + dur);

        const o1 = audioCtx.createOscillator();
        o1.type = 'sawtooth';
        o1.frequency.value = freq;
        const o2 = audioCtx.createOscillator();
        o2.type = 'sawtooth';
        o2.frequency.value = freq;
        o2.detune.value = 9;

        if (dur > 0.3) {
          const lfo = audioCtx.createOscillator();
          lfo.frequency.value = 5.6;
          const lfoGain = audioCtx.createGain();
          lfoGain.gain.value = 7;
          lfo.connect(lfoGain);
          lfoGain.connect(o1.detune);
          lfoGain.connect(o2.detune);
          lfo.start(start + 0.12);
          lfo.stop(start + dur + 0.05);
        }

        o1.connect(filter);
        o2.connect(filter);
        filter.connect(env);
        env.connect(master);
        o1.start(start); o2.start(start);
        o1.stop(start + dur + 0.05); o2.stop(start + dur + 0.05);
      });
    } catch (err) { /* som é opcional */ }
  }

  const shoutTexts = ['¡EL ROSENGO!', '¡EL ROSENGO!', '¡EL!', '¡ROSENGO!'];
  const shoutColors = ['#ffb627', '#ff62c0', '#a6e22e', '#fff3da'];
  function spawnShout(x, y, count = 5) {
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'shout-float';
      el.textContent = shoutTexts[Math.floor(Math.random() * shoutTexts.length)];
      el.style.left = (x + (Math.random() - 0.5) * 130) + 'px';
      el.style.top = (y + (Math.random() - 0.5) * 60) + 'px';
      el.style.color = shoutColors[Math.floor(Math.random() * shoutColors.length)];
      el.style.setProperty('--dx', ((Math.random() - 0.5) * 190).toFixed(0) + 'px');
      el.style.setProperty('--rot', ((Math.random() - 0.5) * 18).toFixed(1) + 'deg');
      el.style.animationDelay = (Math.random() * 0.12).toFixed(2) + 's';
      document.body.appendChild(el);
      el.addEventListener('animationend', () => el.remove(), { once: true });
    }
  }

  const speech = document.querySelector('[data-speech]');
  document.querySelectorAll('[data-shout]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (!reduceMotion) mariachi();
      const r = btn.getBoundingClientRect();
      const x = e.detail ? e.clientX : r.left + r.width / 2;
      const y = e.detail ? e.clientY : r.top + r.height / 2;
      spawnShout(x, y, r.width > 380 ? 8 : 5);
      if (speech) {
        speech.classList.remove('pop');
        void speech.offsetWidth;
        speech.classList.add('pop');
      }
    });
  });

  /* ---------- O boné dimensional ---------- */
  const dimBtn = document.getElementById('dimensionBtn');
  const dimNote = document.getElementById('dimensionNote');
  const bone = document.getElementById('bone');
  const dimMessages = [
    'Dimensão alternativa aberta. El Rosengo recomenda não tirar o boné.',
    'Você está do outro lado agora. Reparou que tudo ficou mais rosa?',
    'O portal fechou. Ou foi o boné que piscou?'
  ];
  let dimIdx = 0;
  if (dimBtn && bone) {
    dimBtn.addEventListener('click', () => {
      const on = bone.classList.toggle('dimension');
      dimBtn.setAttribute('aria-pressed', String(on));
      dimBtn.innerHTML = on
        ? 'Voltar para o lado de cá <span aria-hidden="true">✦</span>'
        : 'Atravessar a dimensão <span aria-hidden="true">✦</span>';
      if (dimNote) {
        if (on) { dimNote.textContent = dimMessages[dimIdx % dimMessages.length]; dimIdx++; }
        else dimNote.textContent = 'De volta ao lado de cá. O boné continua no lugar.';
      }
    });
  }

  /* ---------- Mistérios ---------- */
  document.querySelectorAll('.mystery').forEach((m) => {
    m.addEventListener('click', () => {
      const open = m.classList.toggle('open');
      m.setAttribute('aria-expanded', String(open));
    });
  });

  /* ---------- Galeria / Lightbox ---------- */
  const items = [...document.querySelectorAll('.gallery-item')];
  const lightbox = document.getElementById('lightbox');
  if (items.length && lightbox) {
    const lbImg = lightbox.querySelector('.lb-img');
    const lbCap = lightbox.querySelector('.lb-cap');
    const lbClose = lightbox.querySelector('.lb-close');
    const lbPrev = lightbox.querySelector('.lb-prev');
    const lbNext = lightbox.querySelector('.lb-next');
    let current = 0;
    let lastFocus = null;

    const showItem = (i) => {
      current = (i + items.length) % items.length;
      const img = items[current].querySelector('img');
      lbImg.src = img.currentSrc || img.src;
      lbImg.alt = img.alt;
      lbCap.textContent = items[current].dataset.caption || img.alt;
    };
    const openLightbox = (i) => {
      lastFocus = document.activeElement;
      showItem(i);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lbClose.focus();
    };
    const closeLightbox = () => {
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    };

    items.forEach((btn, i) => btn.addEventListener('click', () => openLightbox(i)));
    lbClose.addEventListener('click', closeLightbox);
    lbPrev.addEventListener('click', () => showItem(current - 1));
    lbNext.addEventListener('click', () => showItem(current + 1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

    document.addEventListener('keydown', (e) => {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showItem(current - 1);
      else if (e.key === 'ArrowRight') showItem(current + 1);
      else if (e.key === 'Tab') {
        const focusables = [lbClose, lbPrev, lbNext];
        const idx = focusables.indexOf(document.activeElement);
        if (e.shiftKey && idx <= 0) { e.preventDefault(); focusables[focusables.length - 1].focus(); }
        else if (!e.shiftKey && idx === focusables.length - 1) { e.preventDefault(); focusables[0].focus(); }
      }
    });
  }

  /* ---------- Rádio do Rosengo (player oficial do Suno) ---------- */
  const radioTracks = [
    { id: 'e00d406b-9e05-4157-8241-e204c54daac3', title: 'Quem é El Rosengo Gajo?', genre: 'Ranchera folk mexicana', length: '4:35', cover: 'assets/trilha-quem-e.jpg' },
    { id: '991d8d9d-8a63-492d-99e0-96586a1b422f', title: 'EL ROSENGO — O Peso de Existir', genre: 'Balada pop clássica', length: '5:13', cover: 'assets/trilha-peso-existir.jpg' },
    { id: '4963417d-1804-42e5-ae24-cb1918743405', title: 'El Rosengo e Acerolito e o Boné Perdido', genre: 'Mariachi cinematográfico', length: '7:06', cover: 'assets/trilha-bone-perdido.jpg' }
  ];
  const radio = { track: 0, on: false };
  const trilhaSec = document.getElementById('trilha');
  const jukebox = document.getElementById('jukebox');
  const radioDock = document.getElementById('radioDock');
  const deckFrame = document.getElementById('deckFrame');
  const deckOff = document.getElementById('deckOff');
  const radioStatus = document.getElementById('radioStatus');
  const deckCover = document.getElementById('deckCover');
  const deckLabel = document.getElementById('deckLabel');
  const deckTitle = document.getElementById('deckTitle');
  const deckSub = document.getElementById('deckSub');
  const dockCover = document.getElementById('dockCover');
  const dockTitle = document.getElementById('dockTitle');
  const radioToggles = [...document.querySelectorAll('[data-radio-toggle]')];
  const trackPicks = [...document.querySelectorAll('[data-track-pick]')];
  const trackCards = [...document.querySelectorAll('[data-track-card]')];

  if (jukebox && deckFrame && radioTracks.length) {
    try {
      const saved = parseInt(window.localStorage.getItem('rosengo:faixa'), 10);
      if (Number.isInteger(saved) && saved >= 0 && saved < radioTracks.length) radio.track = saved;
    } catch (err) { /* armazenamento indisponível */ }

    const embedUrl = (t) => 'https://suno.com/embed/' + t.id + '?autoplay=1';

    const loadFrame = (force) => {
      const t = radioTracks[radio.track];
      const url = embedUrl(t);
      let frame = deckFrame.querySelector('iframe');
      if (!frame) {
        frame = document.createElement('iframe');
        frame.className = 'suno-frame';
        frame.setAttribute('allow', 'autoplay; encrypted-media; fullscreen');
        frame.setAttribute('allowfullscreen', '');
        frame.setAttribute('referrerpolicy', 'no-referrer-when-downgrade');
        deckFrame.appendChild(frame);
      }
      frame.title = 'Player do Suno: ' + t.title;
      if (force || frame.dataset.src !== url) {
        frame.dataset.src = url;
        frame.src = url;
      }
    };

    const removeFrame = () => {
      const frame = deckFrame.querySelector('iframe');
      if (!frame) return;
      frame.src = 'about:blank';
      frame.remove();
    };

    const renderRadio = () => {
      const t = radioTracks[radio.track];
      const on = radio.on;

      if (trilhaSec) trilhaSec.classList.toggle('radio-on', on);
      if (radioDock) radioDock.classList.toggle('radio-on', on);
      jukebox.dataset.state = on ? 'on' : 'off';

      deckFrame.hidden = !on;
      if (deckOff) deckOff.hidden = on;

      if (radioStatus) {
        radioStatus.textContent = on
          ? 'No ar: ' + t.title + ', pelo player oficial do Suno.'
          : 'Som desligado. O player do Suno carrega aqui quando você liga.';
      }
      if (deckCover) deckCover.src = t.cover;
      if (deckLabel) deckLabel.textContent = on ? 'Tocando agora' : 'Faixa selecionada';
      if (deckTitle) deckTitle.textContent = t.title;
      if (deckSub) deckSub.textContent = t.genre + ' · ' + t.length;
      if (dockCover) dockCover.src = t.cover;
      if (dockTitle) dockTitle.textContent = t.title;

      radioToggles.forEach((btn) => {
        const label = on ? btn.dataset.labelOn : btn.dataset.labelOff;
        btn.setAttribute('aria-pressed', String(on));
        btn.setAttribute('aria-label', on ? 'Desligar som' : 'Ligar som');
        const text = btn.querySelector('.toggle-label');
        if (text && label) text.textContent = label;
      });

      trackCards.forEach((card, i) => {
        const active = i === radio.track;
        card.classList.toggle('is-active', active);
        card.classList.toggle('is-playing', active && on);
        const pick = card.querySelector('[data-track-pick]');
        if (pick) pick.setAttribute('aria-pressed', String(active));
        const state = card.querySelector('[data-track-state]');
        if (state) state.textContent = active ? (on ? 'Tocando agora' : 'Selecionada') : 'Tocar faixa';
      });
    };

    const selectTrack = (index, play, force) => {
      radio.track = ((index % radioTracks.length) + radioTracks.length) % radioTracks.length;
      try { window.localStorage.setItem('rosengo:faixa', String(radio.track)); } catch (err) { /* ok */ }
      if (play) radio.on = true;
      if (radio.on) loadFrame(Boolean(force));
      renderRadio();
    };

    radioToggles.forEach((btn) => btn.addEventListener('click', () => {
      if (radio.on) {
        radio.on = false;
        removeFrame();
        renderRadio();
      } else {
        selectTrack(radio.track, true, false);
      }
    }));
    document.querySelectorAll('[data-radio-prev]').forEach((btn) => btn.addEventListener('click', () => selectTrack(radio.track - 1, radio.on, false)));
    document.querySelectorAll('[data-radio-next]').forEach((btn) => btn.addEventListener('click', () => selectTrack(radio.track + 1, radio.on, false)));
    trackPicks.forEach((btn) => btn.addEventListener('click', () => selectTrack(Number(btn.dataset.trackPick), true, true)));

    renderRadio();
  }
})();
