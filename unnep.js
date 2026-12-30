/* TekingXtra – ünnepi üdvözlő v1.1 (2027). Süti, tárolás és külső hívás nélkül.
   Beépítés: script-címke, src="/unnep.js" defer data-unnepek="ujev,husvet,karacsony"
   Próba: ?unnep=ujev (bármelyik kulcs), nyelv: a <html lang> alapján. */
(function () {
  var me = document.currentScript, d = document, w = window;
  var be = (me && me.getAttribute('data-unnepek') || 'ujev,husvet,karacsony').split(',').map(function (x) { return x.trim(); });
  // kulcs: [első nap, utolsó nap] – a látogató helyi ideje szerint, mindkét nap beleszámít
  var N = {
    ujev:       [['2027-01-01', '2027-01-05'], ['2028-01-01', '2028-01-05']],
    valentin:   [['2027-02-13', '2027-02-14']],
    nonap:      [['2027-03-08', '2027-03-08']],
    husvet:     [['2027-03-26', '2027-03-29']],
    'anyak-hu': [['2027-05-02', '2027-05-02']],
    'anyak-de': [['2027-05-09', '2027-05-09']],
    'anyak-uk': [['2027-03-07', '2027-03-07']],
    'aug1-ch':  [['2027-08-01', '2027-08-01']],
    karacsony:  [['2027-12-24', '2027-12-26']]
  };
  var anya = { hu: 'Boldog anyák napját!', de: 'Alles Liebe zum Muttertag!', en: 'Happy Mother’s Day!', fr: 'Bonne fête des Mères !' };
  var T = {
    ujev: { hu: 'Boldog új évet!', de: 'Ein gutes neues Jahr!', en: 'Happy New Year!', fr: 'Bonne année !' },
    valentin: { hu: 'Boldog Valentin-napot!', de: 'Alles Liebe zum Valentinstag!', en: 'Happy Valentine’s Day!', fr: 'Joyeuse Saint-Valentin !' },
    nonap: { hu: 'Boldog nőnapot!', de: 'Alles Gute zum Frauentag!', en: 'Happy Women’s Day!', fr: 'Bonne Journée des femmes !' },
    husvet: { hu: 'Kellemes húsvétot!', de: 'Frohe Ostern!', en: 'Happy Easter!', fr: 'Joyeuses Pâques !' },
    'anyak-hu': anya, 'anyak-de': anya, 'anyak-uk': anya,
    'aug1-ch': { hu: 'Boldog augusztus 1-jét!', de: 'Schönen 1. August!', en: 'Happy Swiss National Day!', fr: 'Bonne fête nationale !' },
    karacsony: { hu: 'Boldog karácsonyt!', de: 'Frohe Weihnachten!', en: 'Merry Christmas!', fr: 'Joyeux Noël !' }
  };
  var sziv = '<path d="M12 20C5 15 3 11.500 3 8.500 3 6 5 4 7.500 4 9.500 4 11 5 12 7c1-2 2.500-3 4.500-3C19 4 21 6 21 8.500c0 3-2 6.500-9 11.500z"/>';
  var virag = '<circle cx="12" cy="8" r="2.200"/><path d="M12 5.800c-2-4 2-4 0 0M14.200 8c4-2 4 2 0 0M12 10.200c2 4-2 4 0 0M9.800 8c-4 2-4-2 0 0M12 12v9M12 18c2-3 4-3 5-3"/>';
  var csillag = '<path d="M12 2v5M12 17v5M2 12h5M17 12h5M5 5l3.300 3.300M15.700 15.700 19 19M19 5l-3.300 3.300M8.300 15.700 5 19"/>';
  var I = {
    ujev: csillag, valentin: sziv, nonap: virag, 'anyak-hu': virag, 'anyak-de': virag, 'anyak-uk': virag, 'aug1-ch': csillag,
    husvet: '<path d="M12 3c4 0 7 6 7 10.500S16 21 12 21s-7-3-7-7.500S8 3 12 3zM5.500 12l2.600 2 2.600-2 2.600 2 2.600-2 2.600 2"/>',
    karacsony: '<path d="M12 3 7 10h2.500L5 16h14l-4.500-6H17zM12 16v5"/>'
  };
  function nap(x) { return x.getFullYear() + '-' + ('0' + (x.getMonth() + 1)).slice(-2) + '-' + ('0' + x.getDate()).slice(-2); }
  function mai() {
    var m = nap(new Date());
    for (var i = 0; i < be.length; i++) {
      var s = N[be[i]] || [];
      for (var j = 0; j < s.length; j++) if (m >= s[j][0] && m <= s[j][1]) return be[i];
    }
    return null;
  }
  function mutat(k, nyelv) {
    if (!T[k] || d.getElementById('tx-unnep')) return;
    var l = (nyelv || d.documentElement.lang || 'hu').slice(0, 2).toLowerCase();
    var cs = w.getComputedStyle(d.body), hatter = cs.backgroundColor, lassu = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!hatter || hatter === 'transparent' || /, 0\)$/.test(hatter)) hatter = '#fff';
    var b = d.createElement('div');
    b.id = 'tx-unnep'; b.setAttribute('role', 'status');
    // ha alul rögzített sáv van (süti, hívógomb), felül jelenik meg
    var fent = false, e = d.elementFromPoint(w.innerWidth / 2, w.innerHeight - 40);
    while (e && e !== d.body) { var p = w.getComputedStyle(e).position; if (p === 'fixed' || p === 'sticky') { fent = true; break; } e = e.parentElement; }
    b.style.cssText = 'position:fixed;left:50%;' + (fent ? 'top:88px' : 'bottom:calc(28px + env(safe-area-inset-bottom,0px))') +
      ';transform:translate(-50%,' + (lassu ? '0' : fent ? '-14px' : '14px') + ');z-index:9000;pointer-events:none;display:flex;align-items:center;gap:12px;box-sizing:border-box;max-width:calc(100vw - 32px);padding:13px 22px 13px 18px;border:1px solid color-mix(in srgb,currentColor 24%,transparent);border-radius:999px;background:' + hatter + ';color:' + cs.color +
      ';font-size:16px;font-weight:500;line-height:1.25;font-family:inherit;box-shadow:0 1px 2px rgba(0,0,0,.12),0 12px 34px rgba(0,0,0,.18);opacity:0;transition:opacity .5s ease,transform .7s cubic-bezier(.16,1,.3,1)';
    b.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none">' + I[k] + '</svg><span></span>';
    d.body.appendChild(b);
    b.lastChild.textContent = T[k][l] || T[k].en;
    if (!lassu) [].forEach.call(b.querySelectorAll('path,circle'), function (v) {
      var h = v.getTotalLength(); v.style.strokeDasharray = h; v.style.strokeDashoffset = h;
      v.getBoundingClientRect(); v.style.transition = 'stroke-dashoffset 1.1s .25s ease-out'; v.style.strokeDashoffset = 0;
    });
    b.getBoundingClientRect();
    b.style.opacity = 1; b.style.transform = 'translate(-50%,0)';
    setTimeout(function () { b.style.opacity = 0; setTimeout(function () { b.remove(); }, 600); }, 4200);
  }
  w.txUnnep = mutat;
  var q = /[?&]unnep=([\w-]+)/.exec(location.search), k = q ? q[1] : mai();
  if (!k) return;
  // egy látogatás alatt csak egyszer: ha a saját oldalunkról lépett tovább, nem jelenik meg újra (nincs hozzá tárolás)
  if (!q) try { var rf = d.referrer && new URL(d.referrer); if (rf && rf.host === location.host && !(rf.pathname === '/' && /^\/[a-z]{2}\/$/.test(location.pathname))) return; } catch (x) {}  // v1.1: a nyelvi átirányítás (/ → /hu/, /en/) után is megjelenik
  function indul() { setTimeout(function () { mutat(k); }, 1600); }
  if (d.readyState === 'complete') indul(); else w.addEventListener('load', indul);
})();
