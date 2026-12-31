/* Somewhere in My Favourite Memories. Behaviour and content for the memory section.
   Edit captions in PHOTOS below. Nothing here invents a story behind a photo.
   Relies on window.nyFlowerSVG from new-year.js. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var flower = window.nyFlowerSVG || function () { return ''; };
  var FLOWERS = ['sunflower', 'daisy', 'rose', 'tulip', 'lavender', 'cherry', 'hydrangea'];

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function withFlower(parent, name, cls) {
    var f = el('span', cls || 'fl');
    f.setAttribute('data-flower', name);
    f.innerHTML = flower(name);
    parent.appendChild(f);
    return f;
  }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function shuffle(list) {
    for (var i = list.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)); var t = list[i]; list[i] = list[j]; list[j] = t;
    }
    return list;
  }
  // Returns a function that hands out every item once, in random order, before repeating
  function bag(list) {
    var pool = [];
    return function () {
      if (!pool.length) pool = shuffle(list.slice());
      return pool.pop();
    };
  }
  function restart(node, cls) {
    node.classList.remove(cls);
    void node.offsetWidth;
    node.classList.add(cls);
  }

  // ---------- Your photographs and captions (edit captions here) ----------
  var PHOTOS = [
    { src: 'assets/photos/memory-1.jpg', cap: 'One of those pictures that deserves its own little corner.', frame: 'f-polaroid f-tape', r: '-3deg', m: '0px' },
    { src: 'assets/photos/memory-2.jpg', cap: 'A little moment worth keeping.', frame: 'f-floral f-layer', r: '2.5deg', m: '28px' },
    { src: 'assets/photos/memory-3.jpg', cap: "Some memories don't need a special occasion.", frame: 'f-vintage f-hang', r: '-1.5deg', m: '10px' },
    { src: 'assets/photos/memory-4.jpg', cap: 'Pretty moments, prettier memories.', frame: 'f-rounded f-tape', r: '4deg', m: '40px' }
  ];

  // ---------- Part 1: gift box ----------
  var giftBox = $('gift-box');
  var memories = $('memories');
  var opened = false;

  function burst() {
    var host = $('gift');
    if (!host || reduce) return;
    for (var i = 0; i < 26; i++) {
      var isFlower = i % 2 === 0;
      var b = el('span', isFlower ? 'burst' : 'burst star');
      var a = (i / 26) * Math.PI * 2 + rnd(-0.2, 0.2);
      var d = rnd(120, 220);
      b.style.setProperty('--dx', (Math.cos(a) * d).toFixed(0) + 'px');
      b.style.setProperty('--dy', (Math.sin(a) * d).toFixed(0) + 'px');
      if (isFlower) b.innerHTML = flower(FLOWERS[i % FLOWERS.length]);
      host.appendChild(b);
      window.setTimeout(function (node) { return function () { node.remove(); }; }(b), 1500);
    }
  }

  function openGift() {
    if (opened || !giftBox) return;
    opened = true;
    giftBox.classList.add('open');
    giftBox.setAttribute('aria-expanded', 'true');
    burst();
    window.setTimeout(function () {
      if (!memories) return;
      memories.hidden = false;
      memories.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }, reduce ? 0 : 1500);
  }
  if (giftBox) giftBox.addEventListener('click', openGift);
  if ($('open-gift')) $('open-gift').addEventListener('click', openGift);

  // Floating petals and butterflies around the gift box (kept light)
  (function decorateGift() {
    var host = $('gift');
    if (!host || reduce) return;
    for (var i = 0; i < 12; i++) {
      var p = el('span', 'petal');
      p.style.setProperty('--x', rnd(0, 100).toFixed(1) + '%');
      p.style.setProperty('--w', rnd(8, 14).toFixed(1) + 'px');
      p.style.setProperty('--c', i % 2 ? '#ffd6e7' : '#d9c7f7');
      p.style.setProperty('--dur', rnd(10, 16).toFixed(1) + 's');
      p.style.setProperty('--delay', (-rnd(0, 12)).toFixed(1) + 's');
      p.style.setProperty('--sway', rnd(-50, 50).toFixed(0) + 'px');
      host.insertBefore(p, host.firstChild);
    }
  })();

  // ---------- Part 2: photo gallery and lightbox ----------
  var gallery = $('gallery');
  var lightbox = $('lightbox');
  var lbImg = $('lb-img');
  var lbCap = $('lb-cap');

  if (gallery) {
    PHOTOS.forEach(function (p, i) {
      var b = el('button', 'frame ' + p.frame);
      b.type = 'button';
      b.style.setProperty('--r', p.r);
      b.style.marginTop = p.m;
      var img = el('img');
      img.src = p.src;
      img.alt = 'Photo from our memory gallery: ' + p.cap;
      img.loading = 'lazy';
      b.appendChild(img);
      b.appendChild(el('span', 'cap', p.cap));
      b.addEventListener('click', function () {
        if (!lightbox) return;
        lbImg.src = p.src;
        lbImg.alt = 'Photo from our memory gallery: ' + p.cap;
        lbCap.textContent = p.cap;
        lightbox.showModal();
      });
      gallery.appendChild(b);
    });
    // a few scattered decorations (static transforms only, so the parallax in main.js can move them)
    [['sunflower', '2%', '6%', 70], ['lavender', '92%', '30%', 60], ['cherry', '6%', '78%', 64], ['tulip', '90%', '86%', 66]].forEach(function (d) {
      var s = el('span', 'deco');
      s.setAttribute('data-depth', '0.06');
      s.style.left = d[1]; s.style.top = d[2];
      s.style.width = d[3] + 'px'; s.style.height = d[3] + 'px';
      s.innerHTML = flower(d[0]);
      gallery.appendChild(s);
    });
    ['deco-star', 'deco-heart'].forEach(function (c, i) {
      var s = el('span', 'deco ' + c, c === 'deco-heart' ? '♥' : '');
      s.style.left = i ? '48%' : '52%'; s.style.top = i ? '4%' : '62%';
      gallery.appendChild(s);
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) { if (e.target === lightbox) lightbox.close(); });
    $('lb-close').addEventListener('click', function () { lightbox.close(); });
  }

  // ---------- Part 3: letters between the flowers ----------
  var LETTERS = [
    { t: 'A little appreciation for you.', b: "I wanted to take a moment just to say thank you. Not for anything big, but for the everyday ways you make my world feel lighter. You have a way of turning an ordinary conversation into something I remember later and smile about. I hope you realise how much of that warmth comes from you, and how grateful I am to have it near me every day." },
    { t: 'Things I wish for you this year.', b: "I hope this year gives you countless reasons to be happy. I hope you discover new things about yourself, quietly accomplish what you have been working towards, and have moments that make you realise how beautiful life can be. I wish for your days to feel full of colour, and for the small wins to feel as big as they truly deserve to be." },
    { t: 'If I could give you a thousand wishes.', b: "If I could hand you a thousand wishes, I would fill them with gentle things: mornings that start softly, plans that come together, and people who make you feel safe enough to be exactly who you are. Some of them would be quite silly, because you deserve a bit of silliness too. Most of all, I would wish for you to notice how much goodness you already carry inside you." },
    { t: 'A reminder of how special you are.', b: "Sometimes it is easy to forget how special you are, so I want to remind you. You bring a kind of honesty and warmth into a room that people feel without being told. You listen, you tease, you care, and you do all of it with a sparkle that is very much your own. Please never let anyone, including your own doubts, make that feel small." },
    { t: 'For the days when everything feels overwhelming.', b: "On the days when everything feels like too much, I hope you remember that you do not have to solve it all at once. Take one slow breath, then one small step. You are allowed to pause, ask for help, and rest without guilt. Whatever a hard day looks like, you do not have to carry it alone, and I hope that thought helps even a little." },
    { t: 'All the happiness I hope finds you.', b: "I hope happiness finds you in the most unexpected places: a song you did not expect to love, a warm cup of something comforting, a laugh that escapes before you can stop it. I hope it stays longer than you expect and comes back often. You have earned a lot of joy, and I would love to see it arrive at your door this year, one ordinary moment at a time." },
    { t: 'Things I might not say often enough.', b: "There are things I do not say as often as I should. I am proud of you for the ways you keep going, even when it is hard to see any progress. I am grateful for your patience with me, and for your teasing, which I secretly love. And I think you are one of the most genuine people I know. I hope you hear this, even on the days I forget to say it out loud." },
    { t: 'One more year of having you in my world.', b: "Another year has begun, and I am so glad you are still a part of my world. I look forward to more conversations that run far too long, more shared silliness, and more quiet moments where we do not need to say anything at all. Thank you for staying. I hope this year feels as warm and easy as you have always made our friendship feel to me." }
  ];

  var letters = $('letters');
  var ldTitle = $('ld-title');
  var ldBody = $('ld-body');
  var letterDialog = $('letter-dialog');

  function openLetter(title, paragraphs, btn) {
    if (!letterDialog) return;
    ldTitle.textContent = title;
    ldBody.innerHTML = '';
    paragraphs.forEach(function (text) { ldBody.appendChild(el('p', null, text)); });
    if (btn) btn.classList.add('opened');
    letterDialog.showModal();
  }
  if (letterDialog) {
    letterDialog.addEventListener('click', function (e) { if (e.target === letterDialog) letterDialog.close(); });
    $('ld-close').addEventListener('click', function () { letterDialog.close(); });
  }

  if (letters) {
    LETTERS.forEach(function (L, i) {
      var b = el('button', 'env');
      b.type = 'button';
      b.setAttribute('aria-label', 'Open letter ' + (i + 1) + ': ' + L.t);
      b.appendChild(el('span', 'env-n', 'Letter ' + (i + 1)));
      b.appendChild(el('span', 'env-t', L.t));
      withFlower(b, FLOWERS[i % FLOWERS.length]);
      b.addEventListener('click', function () { openLetter(L.t, [L.b], b); });
      letters.appendChild(b);
    });
  }

  // ---------- Part 4: wishing garden (50 wishes, one per flower) ----------
  var WISHES = [
    'I hope happiness finds you on ordinary days, not just the special ones.',
    'May your mind feel as calm as an early morning with nobody awake yet.',
    'I wish you strong, steady health and sleep that actually refreshes you.',
    'May the goals you have been quietly chasing finally start chasing you back.',
    'I hope you walk into every room knowing your worth, not asking for permission.',
    'May your dreams stop feeling far away and start feeling like the next step.',
    'I wish you memories you will want to revisit when the year gets busy.',
    'May you laugh until your stomach hurts at least once a week.',
    'I hope you try something new this year and enjoy being a beginner at it.',
    'May a delightful surprise find you when you least expect it.',
    'I wish you a heart that stays soft even when life tries to make it hard.',
    'May you find quiet pockets of peace even on the busiest days.',
    'I hope your body feels strong and your energy comes back easily.',
    'May every small win this year feel like a little celebration.',
    'I hope you believe in yourself the way your friends already do.',
    'May the dream you whisper at night find its way into daylight.',
    'I wish you little moments that become stories you love telling.',
    'May someone make you snort-laugh in the middle of a serious conversation.',
    'I hope a new place, a new song or a new hobby finds its way to you.',
    'May unexpected kindness keep showing up in your life all year.',
    'I wish you days that feel like warm sunlight on a balcony.',
    'May your worries shrink to a size you can carry without effort.',
    'I hope you rest when your body asks you to, without feeling guilty.',
    'May the effort you put in finally show results in ways that surprise you.',
    'I wish you the courage to speak up when something matters to you.',
    'May you build a life that feels like the dreams you had as a kid.',
    'I hope we keep making memories that make us both smile years from now.',
    'May your favourite songs play at exactly the right moments this year.',
    'I wish you a year of trying things you have only ever watched from afar.',
    'May a message from someone special brighten your day when you need it.',
    'I hope you feel proud of how far you have already come.',
    'May the noise around you turn down so you can hear your own thoughts.',
    'I wish you good days that outnumber the tired ones.',
    'May you forgive yourself quickly and move forward gently.',
    'I hope every ordinary Tuesday holds a tiny reason to smile.',
    'May your confidence grow every time you choose to be yourself.',
    'I hope the future has room for every dream you are still carrying.',
    'May you collect so many little memories that your heart feels full.',
    'I wish you laughter that comes easily and stays longer than usual.',
    'May you say yes to at least one new adventure this year.',
    'I hope the year surprises you in the loveliest, most unexpected ways.',
    'May you grow kinder to yourself with every passing month.',
    "I wish you a peaceful night's sleep, every single night of the year.",
    'May you have the energy for the things that matter most to you.',
    'I hope your hard work turns into the recognition it deserves.',
    'May you feel brave enough to take up space and be heard.',
    'I hope the dreams you are scared to name come true anyway.',
    'May you find photographs and moments that make your heart skip a beat.',
    'I wish you giggles at the dinner table and silly jokes that never get old.',
    'May the unknown parts of this year turn out to be wonderful.'
  ];

  var wishGarden = $('wish-garden');
  var pickMsg = $('pick-msg');
  if (wishGarden) {
    WISHES.forEach(function (w, i) {
      var b = el('button', 'wflower');
      b.type = 'button';
      b.setAttribute('aria-label', 'Pick flower ' + (i + 1));
      b.style.setProperty('--d', (-rnd(0, 6)).toFixed(1) + 's');
      withFlower(b, FLOWERS[i % FLOWERS.length]);
      b.addEventListener('click', function () {
        restart(b, 'picked');
        pickMsg.textContent = w;
        restart(pickMsg, 'show');
      });
      wishGarden.appendChild(b);
    });
  }

  // ---------- Part 5: a jar full of things I wish for you ----------
  var JAR = [
    'I hope you have more happy mornings.',
    'I hope beautiful opportunities find you.',
    'I hope you never underestimate yourself.',
    'I hope this year surprises you in the loveliest ways.',
    'I hope you create memories worth telling stories about.',
    'I hope your coffee is always hot and your plans work out a little better than you expected.',
    'I hope someone tells you exactly the thing you needed to hear this month.',
    'I hope your laughter fills rooms and your worries stay small.',
    'I hope you find a song that becomes the soundtrack of your year.',
    'I hope you feel proud of the little steps as much as the big ones.',
    'I hope the people you love never stop reminding you how loved you are.',
    'I hope you stay curious about the world and generous with yourself.',
    'I hope every bad day ends with a good cup of tea and a warm blanket.',
    'I hope you say yes to the invitations that make you a little nervous.',
    'I hope patience follows you everywhere this year, especially into hard moments.',
    'I hope your dreams stop waiting for perfect timing.',
    'I hope you find joy in the places you least expect it.',
    'I hope you feel light, bright and a little bit magical.',
    'I hope the year ahead gives you stories you will be proud to tell.',
    'I hope someone makes you feel like you are their favourite person.',
    'I hope you slow down enough to notice how beautiful your everyday life already is.',
    'I hope you never stop being the kind of person people feel better around.',
    'I hope the sky looks extra pretty on the days you need it most.',
    'I hope your sleep is peaceful and your mornings are gentle.',
    'I hope you give yourself the same grace you give everyone else.',
    'I hope every goodbye this year leads to a better hello.',
    'I hope your ideas get the attention they deserve.',
    'I hope you discover a little more of your strength every month.',
    'I hope you always find your way back to the things that make you happy.',
    'I hope this year feels like a gift wrapped in ribbons and butterflies.',
    'I hope you know that you are a bright spot in my world.'
  ];
  var jarMsg = $('jar2-msg');
  var jar2 = $('jar2');
  var jarStars = $('jar2-stars');
  var nextJar = bag(JAR);
  var jarColors = ['#ffb3d1', '#fff0a0', '#bfe6ff', '#d7c4ff', '#c9f2d6'];

  if (jarStars) {
    for (var s = 0; s < 26; s++) {
      var js = el('span', 'jar-star');
      js.style.left = rnd(8, 84).toFixed(1) + '%';
      js.style.top = rnd(10, 88).toFixed(1) + '%';
      js.style.setProperty('--c', jarColors[s % jarColors.length]);
      js.style.animationDelay = (-rnd(0, 3)).toFixed(1) + 's';
      jarStars.appendChild(js);
    }
  }
  if (jar2) {
    jar2.addEventListener('click', function () {
      if (!reduce) {
        var star = el('span', 'fly-star');
        star.style.left = '50%';
        star.style.top = '40%';
        star.style.setProperty('--dx', rnd(-40, 40).toFixed(0) + 'px');
        jar2.appendChild(star);
        window.setTimeout(function () { star.remove(); }, 1600);
      }
      window.setTimeout(function () {
        jarMsg.textContent = nextJar();
        restart(jarMsg, 'show');
      }, reduce ? 0 : 500);
    });
  }

  // ---------- Part 6: a little corner just for you ----------
  var CORNER = [
    'You are the kind of person who makes ordinary moments feel special.',
    'Your laugh is one of my favourite sounds, and that is not an exaggeration.',
    'Nobody else would have got that joke, and that is exactly why it is so good.',
    'You are braver than you give yourself credit for.',
    'You make being a good friend look effortless, even when you think it is not.',
    'Hidden note: if you ever need a little pep talk, I am always available for one.',
    'Hidden note: your sense of humour is genuinely unmatched.',
    'Your kindness is contagious, and I am lucky to have caught some of it.',
    'You have a way of making a room feel warm the moment you walk in.',
    'You are pretty, you are clever, and you are very much loved.',
    'Hidden note: smile once for me right now. I know you just did.',
    'Surprise note: you deserve every good thing coming your way this year.'
  ];
  var nextCorner = bag(CORNER);
  var cornerMsg = $('corner-msg');
  var smileBtn = $('smile-btn');
  var miniHost = $('mini');

  function showCorner() {
    cornerMsg.textContent = nextCorner();
    restart(cornerMsg, 'show');
  }
  if (smileBtn && cornerMsg) smileBtn.addEventListener('click', showCorner);
  if (miniHost) {
    FLOWERS.slice(0, 6).forEach(function (name) {
      var b = el('button', 'mini');
      b.type = 'button';
      b.setAttribute('aria-label', 'Reveal a hidden note');
      withFlower(b, name);
      b.addEventListener('click', showCorner);
      miniHost.appendChild(b);
    });
  }

  // ---------- Part 7: the final letter ----------
  var FINAL = [
    'Every new year makes me pause and think about the people who matter most, and you are always right at the top of that list. I am so grateful to have you in my life. Your presence makes ordinary days feel brighter, and I do not take that for granted.',
    'I wish you peace that settles deep inside you, happiness that shows up in small ways every day, and the confidence to chase the dreams you have been quietly holding. I hope you achieve everything you set your heart on, and I hope you get to celebrate each step along the way.',
    'I hope you create countless beautiful memories, the kind you will want to look back on years from now. And I want you to know that our friendship is one of the most special things in my life. It is steady, joyful and warm, and I will always be grateful for it.',
    "Here's to another year of beautiful little moments, countless conversations, silly laughter, endless memories and a friendship I'll always be grateful for.",
    'Happy New Year, my bacha.'
  ];
  var finalEnv = $('final-env');
  if (finalEnv) {
    finalEnv.addEventListener('click', function () {
      openLetter('A letter for the new year', FINAL.slice(0, 5), finalEnv);
      ldBody.appendChild(el('p', 'sig', 'With lots of love,'));
      ldBody.appendChild(el('p', 'sig', 'Aryan'));
    });
  }
})();
