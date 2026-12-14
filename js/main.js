/* =========================================================
   Azfar Nabil bin Shahfian — Portfolio
   Shared script for all 5 pages.
   ========================================================= */
(() => {
  'use strict';

  // >>> Music player: the song file and the text shown on the player.
  const AUDIO_SRC = 'audio/stop-the-wedding.mp3';
  const TRACK_TITLE = "Stop The Wedding";
  const TRACK_ARTIST = 'The Mierul';
  const START_AT = 36; // where the song begins when you press play, in seconds (36 = 0:36)

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Top bar: current time zone + live clock ---------- */
  const clockTime = $('#clock-time');
  if (clockTime) {
    const tzEl = $('#clock-tz');
    const dateEl = $('#clock-date');
    let tz;
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone; } catch (e) { /* fall back to device default */ }
    const opts = tz ? { timeZone: tz } : {};
    const timeFmt = new Intl.DateTimeFormat(undefined, { ...opts, hour: 'numeric', minute: '2-digit', second: '2-digit' });
    const dateFmt = new Intl.DateTimeFormat(undefined, { ...opts, weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    const zoneFmt = new Intl.DateTimeFormat('en-US', { ...opts, timeZoneName: 'short' });

    const tickClock = () => {
      const now = new Date();
      clockTime.textContent = timeFmt.format(now);
      if (dateEl) dateEl.textContent = dateFmt.format(now);
      if (tzEl) {
        const abbr = zoneFmt.formatToParts(now).find((p) => p.type === 'timeZoneName');
        tzEl.textContent = (tz ? tz.replace(/_/g, ' ') : 'Local time') + (abbr ? ` (${abbr.value})` : '');
      }
    };
    tickClock();
    setInterval(tickClock, 1000);
  }

  /* ---------- Header shadow on scroll ---------- */
  const header = $('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile navigation ---------- */
  const toggle = $('.nav-toggle');
  const links = $('#nav-links');
  if (toggle && links) {
    const setOpen = (open) => {
      links.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('open')));
    links.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav')) setOpen(false);
    });
  }

  /* ---------- Photos: show a friendly note if a file is missing ---------- */
  $$('.photo img').forEach((img) => {
    const mark = () => img.closest('.photo')?.classList.add('missing');
    if (img.complete && img.naturalWidth === 0) mark();
    img.addEventListener('error', mark);
  });

  /* ---------- Reveal on scroll ---------- */
  const revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Typing effect (home page) ---------- */
  const typed = $('#typed');
  if (typed) {
    const words = ['Web Developer', 'Python Programmer', 'PHP Enthusiast', 'Problem Solver'];
    if (reduceMotion) {
      typed.textContent = words[0];
    } else {
      typed.classList.add('cursor');
      let w = 0, c = 0, deleting = false;
      const tick = () => {
        const word = words[w];
        c += deleting ? -1 : 1;
        typed.textContent = word.slice(0, c);
        let delay = deleting ? 45 : 95;
        if (!deleting && c === word.length) { deleting = true; delay = 1500; }
        else if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 350; }
        setTimeout(tick, delay);
      };
      tick();
    }
  }

  /* ---------- Gallery video fallback ---------- */
  const video = $('#flowerVideo');
  if (video) {
    const fallback = $('.video-fallback');
    const showFallback = () => {
      if (fallback) fallback.hidden = false;
      video.removeAttribute('controls');
    };
    const src = $('source', video);
    if (src) src.addEventListener('error', showFallback);
    video.addEventListener('error', showFallback);
    // Covers the case where the error fired before this script ran.
    window.addEventListener('load', () => {
      if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) showFallback();
    });
  }

  /* ---------- Photo lightbox (Gallery, Achievement and Hobby) ---------- */
  const shots = $$('.gallery img, .hobby-media img');
  if (shots.length) {
    const lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.hidden = true;
    lb.setAttribute('role', 'dialog');
    lb.setAttribute('aria-modal', 'true');
    lb.setAttribute('aria-label', 'Photo viewer');
    lb.innerHTML =
      '<button class="lb-close" type="button" aria-label="Close">&times;</button>' +
      '<button class="lb-prev" type="button" aria-label="Previous photo">&#10094;</button>' +
      '<img alt="">' +
      '<button class="lb-next" type="button" aria-label="Next photo">&#10095;</button>' +
      '<p class="lb-cap"></p>';
    document.body.appendChild(lb);

    const lbImg = $('img', lb);
    const lbCap = $('.lb-cap', lb);
    let index = 0;
    let lastFocus = null;

    const show = (i) => {
      index = (i + shots.length) % shots.length;
      lbImg.src = shots[index].currentSrc || shots[index].src;
      lbImg.alt = shots[index].alt;
      lbCap.textContent = `${index + 1} / ${shots.length}`;
    };
    const open = (i) => {
      lastFocus = document.activeElement;
      show(i);
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      $('.lb-close', lb).focus();
    };
    const close = () => {
      lb.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus) lastFocus.focus();
    };

    shots.forEach((img, i) => {
      const fig = img.closest('figure') || img; // hobby cards have no <figure>
      fig.tabIndex = 0;
      fig.setAttribute('role', 'button');
      fig.setAttribute('aria-label', `Open photo ${i + 1} larger`);
      fig.addEventListener('click', () => open(i));
      fig.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i); }
      });
    });

    $('.lb-close', lb).addEventListener('click', close);
    $('.lb-prev', lb).addEventListener('click', () => show(index - 1));
    $('.lb-next', lb).addEventListener('click', () => show(index + 1));
    lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
    document.addEventListener('keydown', (e) => {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') show(index - 1);
      if (e.key === 'ArrowRight') show(index + 1);
    });
  }

  /* ---------- Music player (floating; remembers its place between pages) ---------- */
  const STORE = 'portfolio-player-v2'; // v2: forget positions saved before START_AT existed
  const readState = () => {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  };
  const writeState = (patch) => {
    try { localStorage.setItem(STORE, JSON.stringify({ ...readState(), ...patch })); } catch (e) { /* storage blocked */ }
  };

  const ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',
    vol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M14 3.23v2.06a7 7 0 0 1 0 13.42v2.06A9 9 0 0 0 14 3.23z"/><path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v8.05A4.5 4.5 0 0 0 16.5 12z"/></svg>',
    mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="m15.3 9.3 1.4-1.4 2.3 2.3 2.3-2.3 1.4 1.4-2.3 2.3 2.3 2.3-1.4 1.4-2.3-2.3-2.3 2.3-1.4-1.4 2.3-2.3z"/></svg>',
    loop: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>',
    down: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.4 8.6 12 13.2l4.6-4.6L18 10l-6 6-6-6z"/></svg>',
  };

  const initPlayer = () => {
    const root = document.createElement('section');
    root.className = 'music-player';
    root.setAttribute('aria-label', 'Music player');
    root.innerHTML =
      '<div class="mp-top">' +
        '<button class="mp-disc" type="button" aria-label="Expand player"></button>' +
        '<div class="mp-meta"><strong class="mp-title"></strong><span class="mp-artist"></span></div>' +
        `<button class="mp-btn mp-min" type="button" aria-label="Minimize player">${ICON.down}</button>` +
      '</div>' +
      '<div class="mp-row">' +
        `<button class="mp-play" type="button" aria-label="Play">${ICON.play}</button>` +
        '<input class="mp-seek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Seek" disabled>' +
        '<span class="mp-time"><span class="mp-cur">0:00</span> / <span class="mp-dur">0:00</span></span>' +
      '</div>' +
      '<div class="mp-row mp-vol-row">' +
        `<button class="mp-btn mp-mute" type="button" aria-label="Mute">${ICON.vol}</button>` +
        '<input class="mp-vol" type="range" min="0" max="1" step="0.01" value="0.7" aria-label="Volume">' +
        `<button class="mp-loop" type="button" aria-pressed="false">${ICON.loop}Loop</button>` +
      '</div>';
    document.body.appendChild(root);

    const q = (sel) => $(sel, root);
    const playBtn = q('.mp-play'), seek = q('.mp-seek'), vol = q('.mp-vol');
    const cur = q('.mp-cur'), dur = q('.mp-dur');
    const muteBtn = q('.mp-mute'), loopBtn = q('.mp-loop'), minBtn = q('.mp-min'), disc = q('.mp-disc');
    const artistEl = q('.mp-artist');
    q('.mp-title').textContent = TRACK_TITLE;
    artistEl.textContent = TRACK_ARTIST;

    const fmt = (s) => {
      if (!isFinite(s)) return '0:00';
      return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
    };
    const fill = (el) => el.style.setProperty('--fill', `${(Number(el.value) / (Number(el.max) || 1)) * 100}%`);
    const showTime = () => {
      cur.textContent = fmt(audio.currentTime);
      dur.textContent = fmt(audio.duration);
      seek.value = audio.currentTime;
      fill(seek);
    };

    const audio = new Audio();
    audio.preload = 'metadata';

    /* restore the visitor's last settings */
    const saved = readState();
    audio.volume = typeof saved.volume === 'number' ? saved.volume : 0.7;
    audio.muted = !!saved.muted;
    audio.loop = !!saved.loop;
    loopBtn.setAttribute('aria-pressed', String(audio.loop));

    const syncVolume = () => {
      const silent = audio.muted || audio.volume === 0;
      vol.value = audio.muted ? 0 : audio.volume;
      fill(vol);
      muteBtn.innerHTML = silent ? ICON.mute : ICON.vol;
      muteBtn.setAttribute('aria-label', silent ? 'Unmute' : 'Mute');
    };
    syncVolume();

    /* collapsed / expanded */
    const setCollapsed = (collapsed, persist = true) => {
      root.classList.toggle('collapsed', collapsed);
      document.body.classList.toggle('player-open', !collapsed);
      disc.tabIndex = collapsed ? 0 : -1;
      disc.setAttribute('aria-hidden', String(!collapsed));
      if (persist) writeState({ collapsed });
    };
    setCollapsed(
      typeof saved.collapsed === 'boolean' ? saved.collapsed : window.matchMedia('(max-width: 600px)').matches,
      false
    );
    minBtn.addEventListener('click', () => setCollapsed(true));
    disc.addEventListener('click', () => { if (root.classList.contains('collapsed')) setCollapsed(false); });

    /* play / pause */
    const setPlayingUI = (playing) => {
      root.classList.toggle('playing', playing);
      playBtn.innerHTML = playing ? ICON.pause : ICON.play;
      playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    };
    playBtn.addEventListener('click', () => {
      if (audio.paused) {
        audio.play().catch(() => writeState({ playing: false }));
      } else {
        audio.pause();
      }
      writeState({ playing: !audio.paused, time: audio.currentTime });
    });
    audio.addEventListener('play', () => { setPlayingUI(true); artistEl.textContent = TRACK_ARTIST; });
    audio.addEventListener('pause', () => setPlayingUI(false));
    audio.addEventListener('ended', () => {
      audio.currentTime = START_AT; // the next press of play starts at the same spot
      writeState({ time: 0, playing: false });
    });

    /* progress */
    let lastSave = 0;
    audio.addEventListener('timeupdate', () => {
      showTime();
      const now = Date.now();
      if (now - lastSave > 1000) {
        lastSave = now;
        writeState({ time: audio.currentTime, playing: !audio.paused });
      }
    });
    seek.addEventListener('input', () => {
      audio.currentTime = Number(seek.value);
      showTime();
    });
    window.addEventListener('pagehide', () => {
      writeState({ time: audio.currentTime, playing: !audio.paused && !audio.ended });
    });

    /* volume / mute / loop */
    vol.addEventListener('input', () => {
      audio.muted = false;
      audio.volume = Number(vol.value);
      writeState({ volume: audio.volume, muted: false });
    });
    audio.addEventListener('volumechange', syncVolume);
    muteBtn.addEventListener('click', () => {
      audio.muted = !audio.muted;
      if (!audio.muted && audio.volume === 0) audio.volume = 0.5;
      writeState({ volume: audio.volume, muted: audio.muted });
    });
    loopBtn.addEventListener('click', () => {
      audio.loop = !audio.loop;
      loopBtn.setAttribute('aria-pressed', String(audio.loop));
      writeState({ loop: audio.loop });
    });

    /* load the song, then carry on where the visitor left off */
    audio.addEventListener('loadedmetadata', () => {
      seek.max = audio.duration;
      seek.disabled = false;
      const t = Number(saved.time) || 0;
      // carry on where the visitor left off; otherwise begin at START_AT
      audio.currentTime = t > 0 && t < audio.duration - 1 ? t : Math.min(START_AT, audio.duration);
      showTime();
      if (saved.playing) {
        audio.play().catch(() => {
          // The browser blocked autoplay on this page; wait for a click.
          artistEl.textContent = `${TRACK_ARTIST} · press play to continue`;
        });
      }
    });
    audio.addEventListener('error', () => {
      root.classList.add('error');
      artistEl.textContent = `Audio file not found: ${AUDIO_SRC}`;
      playBtn.disabled = true;
      seek.disabled = true;
    });
    audio.src = AUDIO_SRC;
  };
  initPlayer();

  /* ---------- Home page: floating "Untukmu maniez" photos ---------- */
  const loveLayer = $('#loveLayer');
  if (loveLayer) {
    const small = window.matchMedia('(max-width: 600px)').matches;
    const count = 3; // how many photos float at once
    for (let i = 0; i < count; i++) {
      const size = small ? 110 : 150; // photo width in px
      const rise = 30; // seconds to cross the screen (bigger = slower)
      const spot = (i + 0.5) / count; // starting height (same speed keeps them apart)
      const love = document.createElement('div');
      love.className = 'love';
      // left edge, then right edge, so the middle of the page stays clear
      love.style.cssText =
        `--s:${size}px; --x:${i % 2 ? 0.98 : 0.02}; --y:${spot}; --t:${rise}s; --d:${-spot * rise}s`;
      love.innerHTML = '<div class="love-photo"></div>';
      loveLayer.appendChild(love);
    }
  }

  /* ---------- Before / after card stack: click (or Enter / Space) to switch ---------- */
  const deck = $('.deck');
  if (deck) {
    deck.addEventListener('click', () => {
      $$('.deck-card', deck).forEach((card) => {
        const front = card.classList.toggle('is-front');
        card.classList.toggle('is-back', !front);
      });
      const top = $('.deck-card.is-front', deck).dataset.name;
      const under = $('.deck-card.is-back', deck).dataset.name;
      deck.setAttribute('aria-label', `${top} photo on top. Switch to the ${under} photo`);
    });
  }
})();
