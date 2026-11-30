/*
 * Zenvio - Samsung Tizen-adapter.
 *
 * Dit script wordt alleen in de Tizen-build geladen (zie tizen/build.ps1), vóór js/app.js.
 * De webcode blijft de enige bron; hier zit alleen wat op een Samsung-tv anders moet:
 *  - geen lokale proxy (de tv mag dankzij <access origin="*"> rechtstreeks verbinden),
 *  - toetsen van de afstandsbediening (terug, media, kanaal, kleuren, cijfers),
 *  - afspelen via webapis.avplay met een eenvoudige OSD,
 *  - zichtbare focus en grotere maten (tizen.css, klasse "tizen").
 * Buiten Tizen (gewone browser) doet dit script niets, behalve met ?tvpreview de tv-opmaak tonen.
 *
 * Bewust ES5 (var/function), zodat het ook op oudere tv-browsers zonder fouten inlaadt.
 */
(function () {
  'use strict';

  var w = window;
  var d = document;
  var root = d.documentElement;

  var isTizen = typeof w.tizen === 'object' && w.tizen !== null;
  var preview = /[?&]tvpreview\b/.test(String(w.location && w.location.search || ''));

  function onReady(fn) {
    if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', fn);
    else fn();
  }
  function addClass(el, c) { if (el && el.classList) el.classList.add(c); }
  function removeClass(el, c) { if (el && el.classList) el.classList.remove(c); }

  if (!isTizen) {
    // Gewone browser: niets aanpassen. Met ?tvpreview alleen de tv-opmaak, om de 10-foot-weergave te bekijken.
    if (preview) {
      addClass(root, 'tizen');
      onReady(function () { addClass(d.body, 'tizen'); });
    }
    return;
  }

  addClass(root, 'tizen');
  onReady(function () { addClass(d.body, 'tizen'); });

  // ---------- Toetsen ----------

  var KEY_NAMES = ['MediaPlayPause', 'MediaPlay', 'MediaPause', 'MediaStop', 'MediaRewind', 'MediaFastForward',
    'ChannelUp', 'ChannelDown', 'ColorF0Red', 'ColorF1Green', 'ColorF2Yellow', 'ColorF3Blue',
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  // Standaardcodes van Samsung-tv's; waar mogelijk vragen we de echte code op via tvinputdevice.getKey().
  var KEY = {
    Back: 10009, Enter: 13, Left: 37, Up: 38, Right: 39, Down: 40,
    MediaPlayPause: 10252, MediaPlay: 415, MediaPause: 19, MediaStop: 413,
    MediaRewind: 412, MediaFastForward: 417, ChannelUp: 427, ChannelDown: 428,
    ColorF0Red: 403, ColorF1Green: 404, ColorF2Yellow: 405, ColorF3Blue: 406
  };

  (function registerKeys() {
    var dev = w.tizen && w.tizen.tvinputdevice;
    if (!dev) return;
    for (var i = 0; i < KEY_NAMES.length; i++) {
      var name = KEY_NAMES[i];
      try { dev.registerKey(name); } catch (e) { /* niet elke tv kent elke toets */ }
      try {
        var k = dev.getKey(name);
        if (k && typeof k.code === 'number' && KEY.hasOwnProperty(name)) KEY[name] = k.code;
      } catch (e2) { /* standaardcode houden */ }
    }
    try { var back = dev.getKey('Back'); if (back && typeof back.code === 'number') KEY.Back = back.code; } catch (e3) { /* niets */ }
  })();

  function exitApp() {
    try { w.tizen.application.getCurrentApplication().exit(); } catch (e) { try { w.close(); } catch (e2) { /* niets */ } }
  }

  // ---------- Koppeling met de app ----------

  var api = null;       // gezet door app.js via ZENVIO_PLATFORM.attach()
  var attached = false;

  function hasAvplay() { return !!(w.webapis && w.webapis.avplay); }

  var platform = {
    name: 'tizen',
    /** Rechtstreeks verbinden: de tv heeft geen lokale proxy nodig. */
    proxify: function (url) { return url; },
    networkErrorMessage: 'Kan de server niet bereiken. Controleer het adres en de internetverbinding van je tv.',
    welcomeNote: 'Je gegevens blijven op deze tv. De tv maakt rechtstreeks verbinding met je streamingserver.',
    attach: function (a) { api = a; attached = true; },
    player: undefined
  };
  w.ZENVIO_PLATFORM = platform;

  // ---------- Hulpfuncties ----------

  function el(tag, cls, text) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function fmt(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
    var p = function (n) { return (n < 10 ? '0' : '') + n; };
    return h > 0 ? h + ':' + p(m) + ':' + p(r) : m + ':' + p(r);
  }

  function svg(path) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + path + '</svg>';
  }
  var ICON_PLAY = '<path d="M7 4.6v14.8c0 .8.9 1.3 1.6.9l12-7.4c.6-.4.6-1.3 0-1.7l-12-7.4C7.9 3.3 7 3.8 7 4.6z" fill="currentColor" stroke="none"/>';
  var ICON_PAUSE = '<rect x="6" y="4.5" width="4" height="15" rx="1.2" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1.2" fill="currentColor" stroke="none"/>';
  var ICON_FF = '<path d="M4 6v12l8-6zM12 6v12l8-6z" fill="currentColor" stroke="none"/>';
  var ICON_RW = '<path d="M20 6v12l-8-6zM12 6v12l-8-6z" fill="currentColor" stroke="none"/>';

  // ---------- Speler (webapis.avplay) ----------

  var cur = null;
  var lastFocus = null;

  function av() { return w.webapis.avplay; }

  function avState() { try { return av().getState(); } catch (e) { return 'NONE'; } }

  function avTimeSec() { try { return (av().getCurrentTime() || 0) / 1000; } catch (e) { return 0; } }

  function avDurSec() { try { return (av().getDuration() || 0) / 1000; } catch (e) { return 0; } }

  function stopAv() {
    var st = avState();
    try { if (st === 'PLAYING' || st === 'PAUSED' || st === 'READY') av().stop(); } catch (e) { /* niets */ }
    try { if (st !== 'NONE') av().close(); } catch (e2) { /* niets */ }
  }

  /** Live: eerst de opgegeven URL, daarna de andere Xtream-variant (.m3u8 <-> .ts). AVPlay speelt beide zelf af. */
  function candidates(req) {
    var list = [req.url];
    if (req.isLive) {
      var m = /^(.*\/\d+)\.(m3u8|ts)(\?.*)?$/i.exec(req.url);
      if (m) list.push(m[1] + (m[2].toLowerCase() === 'ts' ? '.m3u8' : '.ts') + (m[3] || ''));
      else if (/\/\d+$/.test(req.url)) list.push(req.url + '.m3u8');
    }
    return list;
  }

  function errorText(err) {
    var code = String((err && (err.name || err.message)) || err || '').toUpperCase();
    if (/CONNECTION|NETWORK|TIMEOUT|INVALID_URI|NOT_CONNECTED|HTTP/.test(code)) {
      return { title: 'Afspelen mislukt', text: 'De stream kon niet geladen worden. De server reageert niet of weigert de verbinding (soms mag maar één apparaat tegelijk kijken).' };
    }
    if (/NOT_SUPPORTED|UNSUPPORTED|FORMAT|CODEC|DRM/.test(code)) {
      return { title: 'Dit formaat wordt niet ondersteund', text: 'De tv kan dit formaat of deze codec niet afspelen. Probeer een andere stream of de Zenvio-app op Apple TV.' };
    }
    return { title: 'Afspelen mislukt', text: 'Deze stream kon niet worden afgespeeld. Probeer het opnieuw of kies een andere stream.' };
  }

  function buildUI(s) {
    var req = s.req;
    var rootEl = el('div', 'tz-player');
    rootEl.setAttribute('role', 'dialog');
    rootEl.setAttribute('aria-label', 'Speler');

    var top = el('div', 'tz-osd-top');
    var eyebrow = el('div', 'tz-eyebrow');
    if (req.isLive) {
      var pill = el('span', 'live-pill');
      pill.appendChild(el('i'));
      pill.appendChild(d.createTextNode('LIVE'));
      eyebrow.appendChild(pill);
    }
    if (req.subtitle) eyebrow.appendChild(el('span', null, req.subtitle));
    // req.title is de schone titel (voor ondertitels); displayTitle is wat de app normaal toont.
    var title = el('div', 'tz-title', req.displayTitle || req.title || '');
    top.appendChild(eyebrow);
    top.appendChild(title);

    var bottom = el('div', 'tz-osd-bottom');
    var bar = el('div', 'tz-bar');
    var fill = el('i');
    bar.appendChild(fill);
    var times = el('div', 'tz-times');
    var pos = el('span', 'tz-pos', '0:00');
    var withSubs = req.mediaType === 'movie' || req.mediaType === 'episode';
    var hint = el('span', 'tz-hint', req.isLive
      ? 'Kanaal + / − : andere zender   ·   Terug: sluiten'
      : 'OK: pauze   ·   ◀ ▶: 10 s   ·   ⏪ ⏩: 30 s   ·   ' + (withSubs ? '▲: ondertitels   ·   ' : '') + 'Terug: sluiten');
    var dur = el('span', 'tz-dur', '');
    times.appendChild(pos);
    times.appendChild(hint);
    times.appendChild(dur);
    if (!req.isLive) bottom.appendChild(bar);
    bottom.appendChild(times);

    var state = el('div', 'tz-state');
    var loading = el('div', 'tz-loading');
    loading.appendChild(el('span', 'ring'));
    var msg = el('div', 'tz-msg');
    msg.hidden = true;

    rootEl.appendChild(top);
    rootEl.appendChild(bottom);
    rootEl.appendChild(state);
    rootEl.appendChild(loading);
    rootEl.appendChild(msg);

    s.ui = { root: rootEl, title: title, eyebrow: eyebrow, fill: fill, pos: pos, dur: dur, state: state, loading: loading, msg: msg };
    d.body.appendChild(rootEl);
  }

  function setLoading(s, on) { if (s.ui) s.ui.loading.hidden = !on; }

  function showOsd(s, sticky) {
    if (!s.ui) return;
    removeClass(s.ui.root, 'tz-idle');
    updateOsd(s);
    clearTimeout(s.osdTimer);
    if (!sticky && !s.paused) s.osdTimer = setTimeout(function () { if (cur === s && !s.paused) addClass(s.ui.root, 'tz-idle'); }, 4000);
  }

  function updateOsd(s) {
    if (!s.ui) return;
    if (s.req.isLive) { s.ui.pos.textContent = ''; s.ui.dur.textContent = ''; return; }
    var p = s.seekTarget != null ? s.seekTarget : avTimeSec();
    var du = avDurSec() || s.duration || 0;
    s.ui.pos.textContent = fmt(p);
    s.ui.dur.textContent = du > 0 ? fmt(du) : '';
    s.ui.fill.style.width = du > 0 ? Math.min(100, Math.max(0, (p / du) * 100)).toFixed(2) + '%' : '0%';
  }

  function flashState(s, icon) {
    if (!s.ui) return;
    s.ui.state.innerHTML = svg(icon);
    removeClass(s.ui.state, 'on');
    void s.ui.state.offsetWidth;
    addClass(s.ui.state, 'on');
    clearTimeout(s.stateTimer);
    if (!s.paused) s.stateTimer = setTimeout(function () { if (s.ui) removeClass(s.ui.state, 'on'); }, 700);
  }

  function report(s) {
    if (!s || s.req.isLive || !s.started || typeof s.onProgress !== 'function') return;
    var p = avTimeSec(), du = avDurSec() || s.duration;
    if (du > 0 && p >= 0) { try { s.onProgress(p, du); } catch (e) { /* niets */ } }
  }

  function showMessage(s, title, text, canRetry) {
    setLoading(s, false);
    var m = s.ui.msg;
    m.innerHTML = '';
    m.appendChild(el('h3', null, title));
    m.appendChild(el('p', null, text));
    var row = el('div', 'row');
    var first = null;
    if (canRetry) {
      var retry = el('button', 'btn primary', 'Opnieuw proberen');
      retry.type = 'button';
      retry.addEventListener('click', function () { m.hidden = true; s.index = 0; load(s); });
      row.appendChild(retry);
      first = retry;
    }
    var close = el('button', 'btn' + (canRetry ? ' glass' : ' primary'), 'Sluiten');
    close.type = 'button';
    close.addEventListener('click', function () { userClose(s); });
    row.appendChild(close);
    m.appendChild(row);
    m.hidden = false;
    showOsd(s, true);
    (first || close).focus();
  }

  function fail(s, err) {
    if (cur !== s) return;
    console.warn('AVPlay-fout:', err && (err.name || err.message) || err);
    stopAv();
    if (s.index + 1 < s.sources.length) { s.index++; load(s); return; }
    var t = errorText(err);
    showMessage(s, t.title, t.text, true);
  }

  function playNow(s) {
    if (cur !== s) return;
    try { av().play(); } catch (e) { fail(s, e); return; }
    s.paused = false;
    var start = s.resumeAt != null ? s.resumeAt : s.req.startAt;
    s.resumeAt = null;
    if (!s.req.isLive && start && start > 5) {
      try { av().seekTo(Math.floor(start * 1000)); } catch (e2) { /* vanaf het begin */ }
    }
    showOsd(s);
  }

  function load(s) {
    if (cur !== s) return;
    stopAv();
    s.started = false;
    setLoading(s, true);
    if (s.ui) s.ui.msg.hidden = true;
    var url = s.sources[s.index];
    clearTimeout(s.slowTimer);
    s.slowTimer = setTimeout(function () {
      if (cur === s && !s.started && s.ui.msg.hidden) {
        showMessage(s, 'Het laden duurt lang…', 'De stream reageert traag. Je kunt nog even wachten of de speler sluiten met Terug.', false);
        // Bij later toch starten verbergen we de melding weer.
        s.slowShown = true;
      }
    }, 25000);
    try {
      av().open(url);
      av().setDisplayRect(0, 0, 1920, 1080);
      try { av().setDisplayMethod('PLAYER_DISPLAY_MODE_LETTER_BOX'); } catch (e1) { /* oudere tv */ }
      try { if (av().setTimeoutForBuffering) av().setTimeoutForBuffering(20); } catch (e2) { /* niets */ }
      av().setListener({
        onbufferingstart: function () { if (cur === s) setLoading(s, true); },
        onbufferingprogress: function () { /* niets */ },
        onbufferingcomplete: function () { if (cur === s) setLoading(s, false); },
        oncurrentplaytime: function () {
          if (cur !== s) return;
          if (!s.started) {
            s.started = true;
            setLoading(s, false);
            if (s.slowShown) { s.slowShown = false; s.ui.msg.hidden = true; }
          }
          s.seekTarget = null;
          if (!hasClassIdle(s)) updateOsd(s);
        },
        onstreamcompleted: function () {
          if (cur !== s) return;
          if (s.req.isLive) { fail(s, 'PLAYER_ERROR_CONNECTION_FAILED'); return; }
          // Helemaal gekeken: positie = duur, zodat "Verder kijken" de titel weghaalt.
          var du = avDurSec() || s.duration;
          if (du > 0) s.endedAt = du;
          if (du > 0 && typeof s.onProgress === 'function') { try { s.onProgress(du, du); } catch (e) { /* niets */ } }
          s.started = false; // niet nog eens rapporteren bij sluiten
          // Volgende aflevering (player.js): true = de webcode start de volgende of laat "Kijk je nog?" staan.
          var handled = false;
          if (typeof s.onEnded === 'function') { try { handled = s.onEnded() === true; } catch (e2) { handled = false; } }
          if (handled) { if (cur === s) { s.paused = true; showOsd(s, true); } return; }
          userClose(s, 'ended');
        },
        onevent: function () { /* niets */ },
        onerror: function (e) { fail(s, e); },
        onsubtitlechange: function () { /* niets */ },
        ondrmevent: function () { /* niets */ }
      });
      av().prepareAsync(function () {
        if (cur !== s) return;
        s.duration = avDurSec();
        playNow(s);
      }, function (e) { fail(s, e); });
    } catch (e) {
      fail(s, e);
    }
  }

  function hasClassIdle(s) { return !!(s.ui && s.ui.root.classList.contains('tz-idle')); }

  function togglePause(s, want) {
    var st = avState();
    var pause = want != null ? want : st === 'PLAYING';
    try {
      if (pause && st === 'PLAYING') { av().pause(); s.paused = true; report(s); flashState(s, ICON_PAUSE); }
      else if (!pause && (st === 'PAUSED' || st === 'READY')) { av().play(); s.paused = false; flashState(s, ICON_PLAY); }
    } catch (e) { /* niets */ }
    showOsd(s, s.paused);
  }

  function seekBy(s, deltaSec) {
    if (s.req.isLive) return;
    var base = s.seekTarget != null ? s.seekTarget : avTimeSec();
    if (seekTo(s, base + deltaSec)) flashState(s, deltaSec > 0 ? ICON_FF : ICON_RW);
  }

  /** Naar een absolute positie (seconden). true als er gezocht wordt. */
  function seekTo(s, sec) {
    if (s.req.isLive) return false;
    var st = avState();
    if (st !== 'PLAYING' && st !== 'PAUSED') return false;
    var du = avDurSec() || s.duration;
    var target = Math.max(0, sec);
    if (du > 0) target = Math.min(target, Math.max(0, du - 3));
    s.seekTarget = target;
    showOsd(s);
    doSeek(s, target);
    return true;
  }

  function doSeek(s, target) {
    try {
      av().seekTo(Math.floor(target * 1000), function () { if (cur === s) { s.seekTarget = null; updateOsd(s); } }, function () { if (cur === s) s.seekTarget = null; });
    } catch (e) { s.seekTarget = null; }
  }

  /** De gebruiker sluit de speler (Terug/Stop/Sluiten) of de aflevering is klaar ('ended'): via de app, zodat die zijn status bijwerkt. */
  function userClose(s, reason) {
    if (cur !== s) return;
    if (typeof s.onClosed === 'function') s.onClosed(reason);
    else Player.close();
  }

  var Player = {
    open: function (req, onProgress, onClosed) {
      Player.close();
      var prev = d.activeElement;
      // Bij zappen is de vorige speler net gesloten: dan de focus van vóór die speler bewaren.
      if ((!prev || prev === d.body) && lastFocus && Date.now() - lastFocus.t < 3000) prev = lastFocus.el;
      var s = {
        req: req, onProgress: onProgress, onClosed: onClosed,
        sources: candidates(req), index: 0, started: false, paused: false, duration: 0,
        seekTarget: null, resumeAt: null, prevFocus: prev, suspended: false
      };
      cur = s;
      addClass(root, 'tz-playing');
      buildUI(s);
      try { if (d.activeElement && d.activeElement.blur) d.activeElement.blur(); } catch (e) { /* niets */ }
      s.timer = setInterval(function () { if (cur === s && !s.paused) report(s); }, 10000);
      showOsd(s);
      load(s);
    },
    close: function () {
      var s = cur;
      if (!s) return;
      report(s);
      cur = null;
      clearInterval(s.timer);
      clearTimeout(s.osdTimer);
      clearTimeout(s.slowTimer);
      clearTimeout(s.stateTimer);
      stopAv();
      s.subs = null;
      if (s.ui && s.ui.root.parentNode) s.ui.root.parentNode.removeChild(s.ui.root);
      removeClass(root, 'tz-playing');
      var f = s.prevFocus;
      lastFocus = { el: f, t: Date.now() };
      if (f && f !== d.body && d.documentElement.contains(f)) {
        setTimeout(function () {
          if (cur) return;
          try { f.focus({ preventScroll: true }); } catch (e) { try { f.focus(); } catch (e2) { /* niets */ } }
        }, 0);
      }
    },
    isOpen: function () { return !!cur; },

    // ---- Ondertitels: de webcode (player.js) tekent overlay en paneel in deze laag ----
    /** Element waarin de webcode de ondertitel-overlay en het paneel plaatst. */
    container: function () { return cur && cur.ui ? cur.ui.root : null; },
    /** Afspeeltijd in seconden (AVPlay tekent niet in het DOM, dus de overlay leest deze tijd). */
    currentTime: function () {
      if (!cur) return 0;
      return cur.seekTarget != null ? cur.seekTarget : avTimeSec();
    },
    /** Intro overslaan (player.js): naar een positie in seconden springen. */
    seekTo: function (sec) { if (cur) seekTo(cur, Number(sec) || 0); },
    /** Duur in seconden (0 = onbekend of live). Na het einde van de stream: de laatst bekende duur. */
    duration: function () {
      var s = cur;
      if (!s || s.req.isLive) return 0;
      return avDurSec() || s.duration || s.endedAt || 0;
    },
    /** Staat de speler op pauze? (aftellen van "Volgende aflevering" wacht dan) */
    paused: function () { return !!(cur && cur.paused); },
    /** Tijdstip (ms) van de laatste toets in de speler: voor "Kijk je nog?" (deze adapter vangt de toetsen zelf af). */
    lastInputAt: function () { return cur ? (cur.lastInputAt || 0) : 0; },
    /** Einde van de stream: fn() === true = afgehandeld door de webcode (volgende aflevering), anders sluiten. */
    setEnded: function (fn) { if (cur) cur.onEnded = typeof fn === 'function' ? fn : null; },
    /** Mag een knop van de webcode (intro overslaan) nu de focus pakken? Niet bij een melding of open ondertitelpaneel. */
    overlayFocusAllowed: function () {
      var s = cur;
      return !!(s && s.ui && s.ui.msg.hidden && !(s.subs && s.subs.isOpen()));
    },
    /** Koppelt de ondertitelbediening { isOpen, open, close, move } (of null) aan de huidige speler. */
    setSubtitles: function (ctrl) { if (cur) cur.subs = ctrl || null; },
    /** Paneel open/dicht: OSD in beeld houden zolang het paneel open is. */
    subtitlesOpen: function (on) {
      var s = cur;
      if (!s || !s.ui) return;
      if (on) { addClass(s.ui.root, 'tz-subs-open'); showOsd(s, true); }
      else {
        removeClass(s.ui.root, 'tz-subs-open');
        try { if (d.activeElement && d.activeElement.blur) d.activeElement.blur(); } catch (e) { /* niets */ }
        showOsd(s);
      }
    }
  };

  if (hasAvplay()) platform.player = Player;

  // App naar de achtergrond (Home-knop, andere app): afspelen onderbreken en daarna herstellen.
  d.addEventListener('visibilitychange', function () {
    var s = cur;
    if (!s) return;
    if (d.hidden) {
      report(s);
      s.resumeAt = s.req.isLive ? null : avTimeSec();
      try { av().suspend(); s.suspended = true; } catch (e) { s.suspended = false; stopAv(); }
    } else {
      var ok = false;
      if (s.suspended) {
        try { av().restore(); ok = true; } catch (e) { ok = false; }
      }
      s.suspended = false;
      if (ok) {
        // Na herstel weer afspelen als we niet op pauze stonden.
        try { if (!s.paused && avState() !== 'PLAYING') av().play(); } catch (e2) { /* niets */ }
        showOsd(s);
      } else {
        load(s);
      }
    }
  });

  // ---------- Toetsenafhandeling ----------

  var KEY_ALIASES = { Up: 'ArrowUp', Down: 'ArrowDown', Left: 'ArrowLeft', Right: 'ArrowRight' };
  var ARROWS = { 37: 'ArrowLeft', 38: 'ArrowUp', 39: 'ArrowRight', 40: 'ArrowDown' };

  function stop(e) {
    e.preventDefault();
    if (e.stopImmediatePropagation) e.stopImmediatePropagation();
    else e.stopPropagation();
  }

  /** Oudere tv-browsers geven soms "Up" i.p.v. "ArrowUp" of geen e.key bij cijfers: opnieuw versturen met de juiste naam. */
  function redispatch(e, key) {
    try {
      var ev = new KeyboardEvent('keydown', { key: key, bubbles: true, cancelable: true });
      ev.__zenvio = true;
      stop(e);
      (d.activeElement || d.body).dispatchEvent(ev);
      return true;
    } catch (err) { return false; }
  }

  function playerKey(e, code) {
    var s = cur;
    s.lastInputAt = Date.now();
    var msgOpen = s.ui && !s.ui.msg.hidden;
    var isBack = code === KEY.Back || e.key === 'Escape' || e.key === 'XF86Back';
    // Ondertitelpaneel open: Terug sluit het paneel, pijltjes verplaatsen de focus, OK = native klik.
    if (s.subs && s.subs.isOpen()) {
      if (isBack) { stop(e); s.subs.close(); return; }
      if (code === KEY.Enter) return;
      if (ARROWS[code]) {
        var ae = d.activeElement;
        if (ae && ae.tagName === 'INPUT' && (code === KEY.Left || code === KEY.Right)) return;
        stop(e);
        s.subs.move(ARROWS[code]);
        return;
      }
      var media = code === KEY.MediaPlayPause || code === KEY.MediaPlay || code === KEY.MediaPause || code === KEY.MediaStop ||
        code === KEY.MediaRewind || code === KEY.MediaFastForward;
      if (!media) return; // typen in het zoekveld e.d.
    }
    if (isBack || code === KEY.MediaStop) { stop(e); userClose(s); return; }
    var fe = d.activeElement;
    // Kaart "Volgende aflevering" met focus: links/rechts tussen de knoppen (niet zoeken).
    var card = !msgOpen && fe && fe.closest ? fe.closest('.next-card') : null;
    if (card && s.ui && s.ui.root.contains(card)) {
      if (code === KEY.Left || code === KEY.Right) {
        stop(e);
        var cbtns = [];
        var all = card.querySelectorAll('button');
        for (var j = 0; j < all.length; j++) { if (!all[j].hidden && !all[j].disabled) cbtns.push(all[j]); }
        var ci = cbtns.indexOf(fe);
        var cn = ci + (code === KEY.Right ? 1 : -1);
        if (cn >= 0 && cn < cbtns.length) cbtns[cn].focus();
        showOsd(s);
        return;
      }
    } else if (!msgOpen && code === KEY.Up && s.ui) {
      // Kaart in beeld zonder focus (bijv. na het ondertitelpaneel): omhoog = naar de kaart.
      var vcard = s.ui.root.querySelector('.next-card:not([hidden])');
      var first = vcard ? vcard.querySelector('button:not([hidden])') : null;
      if (first) { stop(e); first.focus(); showOsd(s); return; }
    }
    // Knop van de webcode in beeld met focus (Intro overslaan, Ja, Ongedaan maken, Nu afspelen): OK = native klik.
    if (code === KEY.Enter && !msgOpen && fe && fe.tagName === 'BUTTON' && s.ui && s.ui.root.contains(fe)) { showOsd(s); return; }
    // Omhoog: ondertitelpaneel openen (alleen film/aflevering; de webcode koppelt het via setSubtitles).
    if (code === KEY.Up && s.subs && !msgOpen) { stop(e); s.subs.open(); return; }
    if (msgOpen) {
      // Melding in beeld: links/rechts tussen de knoppen, OK = native klik.
      if (code === KEY.Left || code === KEY.Right) {
        stop(e);
        var btns = s.ui.msg.querySelectorAll('button');
        if (!btns.length) return;
        var i = Array.prototype.indexOf.call(btns, d.activeElement);
        var n = i < 0 ? 0 : (i + (code === KEY.Right ? 1 : -1) + btns.length) % btns.length;
        btns[n].focus();
        return;
      }
      if (code === KEY.Enter) return;
      if (code !== KEY.ChannelUp && code !== KEY.ChannelDown) { stop(e); return; }
    }
    if (code === KEY.ChannelUp || code === KEY.ChannelDown) {
      stop(e);
      if (s.req.isLive && api && typeof api.zap === 'function') {
        var next = api.zap(s.req.id, code === KEY.ChannelUp ? 1 : -1);
        if (!next && api.toast) api.toast('Geen andere zender in deze categorie.');
      }
      return;
    }
    stop(e);
    if (code === KEY.Enter || code === KEY.MediaPlayPause) { if (!s.req.isLive || code === KEY.MediaPlayPause) togglePause(s); else showOsd(s); return; }
    if (code === KEY.MediaPlay) { togglePause(s, false); return; }
    if (code === KEY.MediaPause) { togglePause(s, true); return; }
    if (code === KEY.Left) { seekBy(s, -10); return; }
    if (code === KEY.Right) { seekBy(s, 10); return; }
    if (code === KEY.MediaRewind) { seekBy(s, -30); return; }
    if (code === KEY.MediaFastForward) { seekBy(s, 30); return; }
    showOsd(s); // omhoog/omlaag en andere toetsen: OSD tonen
  }

  var exiting = false;
  function confirmExit() {
    if (exiting) return;
    exiting = true;
    var p = api && typeof api.confirm === 'function'
      ? api.confirm('Zenvio afsluiten?', 'Wil je Zenvio sluiten?', 'Afsluiten')
      : Promise.resolve(w.confirm('Zenvio afsluiten?'));
    p.then(function (yes) { exiting = false; if (yes) exitApp(); }, function () { exiting = false; });
  }

  var COLOR_TABS = {};
  COLOR_TABS[KEY.ColorF0Red] = 'search';
  COLOR_TABS[KEY.ColorF1Green] = 'live';
  COLOR_TABS[KEY.ColorF2Yellow] = 'movie';
  COLOR_TABS[KEY.ColorF3Blue] = 'settings';

  w.addEventListener('keydown', function (e) {
    if (e.__zenvio) return;
    var code = e.keyCode || e.which || 0;

    if (cur) { playerKey(e, code); return; }

    if (code === KEY.Back || e.key === 'XF86Back') {
      stop(e);
      if (!attached) { confirmExit(); return; }
      var handled = false;
      try { handled = api.back(); } catch (err) { handled = false; }
      if (!handled) confirmExit();
      return;
    }
    if (COLOR_TABS[code]) {
      stop(e);
      if (api && api.tab) api.tab(COLOR_TABS[code]);
      return;
    }
    if (code === KEY.ChannelUp || code === KEY.ChannelDown || code === KEY.MediaPlayPause || code === KEY.MediaPlay ||
        code === KEY.MediaPause || code === KEY.MediaStop || code === KEY.MediaRewind || code === KEY.MediaFastForward) {
      stop(e);
      return;
    }
    // OK op een vinkje: een afstandsbediening heeft geen spatiebalk, dus zelf aan/uit zetten.
    var ae = d.activeElement;
    if (code === KEY.Enter && ae && ae.tagName === 'INPUT' && (ae.type === 'checkbox' || ae.type === 'radio')) {
      stop(e);
      ae.click();
      return;
    }
    // Pijltjes en cijfers met een afwijkende e.key omzetten naar wat app.js verwacht.
    if (ARROWS[code] && e.key !== ARROWS[code]) { redispatch(e, KEY_ALIASES[e.key] || ARROWS[code]); return; }
    if (code >= 48 && code <= 57 && e.key !== String(code - 48)) { redispatch(e, String(code - 48)); return; }
  }, true);

  // ---------- Altijd iets met focus ----------
  // Zonder muis moet er altijd een element de focus hebben, anders "verdwijnt" de cursor op de tv.

  var FOCUSABLE = 'button:not([disabled]):not([tabindex="-1"]), [role=button], a[href], select';

  function visibleRect(elm) {
    var r = elm.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < (w.innerHeight || 1080) ? r : null;
  }

  function ensureFocus() {
    if (cur) return;
    var a = d.activeElement;
    if (a && a !== d.body && a !== root && d.documentElement.contains(a)) return;
    var modals = d.querySelectorAll('.modal-backdrop');
    var scope = modals.length ? modals[modals.length - 1] : (d.querySelector('.menu') || d.getElementById('app') || d.body);
    if (!scope) return;
    var list = scope.querySelectorAll(FOCUSABLE);
    var fallback = null;
    for (var i = 0; i < list.length; i++) {
      var elm = list[i];
      if (elm.closest && elm.closest('[hidden], [inert], .hero-slide:not(.active)')) continue;
      if (!visibleRect(elm)) continue;
      if (!fallback) fallback = elm;
      if (elm.classList.contains('tab') || elm.classList.contains('brand')) continue;
      try { elm.focus({ preventScroll: true }); } catch (e) { elm.focus(); }
      return;
    }
    if (fallback) { try { fallback.focus({ preventScroll: true }); } catch (e2) { fallback.focus(); } }
  }

  var focusTimer = null;
  function scheduleFocus() {
    clearTimeout(focusTimer);
    focusTimer = setTimeout(ensureFocus, 350);
  }

  onReady(function () {
    try {
      new MutationObserver(scheduleFocus).observe(d.body, { childList: true, subtree: true });
    } catch (e) { setInterval(ensureFocus, 1000); }
    d.addEventListener('focusout', scheduleFocus, true);
    scheduleFocus();

    // Kon de app (ES-module) niet starten? Dan is deze tv waarschijnlijk te oud.
    setTimeout(function () {
      if (attached) return;
      var box = el('div', 'tz-too-old');
      box.appendChild(el('h1', null, 'Zenvio kan niet starten'));
      box.appendChild(el('p', null, 'De webbrowser van deze tv is te oud voor Zenvio. Dit is de proefversie voor oudere tv\'s; ook die kon op deze tv niet starten.'));
      box.appendChild(el('p', null, 'Druk op Terug om af te sluiten.'));
      d.body.appendChild(box);
    }, 12000);
  });
})();
