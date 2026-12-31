/* A Little Garden Called 2027. Behaviour for this page only.
   Shared behaviour (mobile menu, scroll reveals, soft page transitions) is in main.js.
   Everything here is drawn with SVG or generated with the Web Audio API: no images, no audio files, no libraries. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var small = window.matchMedia && window.matchMedia('(max-width: 600px)').matches;

  // ---------- Hand-drawn SVG flowers ----------
  function ring(n, cx, cy, dist, rx, ry, fill) {
    var out = '';
    for (var i = 0; i < n; i++) {
      out += '<ellipse cx="' + cx + '" cy="' + (cy - dist) + '" rx="' + rx + '" ry="' + ry +
        '" fill="' + fill + '" transform="rotate(' + (i * 360 / n) + ' ' + cx + ' ' + cy + ')"/>';
    }
    return out;
  }
  function dot(cx, cy, r, fill) {
    return '<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + r + '" fill="' + fill + '"/>';
  }

  var SHAPES = {
    sunflower: function () {
      return ring(14, 50, 50, 28, 8, 17, '#ffd25c') + ring(14, 50, 50, 20, 5, 9, '#ffe48a') +
        dot(50, 50, 17, '#8b5a2b') + dot(50, 50, 11, '#5c3a1e');
    },
    daisy: function () {
      return ring(14, 50, 50, 24, 6.5, 15, '#ffffff') + dot(50, 50, 9, '#ffd54f');
    },
    rose: function () {
      return dot(50, 50, 44, '#e98aa8') + dot(50, 50, 34, '#f3a9c0') + dot(50, 50, 25, '#e27497') +
        dot(50, 50, 16, '#f7c3d3') +
        '<path d="M50 50 m-6 0 a6 6 0 1 1 12 0 a10 10 0 1 1 -20 0 a14 14 0 1 1 28 0" fill="none" stroke="#c55d81" stroke-width="2.2" stroke-linecap="round"/>';
    },
    tulip: function () {
      return '<path d="M50 70 L50 98" stroke="#7fa37a" stroke-width="4" stroke-linecap="round"/>' +
        '<path d="M50 84 Q34 80 30 66 Q44 68 50 84 Z" fill="#a8cb94"/>' +
        '<path d="M30 18 Q26 55 50 70 Q74 55 70 18 L60 34 L50 16 L40 34 Z" fill="#f49bb0"/>' +
        '<path d="M42 30 Q40 50 50 62" fill="none" stroke="#fbd0dc" stroke-width="3" stroke-linecap="round"/>';
    },
    lavender: function () {
      var out = '<path d="M50 96 L50 22" stroke="#7fa37a" stroke-width="2.5"/>';
      for (var i = 0; i < 9; i++) {
        var x = i % 2 ? 44 : 56;
        out += '<ellipse cx="' + x + '" cy="' + (24 + i * 8) + '" rx="6" ry="4.5" fill="' + (i % 3 ? '#b9a3ec' : '#9a7fd6') + '"/>';
      }
      return out;
    },
    cherry: function () {
      var out = ring(5, 50, 50, 22, 13, 12, '#ffc7da') + dot(50, 50, 7, '#e8789c');
      for (var i = 0; i < 5; i++) {
        var a = (i * 72 - 90) * Math.PI / 180;
        out += dot(50 + 10 * Math.cos(a), 50 + 10 * Math.sin(a), 1.8, '#f9e7a0');
      }
      return out;
    },
    hydrangea: function () {
      var out = '';
      for (var r = 0; r < 3; r++) {
        for (var c = 0; c < 3; c++) {
          out += dot(28 + c * 22, 28 + r * 22, 13, '#8fbff0') + dot(28 + c * 22, 28 + r * 22, 3.5, '#e4f1fd');
        }
      }
      return out;
    }
  };

  function flowerSVG(name) {
    var shape = SHAPES[name] ? SHAPES[name]() : '';
    return '<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">' + shape + '</svg>';
  }
  window.nyFlowerSVG = flowerSVG; // reused by the memory section (memory.js)

  function butterflySVG(color, accent) {
    var wing = function (c, a) {
      return '<g class="wing"><ellipse cx="17" cy="17" rx="15" ry="13" fill="' + c + '" opacity=".92"/>' +
        '<ellipse cx="16" cy="32" rx="9" ry="7" fill="' + a + '" opacity=".85"/>' +
        '<circle cx="17" cy="16" r="3" fill="#fff" opacity=".7"/></g>';
    };
    return '<svg viewBox="0 0 60 46" aria-hidden="true" focusable="false">' +
      '<g>' + wing(color, accent) + '</g>' +
      '<g transform="translate(60 0) scale(-1 1)">' + wing(color, accent) + '</g>' +
      '<rect x="28.5" y="10" width="3" height="28" rx="1.5" fill="#7a5c78"/></svg>';
  }

  // Fill every element that asks for a flower
  document.querySelectorAll('[data-flower]').forEach(function (el) {
    el.innerHTML = flowerSVG(el.getAttribute('data-flower'));
  });

  // ---------- Welcome: petals, sparkles, butterflies ----------
  function rnd(a, b) { return a + Math.random() * (b - a); }

  var welcome = document.getElementById('welcome');
  var petalHost = document.getElementById('petals');
  var sparkHost = document.getElementById('sparkles');
  var flyHost = document.getElementById('butterflies-welcome');
  var petalColors = ['#ffd6e7', '#f7b3cf', '#fff0b8', '#d9c7f7', '#ffffff', '#c9e6f7'];
  var sparkColors = ['#fffdf0', '#ffe9a6', '#f9cfe2', '#d9c7f7', '#cbeaff'];

  if (!reduce && petalHost) {
    var petalCount = small ? 60 : 115;
    for (var p = 0; p < petalCount; p++) {
      var pe = document.createElement('span');
      pe.className = 'petal';
      pe.style.setProperty('--x', rnd(0, 100).toFixed(1) + '%');
      pe.style.setProperty('--w', rnd(8, 18).toFixed(1) + 'px');
      pe.style.setProperty('--c', petalColors[p % petalColors.length]);
      pe.style.setProperty('--dur', rnd(9, 18).toFixed(1) + 's');
      pe.style.setProperty('--delay', (-rnd(0, 18)).toFixed(1) + 's');
      pe.style.setProperty('--sway', rnd(-70, 70).toFixed(0) + 'px');
      petalHost.appendChild(pe);
    }
  }
  if (!reduce && sparkHost) {
    for (var s = 0; s < (small ? 28 : 50); s++) {
      var sp = document.createElement('span');
      sp.className = 'spark';
      sp.style.setProperty('--x', rnd(0, 100).toFixed(1) + '%');
      sp.style.setProperty('--y', rnd(0, 100).toFixed(1) + '%');
      sp.style.setProperty('--s', rnd(2, 5).toFixed(1) + 'px');
      sp.style.setProperty('--c', sparkColors[s % sparkColors.length]);
      sp.style.setProperty('--dur', rnd(2.5, 5).toFixed(1) + 's');
      sp.style.setProperty('--delay', (-rnd(0, 5)).toFixed(1) + 's');
      sparkHost.appendChild(sp);
    }
  }
  function makeButterflies(host, count, top, left, span) {
    if (!host) return;
    var hues = [['#f7a8c8', '#f2c4dc'], ['#c9b3f0', '#e4d9fb'], ['#ffe27a', '#fff3b8'], ['#9fd3f0', '#d4ecfb']];
    for (var i = 0; i < count; i++) {
      var b = document.createElement('span');
      b.className = 'bfly';
      b.style.setProperty('--x', (left + rnd(0, span)).toFixed(1) + '%');
      b.style.setProperty('--y', (top + rnd(0, 30)).toFixed(1) + '%');
      b.style.setProperty('--w', rnd(30, 44).toFixed(0) + 'px');
      b.style.setProperty('--dur', rnd(14, 24).toFixed(1) + 's');
      b.style.setProperty('--delay', (-rnd(0, 20)).toFixed(1) + 's');
      var h = hues[i % hues.length];
      b.innerHTML = butterflySVG(h[0], h[1]);
      host.appendChild(b);
    }
  }
  if (!reduce) {
    makeButterflies(flyHost, 5, 10, 6, 70);
    makeButterflies(document.getElementById('butterflies-finale'), 3, 10, 10, 70);
  }

  // ---------- Welcome entrance ----------
  var heroCard = document.getElementById('hero-card');
  var enterBtn = document.getElementById('enter');
  window.setTimeout(function () { if (heroCard) heroCard.classList.add('go'); }, 350);

  if (enterBtn && welcome) {
    enterBtn.addEventListener('click', function () {
      welcome.classList.add('leave');
      window.setTimeout(function () {
        welcome.hidden = true;
        window.scrollTo(0, 0);
        var sky = document.getElementById('sky-title');
        if (sky) sky.setAttribute('tabindex', '-1');
        if (sky) sky.focus({ preventScroll: true });
      }, reduce ? 0 : 1100);
    });
  }

  // ---------- Section 2: wishes that open when tapped ----------
  document.querySelectorAll('.bloom-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var body = document.getElementById(btn.getAttribute('aria-controls'));
      var wasOpen = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!wasOpen));
      if (body) body.hidden = wasOpen;
      var hint = btn.querySelector('.hint');
      if (hint) hint.textContent = wasOpen ? 'tap to open' : 'tap to fold';
      var card = btn.closest('.wish');
      if (card) card.classList.toggle('open', !wasOpen);
    });
  });

  // ---------- Section 3: flowers with meanings ----------
  var NOTES = {
    sunflower: ['Sunflower · happiness',
      'Sunflowers turn toward the light all day, and you have a way of finding the good in everything. I wish you a year that keeps turning your face toward warm, happy things.'],
    daisy: ['White daisy · innocence and peace',
      'White daisies are simple and honest, just like the way you talk to me. I hope 2027 feels that uncomplicated and that peaceful for you.'],
    rose: ['Pink rose · affection',
      'Pink roses are for love and fondness. Whenever I think of you, something soft and warm settles in my chest, and I wish you that feeling all year long.'],
    tulip: ['Tulip · new beginnings',
      'Tulips open up when a new season arrives. I hope the new year hands you a fresh start in whatever you have been quietly waiting to begin.'],
    lavender: ['Lavender · calmness',
      'Lavender is the scent of slow evenings. I wish you calm mornings, quiet nights, and a few moments where nothing needs fixing and nothing needs proving.'],
    cherry: ['Cherry blossom · beautiful moments',
      'Cherry blossoms only stay for a little while, which is why they feel so precious. I wish you moments like that, brief and beautiful, that you keep forever anyway.'],
    hydrangea: ['Blue hydrangea · gratitude',
      'Blue hydrangeas are for gratitude and heartfelt thanks. Thank you for being such a big part of my world. I hope you feel how much that means, every single day this year.']
  };
  var fnTitle = document.getElementById('fn-title');
  var fnText = document.getElementById('fn-text');
  document.querySelectorAll('.flower-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-key');
      document.querySelectorAll('.flower-btn').forEach(function (other) {
        other.setAttribute('aria-pressed', String(other === btn));
      });
      if (!NOTES[key] || !fnTitle || !fnText) return;
      fnTitle.textContent = NOTES[key][0];
      fnText.textContent = NOTES[key][1];
      fnText.classList.remove('show');
      void fnText.offsetWidth; // restart the fade-in
      fnText.classList.add('show');
    });
  });

  // ---------- Section 4: letter ----------
  var envelope = document.getElementById('envelope');
  var sheet = document.getElementById('letter-sheet');
  if (envelope && sheet) {
    envelope.addEventListener('click', function () {
      if (envelope.classList.contains('open')) return;
      envelope.classList.add('open');
      envelope.setAttribute('aria-expanded', 'true');
      window.setTimeout(function () { envelope.classList.add('gone'); }, reduce ? 0 : 950);
      window.setTimeout(function () {
        envelope.hidden = true;
        sheet.hidden = false;
        sheet.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }, reduce ? 0 : 1350);
    });
  }

  var pages = Array.prototype.slice.call(document.querySelectorAll('.lp-page'));
  var prevBtn = document.getElementById('lp-prev');
  var nextBtn = document.getElementById('lp-next');
  var countEl = document.getElementById('lp-count');
  var pageIndex = 0;

  function showPage(n, dir) {
    if (n < 0 || n >= pages.length) return;
    pages.forEach(function (p) { p.classList.remove('on', 'back'); });
    var page = pages[n];
    page.classList.add('on');
    if (dir < 0) page.classList.add('back');
    pageIndex = n;
    if (countEl) countEl.textContent = 'page ' + (n + 1) + ' of ' + pages.length;
    if (prevBtn) prevBtn.disabled = n === 0;
    if (nextBtn) nextBtn.disabled = n === pages.length - 1;
  }
  if (prevBtn) prevBtn.addEventListener('click', function () { showPage(pageIndex - 1, -1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { showPage(pageIndex + 1, 1); });
  if (pages.length) showPage(0, 1);

  // ---------- Section 5: gentle garden sounds (generated, off until she turns them on) ----------
  var audio = null;        // { ctx, master }
  var running = false;
  var chirpTimer = null;
  var toggles = Array.prototype.slice.call(document.querySelectorAll('[data-sound-toggle]'));

  function paintToggles() {
    toggles.forEach(function (t) {
      t.setAttribute('aria-pressed', String(running));
      t.textContent = running ? 'Garden sounds: on' : 'Garden sounds: off';
    });
  }

  function buildAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    var ctx = new AC();
    var master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    // Six seconds of soft brown noise, looped. Used for breeze and waves.
    var len = ctx.sampleRate * 6;
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.5;
    }
    var src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    // Waves: low, slowly swelling
    var waveFilter = ctx.createBiquadFilter();
    waveFilter.type = 'lowpass';
    waveFilter.frequency.value = 520;
    var waveGain = ctx.createGain();
    waveGain.gain.value = 0.42;
    var waveLfo = ctx.createOscillator();
    waveLfo.frequency.value = 0.08;
    var waveLfoGain = ctx.createGain();
    waveLfoGain.gain.value = 0.3;
    waveLfo.connect(waveLfoGain);
    waveLfoGain.connect(waveGain.gain);

    // Breeze: airy band that drifts slowly
    var breezeFilter = ctx.createBiquadFilter();
    breezeFilter.type = 'bandpass';
    breezeFilter.Q.value = 0.7;
    breezeFilter.frequency.value = 900;
    var breezeGain = ctx.createGain();
    breezeGain.gain.value = 0.1;
    var breezeLfo = ctx.createOscillator();
    breezeLfo.frequency.value = 0.05;
    var breezeLfoGain = ctx.createGain();
    breezeLfoGain.gain.value = 450;
    breezeLfo.connect(breezeLfoGain);
    breezeLfoGain.connect(breezeFilter.frequency);

    src.connect(waveFilter); waveFilter.connect(waveGain); waveGain.connect(master);
    src.connect(breezeFilter); breezeFilter.connect(breezeGain); breezeGain.connect(master);

    src.start();
    waveLfo.start();
    breezeLfo.start();
    return { ctx: ctx, master: master };
  }

  function playChirp(when) {
    var ctx = audio.ctx;
    var osc = ctx.createOscillator();
    var g = ctx.createGain();
    var f0 = 2200 + Math.random() * 1400;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f0, when);
    osc.frequency.exponentialRampToValueAtTime(f0 * (1.2 + Math.random() * 0.4), when + 0.08);
    osc.frequency.exponentialRampToValueAtTime(f0 * 0.9, when + 0.16);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(0.045, when + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.2);
    osc.connect(g);
    g.connect(audio.master);
    osc.start(when);
    osc.stop(when + 0.22);
  }

  function scheduleBirds() {
    if (!running || !audio) return;
    var now = audio.ctx.currentTime;
    var n = 1 + Math.floor(Math.random() * 3);
    for (var j = 0; j < n; j++) {
      playChirp(now + j * rnd(0.18, 0.3));
    }
    chirpTimer = window.setTimeout(scheduleBirds, rnd(1800, 5600));
  }

  function startSound() {
    if (!audio) audio = buildAudio();
    if (!audio) {
      toggles.forEach(function (t) { t.textContent = 'Sound not supported here'; t.disabled = true; });
      return;
    }
    audio.ctx.resume();
    var now = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(now);
    audio.master.gain.setValueAtTime(audio.master.gain.value, now);
    audio.master.gain.linearRampToValueAtTime(0.22, now + 2.5);
    running = true;
    paintToggles();
    scheduleBirds();
  }

  function stopSound() {
    running = false;
    window.clearTimeout(chirpTimer);
    if (audio) {
      var now = audio.ctx.currentTime;
      audio.master.gain.cancelScheduledValues(now);
      audio.master.gain.setValueAtTime(audio.master.gain.value, now);
      audio.master.gain.linearRampToValueAtTime(0, now + 0.8);
    }
    paintToggles();
  }

  toggles.forEach(function (t) {
    t.addEventListener('click', function () {
      if (running) stopSound(); else startSound();
    });
  });
  paintToggles();

  // Pause sound and birds when the tab is hidden, resume when it returns
  document.addEventListener('visibilitychange', function () {
    if (!audio) return;
    if (document.hidden) {
      window.clearTimeout(chirpTimer);
      audio.ctx.suspend();
    } else if (running) {
      audio.ctx.resume();
      scheduleBirds();
    }
  });

  // ---------- Section 6: the memory jar ----------
  var JAR_WISHES = [
    "A coffee that tastes exactly the way you want it, on a day you didn't think you'd need one.",
    "A sky so pink at sunset that you stop mid-sentence just to look at it.",
    "A message from someone who makes you feel like the best version of yourself.",
    "A new song that becomes your whole personality for one month.",
    "A morning where you wake up before the alarm, strangely excited about everything.",
    "A stranger who helps you at exactly the right moment, and asks for nothing back.",
    "A monsoon evening with the smell of wet earth and something sizzling in the kitchen.",
    "A plan you never made that turns into your favourite day of the year.",
    "A moment where you realise you've outgrown a fear you used to carry everywhere.",
    "A book you can't put down, even after you promise yourself just one more chapter.",
    "A little money left over for the thing you've been quietly wanting for ages.",
    "A dance in the kitchen with nobody watching, just because the song came on.",
    "A compliment you don't expect and remember for years.",
    "A gentle reminder that you don't have to be perfect to be loved.",
    "A late-night drive on empty roads with the perfect music playing.",
    "A tiny win at work that nobody else notices but you feel in your chest.",
    "A photo from this year that makes you smile every time you open it.",
    "A bad day that turns around because of one completely unexpected laugh.",
    "A recipe you finally get right after three failed tries.",
    "A quiet afternoon with nothing on your list and no reason to hurry.",
    "A message from an old friend who remembers something small you said years ago.",
    "A new place that feels like home the moment you walk through the door.",
    "A sunrise you wake up early for and don't regret for a single second.",
    "A lesson you learn the easy way, for once in your life.",
    "A surprise gift that proves someone was thinking of you.",
    "A bit more patience with yourself on the days you need it most.",
    "A new hobby that gives you a reason to get up and try something new.",
    "A cup of tea shared with someone you can be completely silly around.",
    "A reason to dress up, even if the only one admiring you is you.",
    "A year that ends with you thinking, I'm so glad I kept going."
  ];
  var jar = document.getElementById('jar');
  var jarText = document.getElementById('jar-text');
  var jarInner = document.getElementById('jar-inner');
  var jarColors = ['#ffb3d1', '#fff0a0', '#bfe6ff', '#d7c4ff', '#c9f2d6', '#ffd8b0'];

  if (jarInner) {
    var starCount = small ? 30 : 42;
    for (var k = 0; k < starCount; k++) {
      var st = document.createElement('span');
      st.className = 'jar-star';
      st.style.setProperty('--x', rnd(8, 84).toFixed(1) + '%');
      st.style.setProperty('--y', rnd(10, 88).toFixed(1) + '%');
      st.style.setProperty('--s', rnd(9, 18).toFixed(0) + 'px');
      st.style.setProperty('--c', jarColors[k % jarColors.length]);
      st.style.setProperty('--dur', rnd(2.4, 4.8).toFixed(1) + 's');
      st.style.setProperty('--delay', (-rnd(0, 4)).toFixed(1) + 's');
      jarInner.appendChild(st);
    }
  }

  // Shuffled bag so every wish appears once before any repeats
  var bag = [];
  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = list[i]; list[i] = list[j]; list[j] = t;
    }
    return list;
  }
  function nextJarWish() {
    if (!bag.length) bag = shuffle(JAR_WISHES.slice());
    return bag.pop();
  }

  if (jar && jarText) {
    jar.addEventListener('click', function () {
      jar.classList.remove('shake');
      void jar.offsetWidth;
      jar.classList.add('shake');
      window.setTimeout(function () {
        jarText.textContent = nextJarWish();
        jarText.classList.remove('show');
        void jarText.offsetWidth;
        jarText.classList.add('show');
      }, reduce ? 0 : 260);
    });
  }

  // ---------- Section 7: blooms when the finale comes into view ----------
  var finale = document.getElementById('finale');
  if (finale) {
    if (reduce || !('IntersectionObserver' in window)) {
      finale.classList.add('in');
    } else {
      var fo = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            finale.classList.add('in');
            fo.disconnect();
          }
        });
      }, { threshold: 0.3 });
      fo.observe(finale);
    }
  }
})();
