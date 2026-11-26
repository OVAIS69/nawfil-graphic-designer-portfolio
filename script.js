/* ==========================================================================
   NAWFIL KHAN — PORTFOLIO
   Archive (Pinterest masonry, no categories) + lightbox + interactions
   ========================================================================== */

(function () {
  'use strict';

  var EMAIL = 'khannawfil@gmail.com';

  /* ---------- Archive data -------------------------------------------------
     Every file lives in /assets. Two screenshots in that folder are blank
     (210322, 210440) and are intentionally left out.
  ------------------------------------------------------------------------- */

  var WORKS = [
    /* ---- MSJ Fine Jewellery ---- */
    { f: '205404', t: 'MSJ Monogram — Card Front', d: 'The front face of the MSJ business card: a gold monogram held inside generous white space, set in a high-contrast serif so the mark reads as a jeweller’s stamp rather than a logo.' },
    { f: '205411', t: 'MSJ Monogram — Gold-Foil Contact Side', d: 'The reverse of the card in gold foil on deep stock — contact details set small and centred so the foil catches light without competing with the type.' },
    { f: '210542', t: 'Emerald Heritage Necklace Set', d: 'Heritage necklace campaign artwork: emerald and polki stones dropped onto a warm textured ground, lit to keep the metal reading gold and the stones reading green.' },
    { f: '210510', t: 'Polki Bridal Suite on Maroon', d: 'A full bridal suite composed on maroon — the darker field pushes the uncut polki forward and gives the campaign a formal, heirloom tone.' },
    { f: '210518', t: 'Sapphire Statement Polki Set', d: 'Sapphire and polki styled as one statement piece, with colour grading pulled toward cool blues so the campaign reads distinctly from the emerald collection.' },
    { f: '210504', t: 'Imperial Elegance Diamond Collar', d: 'A diamond collar shot flat and centred — the composition is deliberately symmetrical, letting the stone pattern do the work without a competing prop.' },
    { f: '210529', t: 'Heirloom Pearl Bridal Set', d: 'Pearl bridal set treatment: soft, low-contrast lighting and warm neutrals to make the piece feel inherited rather than new.' },
    { f: '210524', t: 'Regal Enamel Kada Necklace', d: 'Enamel kada and necklace paired in one frame, with the enamel colour treated as the accent that carries the eye through the layout.' },
    { f: '210456', t: 'Emerald Polki Collar Styling', d: 'Collar styling creative — the neckline crop is tight so the piece sits exactly where a buyer imagines wearing it.' },
    { f: '210218', t: 'Emerald Chandbali — Campaign Creative', d: 'Chandbali earrings on a campaign ground with a subtle glow behind the stones, used to separate the drop silhouette from the background.' },
    { f: '210210', t: 'Silver Whispers of Tradition', d: 'A silver edit that trades gold warmth for cool light — muted background, restrained type, and the metal left slightly desaturated to feel modern.' },
    { f: '210139', t: 'Handcrafted For The Soul', d: 'Craft-led creative built around hand detail, with the copy set small so the making — not the marketing — is the story.' },
    { f: '210200', t: 'Butterfly Bloom — Studio Still', d: 'A studio still with a floral motif, lit from a single direction to give the piece depth without losing the clean catalogue read.' },
    { f: '210336', t: 'Grace & Protection — Silver Edit', d: 'Silver jewellery framed around a protection motif, composed to work as both a feed post and a small retail print.' },
    { f: '210238', t: 'Bold Gems, Bolder You — Ring Tray', d: 'A tray of coloured gem rings shot as a set, with the headline doing the attitude and the stones doing the colour.' },
    { f: '210311', t: 'Petal Rings — Hand Styling', d: 'Petal rings styled on hand so scale is immediately legible — the kind of image that answers “how big is it?” before the customer asks.' },
    { f: '210329', t: 'Celestial Rings — Hand Styling', d: 'Celestial ring stack on hand, cropped close and graded cool so the stones read crisp on small screens.' },
    { f: '210244', t: 'Crowned In Heritage', d: 'Heritage-led creative with a crowning composition — the piece is placed high in frame and the type sits low, giving the layout a formal hierarchy.' },
    { f: '210254', t: 'She Glows In Every Detail', d: 'Detail-forward creative where the crop favours stone setting over the full piece, built for a buyer who zooms in.' },
    { f: '210301', t: 'The Spark of Royalty', d: 'Royalty-themed campaign frame: rich ground, warm key light, and a fire pass on the stones so highlights stay believable.' },
    { f: '210341', t: 'Petal Perfect Glam', d: 'Glam treatment with a petal motif — soft focus on the surround, sharp on the metal, so attention lands in one place.' },
    { f: '210347', t: 'Bold. Beautiful. You.', d: 'Type-led creative where the headline carries the personality and the piece is treated as the punctuation.' },
    { f: '210229', t: 'Blush Drop — Rose Duet', d: 'A rose-toned drop pair shot as a duet, background pulled to blush so the metal and the field stay in one colour family.' },
    { f: '210354', t: 'Lilac Petal Fan Drops', d: 'Fan-shaped drops on lilac — the pastel field is selected to make the fan silhouette read instantly at thumbnail size.' },
    { f: '210400', t: 'Aqua Fan Drops — Retail Card', d: 'The fan drop rebuilt as a retail card: clear product, clear price hierarchy, nothing left to interpret at the counter.' },
    { f: '210414', t: 'Pop, Sparkle, Shine — Gem Studs', d: 'Gem studs presented with a sparkle treatment and a punchy headline, aimed at a younger, faster-scrolling audience.' },
    { f: '210421', t: 'Stylish Safeguard — Hoops & Teardrops', d: 'Hoops and teardrops together with a safeguard angle in the copy — everyday wear framing rather than occasion wear.' },
    { f: '210434', t: 'Elegance Reloaded — Emerald, Sapphire, Ruby', d: 'Three-colour story in one frame: emerald, sapphire and ruby set side by side so the range reads as a collection, not three products.' },
    { f: '210449', t: 'Elegance Reloaded II — Triple Drop Set', d: 'The second in the Reloaded series, this time on drops — same colour logic, different silhouette, so the campaign holds together across pieces.' },

    /* ---- Mison Masala & FMCG ---- */
    { f: '211049', t: 'Buy 2 Get 1 Free — Masala Fest', d: 'Offer-led FMCG creative: the “buy 2 get 1” mechanic is the biggest element on the canvas, packs arranged so the deal is understood in one glance.' },
    { f: '211104', t: 'Best Combo Deal Ever — Trio Pack', d: 'A three-pack combo merchandised as a single hero object, with appetite colour pushed to the edge of the frame.' },
    { f: '211128', t: 'Best Combo Deal — Single Jar', d: 'The combo offer rebuilt around one jar for retailers who only stock the single SKU — same hierarchy, smaller cast.' },
    { f: '210945', t: 'Shikanji Masala — Beat The Heat', d: 'A seasonal shikanji creative: cool colour, condensation on the glass, and the masala pack held small but never hidden.' },
    { f: '211000', t: 'Special Pav Bhaji Masala', d: 'Pav bhaji masala artwork built on the dish itself — the food does the appetite work and the pack confirms the brand.' },
    { f: '211014', t: 'Prawns Tawa Masala', d: 'Tawa prawn recipe creative with a hot pan in frame, warming the grade toward red so the spice reads before the copy does.' },
    { f: '211152', t: 'Chicken Masala — Recipe Ad', d: 'Recipe ad for chicken masala: dish in focus, pack as a corner anchor, and step-free copy that works as a saved post.' },

    /* ---- Key art & events ---- */
    { f: '205540', t: 'Historic Qualified — Grand Finals Key Art', d: 'Grand finals key art in wide format: two players cut out and relit, atmosphere particles added behind them, and the “historic qualified” line set as the headline.' },
    { f: '205615', t: 'Player Portrait — Key Art Edit', d: 'A single-player portrait built from a flat source — rim light painted in, background rebuilt, and the grade pushed toward the tournament palette.' },
    { f: '210634', t: 'Cosmic Race — Innovation Banner', d: 'Wide innovation banner with a cosmic treatment: layered glows, star scatter and a horizon line that keeps the composition from floating.' },
    { f: '204512', t: 'Galaxera — 3 Days To Go', d: 'Countdown poster in a series — the “3 days to go” sits where the eye lands first, with the event mark held above it.' },
    { f: '204517', t: 'Pritvi ’26 — Campus Fest Poster', d: 'Campus fest poster for Pritvi ’26: bold display type, a compressed event stack, and enough contrast to survive being printed small.' },
    { f: '210802', t: 'Happy Republic Day — Concept Poster', d: 'A Republic Day concept poster — tricolour restrained to accents, with the type and composition doing the national register instead of flags.' },

    /* ---- Product & lifestyle ads ---- */
    { f: '211538', t: 'Dot & Key — Hydration Creative', d: 'Skincare hydration creative: product hero on a clean field, ingredient cues kept graphic rather than photographic, benefit callouts set in a tight stack.' },
    { f: '211603', t: 'Vinut — Real Fruit, Real Good', d: 'Beverage advertising built on fruit: the pack is graded to match the drink, and the “real fruit” claim is given its own line so it reads at feed size.' }
  ];

  var grid = document.getElementById('archiveGrid');
  var countEl = document.getElementById('archiveCount');
  var lightbox = document.getElementById('lightbox');
  var lbImage = document.getElementById('lbImage');
  var lbTitle = document.getElementById('lbTitle');
  var lbDesc = document.getElementById('lbDesc');
  var lbCount = document.getElementById('lbCount');
  var lbClose = document.getElementById('lbClose');
  var lbPrev = document.getElementById('lbPrev');
  var lbNext = document.getElementById('lbNext');

  var current = 0;
  var lastFocused = null;

  function src(stamp) {
    return 'assets/Screenshot 2026-11-26 ' + stamp + '.png';
  }

  /* ---------- Rendering ---------------------------------------------------- */

  function renderArchive() {
    var fragment = document.createDocumentFragment();

    WORKS.forEach(function (work, i) {
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'tile';
      card.style.animationDelay = Math.min(i * 22, 300) + 'ms';
      card.setAttribute('aria-label', 'Open ' + work.t);

      var media = document.createElement('div');
      media.className = 'tile-media';

      var img = document.createElement('img');
      img.src = src(work.f);
      img.alt = work.t + ' — graphic design by Nawfil Khan';
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);

      var veil = document.createElement('div');
      veil.className = 'tile-veil';
      var veilTitle = document.createElement('span');
      veilTitle.className = 'tile-veil-title';
      veilTitle.textContent = work.t;
      var veilView = document.createElement('span');
      veilView.className = 'tile-veil-view';
      veilView.textContent = 'View';
      veil.appendChild(veilTitle);
      veil.appendChild(veilView);
      media.appendChild(veil);

      card.appendChild(media);

      card.addEventListener('click', function () {
        openLightbox(i);
      });

      fragment.appendChild(card);
    });

    grid.innerHTML = '';
    grid.appendChild(fragment);

    if (countEl) countEl.textContent = WORKS.length;
    observeTiles();
  }

  /* ---------- Lightbox ---------------------------------------------------- */

  function paintLightbox(index) {
    var work = WORKS[index];
    if (!work) return;
    lbImage.src = src(work.f);
    lbImage.alt = work.t + ' — graphic design by Nawfil Khan';
    lbTitle.textContent = work.t;
    if (lbDesc) lbDesc.textContent = work.d || '';
    if (lbCount) lbCount.textContent = (index + 1) + ' / ' + WORKS.length;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    current = index;
    lastFocused = document.activeElement;
    paintLightbox(index);
    lightbox.hidden = false;
    document.body.classList.add('is-locked');
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.classList.remove('is-locked');
    lbImage.src = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  function step(direction) {
    if (!WORKS.length) return;
    current = (current + direction + WORKS.length) % WORKS.length;
    paintLightbox(current);
  }

  if (lightbox) {
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { step(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { step(1); });

    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function (event) {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowRight') { event.preventDefault(); step(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); step(-1); }
    });
  }

  /* ---------- Process drawers --------------------------------------------- */

  var drawers = Array.prototype.slice.call(document.querySelectorAll('.drawer'));

  drawers.forEach(function (drawer) {
    var handle = drawer.querySelector('.drawer-handle');
    if (!handle) return;

    handle.addEventListener('click', function () {
      var isOpen = drawer.classList.contains('is-open');

      drawers.forEach(function (other) {
        other.classList.remove('is-open');
        var otherHandle = other.querySelector('.drawer-handle');
        if (otherHandle) otherHandle.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        drawer.classList.add('is-open');
        handle.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Nav state --------------------------------------------------- */

  var navShell = document.getElementById('navShell');

  function onScroll() {
    if (!navShell) return;
    navShell.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll -------------------------------------------- */

  function observeReveals(selector, margin, threshold) {
    var nodes = document.querySelectorAll(selector);
    if (!nodes.length) return;

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: margin, threshold: threshold });

      Array.prototype.forEach.call(nodes, function (el) {
        observer.observe(el);
      });
    } else {
      Array.prototype.forEach.call(nodes, function (el) {
        el.classList.add('is-in');
      });
    }
  }

  function observeTiles() {
    var tiles = document.querySelectorAll('.tile');
    if (!tiles.length) return;

    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { rootMargin: '120px 0px', threshold: 0.01 });

      Array.prototype.forEach.call(tiles, function (el) {
        observer.observe(el);
      });
    } else {
      Array.prototype.forEach.call(tiles, function (el) {
        el.classList.add('is-in');
      });
    }
  }

  /* ---------- "currently" rotator ----------------------------------------- */

  var currentlyValue = document.getElementById('currentlyValue');
  var phrases = [
    'designing brand identities',
    'retouching jewellery campaigns',
    'building a packaging system',
    'compositing key art',
    'hunting for better type'
  ];

  if (currentlyValue) {
    var phraseIndex = 0;
    var charIndex = phrases[0].length;
    var deleting = true;

    var tick = function () {
      var phrase = phrases[phraseIndex];

      if (deleting) {
        charIndex -= 1;
        if (charIndex <= 0) {
          charIndex = 0;
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          currentlyValue.textContent = phrases[phraseIndex].slice(0, charIndex);
          setTimeout(tick, 320);
          return;
        }
      } else {
        charIndex += 1;
        if (charIndex >= phrases[phraseIndex].length) {
          charIndex = phrases[phraseIndex].length;
          deleting = true;
          currentlyValue.textContent = phrases[phraseIndex];
          setTimeout(tick, 2600);
          return;
        }
      }

      currentlyValue.textContent = phrases[phraseIndex].slice(0, charIndex);
      setTimeout(tick, deleting ? 34 : 58);
    };

    setTimeout(tick, 2600);
  }

  /* ---------- Copy email -------------------------------------------------- */

  var copyBtn = document.getElementById('copyBtn');
  var copyLabel = document.getElementById('copyLabel');

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var done = function () {
        copyLabel.textContent = 'Copied ✓';
        setTimeout(function () {
          copyLabel.textContent = 'Copy address';
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done).catch(function () {
          copyLabel.textContent = EMAIL;
        });
      } else {
        var field = document.createElement('textarea');
        field.value = EMAIL;
        document.body.appendChild(field);
        field.select();
        try { document.execCommand('copy'); done(); } catch (err) { copyLabel.textContent = EMAIL; }
        document.body.removeChild(field);
      }
    });
  }

  /* ---------- Boot -------------------------------------------------------- */

  renderArchive();
  observeReveals('.reveal', '0px 0px -8% 0px', 0.12);
  observeReveals('.reveal-on-load', '0px 0px -6% 0px', 0.1);

  /* cursor-following orb */
  var orb = document.getElementById('cursorOrb');
  if (orb) {
    var mouseX = 0, mouseY = 0, orbX = 0, orbY = 0;
    document.addEventListener('mousemove', function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });
    var animateOrb = function () {
      orbX += (mouseX - orbX) * 0.15;
      orbY += (mouseY - orbY) * 0.15;
      orb.style.left = orbX - 15 + 'px';
      orb.style.top = orbY - 15 + 'px';
      orb.classList.add('visible');
      requestAnimationFrame(animateOrb);
    };
    animateOrb();
  }
})();