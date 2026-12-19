/* Tresquintos app beta signup. Small pill bottom right, opens a minimal form.
   Signups go to the existing Google Form "Testers Tresquintos" (forms.gle/ekRckitdL3FXcLa99) and its Sheet. */
(function () {
  if (window.__tqBeta) return; window.__tqBeta = 1;
  var FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSdHq4dbLZMfhW5RDd5hgY56dbAsDXPUT-8KCFG6VQZQjaUl1A/formResponse';
  var F_DEVICE = 'entry.774118912', F_NAME = 'entry.547629210', F_COUNTRY = 'entry.1281959075',
      F_COMMIT = 'entry.1166309120', F_PRO = 'entry.1427696122', F_NOTE = 'entry.1159689662';
  var KEY = 'tqBeta';
  var st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
  var force = /[?&]app(=|&|$)/.test(location.search);
  if (!force && (st.done || (st.hid && Date.now() - st.hid < 30 * 864e5))) return;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  var en = (document.documentElement.lang || 'es').slice(0, 2) !== 'es';
  var T = en ? {
    pill: 'Test the app', title: 'Test the Tresquintos app',
    lead: 'Keep it installed for 14 days in a row and get a free year of Tresquintos Pro. We’ll send you an install link.',
    email: 'Email', hint: 'Android: the Gmail you use on Google Play. iPhone: your Apple ID email.',
    name: 'Name', country: 'Country (optional)', dev: 'Phone',
    commit: 'I’ll keep the app installed for 14 days in a row', pro: 'Consider me for a free year of Pro',
    send: 'Sign up', ok: 'Thanks. We’ll email you the install link.',
    bad: 'Please enter a valid email.', badName: 'Please enter your name.', badCommit: 'Please tick the 14 day box.',
    err: 'Something went wrong. Please try again.', hide: 'Hide', close: 'Close'
  } : {
    pill: 'Prueba la app', title: 'Prueba la app de Tresquintos',
    lead: 'Mantenla instalada 14 días seguidos y recibe un año gratis de Tresquintos Pro. Te enviaremos un enlace para instalarla.',
    email: 'Correo', hint: 'Android: el Gmail con que entras a Google Play. iPhone: el correo de tu Apple ID.',
    name: 'Nombre', country: 'País (opcional)', dev: 'Teléfono',
    commit: 'Me comprometo a dejarla instalada 14 días seguidos', pro: 'Quiero ser considerado para un año gratis de Pro',
    send: 'Inscribirme', ok: 'Gracias. Te enviaremos el enlace por correo.',
    bad: 'Ingresa un correo válido.', badName: 'Ingresa tu nombre.', badCommit: 'Marca la casilla de los 14 días.',
    err: 'Algo falló. Inténtalo de nuevo.', hide: 'Ocultar', close: 'Cerrar'
  };

  var css = '' +
    '.tqb-pill{position:fixed;right:1rem;bottom:1rem;z-index:50;display:flex;align-items:stretch;background:#fff;border:1px solid #000;font:500 .65rem Inter,-apple-system,sans-serif;letter-spacing:1px;text-transform:uppercase;box-shadow:0 2px 10px rgba(0,0,0,.08)}' +
    '.tqb-pill button{font:inherit;letter-spacing:inherit;text-transform:inherit;background:none;border:0;color:#000;cursor:pointer;padding:.5rem .75rem}' +
    '.tqb-pill .tqb-open{display:flex;align-items:center;gap:.45rem}.tqb-pill .tqb-open:hover{background:#000;color:#fff}' +
    '.tqb-pill .tqb-x{border-left:1px solid #000;padding:.5rem .55rem;color:#999}.tqb-pill .tqb-x:hover{color:#000}' +
    '.tqb-bg{position:fixed;inset:0;z-index:60;background:rgba(255,255,255,.75);display:none;align-items:center;justify-content:center;padding:1rem}' +
    '.tqb-bg.on{display:flex}' +
    '.tqb-box{position:relative;background:#fff;border:1px solid #000;width:100%;max-width:360px;max-height:100%;overflow:auto;padding:1.5rem;font-family:Inter,-apple-system,sans-serif;color:#000}' +
    '.tqb-box h2{display:flex;align-items:center;gap:.55rem;padding-right:1.5rem;font-size:.75rem;font-weight:600;letter-spacing:1.5px;text-transform:uppercase;margin:0 0 .6rem}' +
    '.tqb-box p{font-size:.8rem;line-height:1.55;color:#333;margin:0 0 1rem}' +
    '.tqb-box label{display:block;font-size:.6rem;font-weight:600;letter-spacing:1px;text-transform:uppercase;color:#666;margin:0 0 .3rem}' +
    '.tqb-box input[type=email],.tqb-box input[type=text]{display:block;width:100%;font:400 16px Inter,-apple-system,sans-serif;padding:.5rem .6rem;border:1px solid #ccc;border-radius:0;margin:0 0 .85rem;background:#fff;color:#000;-webkit-appearance:none;appearance:none}' +
    '.tqb-box input:focus{outline:none;border-color:#000}' +
    '.tqb-dev{display:flex;gap:.5rem;margin:0 0 1.1rem}' +
    '.tqb-dev label{flex:1;margin:0;cursor:pointer}' +
    '.tqb-dev input{position:absolute;opacity:0;pointer-events:none}' +
    '.tqb-dev span{display:block;text-align:center;font:500 .72rem Inter,sans-serif;letter-spacing:.5px;text-transform:none;color:#000;padding:.45rem;border:1px solid #000}' +
    '.tqb-dev input:checked+span{background:#000;color:#fff}' +
    '.tqb-dev input:focus-visible+span{outline:2px solid #000;outline-offset:2px}' +
    '.tqb-hint{font-size:.68rem;line-height:1.45;color:#999;margin:-.55rem 0 .85rem}' +
    '.tqb-box label.tqb-ck{display:flex;gap:.5rem;align-items:flex-start;font-size:.75rem;font-weight:400;letter-spacing:0;text-transform:none;color:#333;margin:0 0 .6rem;cursor:pointer;line-height:1.4}' +
    '.tqb-ck input{margin:.15rem 0 0;accent-color:#000;flex:none}' +
    '.tqb-send{margin-top:1rem;display:block;width:100%;font:600 .7rem Inter,sans-serif;letter-spacing:1px;text-transform:uppercase;padding:.65rem;border:1px solid #000;background:#000;color:#fff;cursor:pointer}' +
    '.tqb-send:hover{background:#fff;color:#000}.tqb-send:disabled{opacity:.5;cursor:default}' +
    '.tqb-msg{font-size:.75rem;margin:.7rem 0 0;min-height:1em;color:#333}' +
    '.tqb-close{position:absolute;top:.6rem;right:.6rem;background:none;border:0;font:400 1.1rem/1 Inter,sans-serif;color:#999;cursor:pointer;padding:.25rem .4rem}.tqb-close:hover{color:#000}' +
    '@media print{.tqb-pill,.tqb-bg{display:none!important}}';
  var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);

  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (text) e.textContent = text;
    return e;
  }

  // pill
  var pill = el('div', { 'class': 'tqb-pill' });
  var open = el('button', { 'class': 'tqb-open', type: 'button', 'aria-haspopup': 'dialog' });
  open.appendChild(el('img', { src: '/images/pc.png', alt: '', width: '14', height: '13' }));
  open.appendChild(document.createTextNode(T.pill));
  var x = el('button', { 'class': 'tqb-x', type: 'button', 'aria-label': T.hide, title: T.hide }, '×');
  pill.appendChild(open); pill.appendChild(x);

  // dialog
  var bg = el('div', { 'class': 'tqb-bg' });
  var box = el('div', { 'class': 'tqb-box', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'tqb-h' });
  var close = el('button', { 'class': 'tqb-close', type: 'button', 'aria-label': T.close }, '×');
  var h = el('h2', { id: 'tqb-h' });
  h.appendChild(el('img', { src: '/images/pc.png', alt: '', width: '20', height: '19' }));
  h.appendChild(document.createTextNode(T.title));
  var lead = el('p', {}, T.lead);
  var form = el('form', { novalidate: '' });
  var le = el('label', { 'for': 'tqb-e' }, T.email);
  var ie = el('input', { id: 'tqb-e', type: 'email', autocomplete: 'email', required: '', inputmode: 'email' });
  var ln = el('label', { 'for': 'tqb-n' }, T.name);
  var inn = el('input', { id: 'tqb-n', type: 'text', autocomplete: 'name', maxlength: '80', required: '' });
  var lc = el('label', { 'for': 'tqb-c' }, T.country);
  var ic = el('input', { id: 'tqb-c', type: 'text', autocomplete: 'country-name', maxlength: '60' });
  var ld = el('label', {}, T.dev);
  var dev = el('div', { 'class': 'tqb-dev', role: 'radiogroup', 'aria-label': T.dev });
  var guess = /android/i.test(navigator.userAgent) ? 'Android' : 'iPhone';
  ['iPhone', 'Android'].forEach(function (v) {
    var l = el('label', {});
    var r = el('input', { type: 'radio', name: 'tqb-d', value: v });
    if (v === guess) r.checked = true;
    l.appendChild(r); l.appendChild(el('span', {}, v)); dev.appendChild(l);
  });
  var hint = el('div', { 'class': 'tqb-hint' }, T.hint);
  function check(id, text, on) {
    var l = el('label', { 'class': 'tqb-ck', 'for': id });
    var c = el('input', { type: 'checkbox', id: id });
    c.checked = !!on; l.appendChild(c); l.appendChild(document.createTextNode(text));
    return [l, c];
  }
  var kc = check('tqb-k', T.commit, false), kp = check('tqb-p', T.pro, true);
  var send = el('button', { 'class': 'tqb-send', type: 'submit' }, T.send);
  var msg = el('div', { 'class': 'tqb-msg', 'aria-live': 'polite' });
  [ld, dev, le, ie, hint, ln, inn, lc, ic, kc[0], kp[0], send, msg].forEach(function (n) { form.appendChild(n); });
  [close, h, lead, form].forEach(function (n) { box.appendChild(n); });
  bg.appendChild(box);

  var last = null;
  function show() { last = document.activeElement; bg.classList.add('on'); setTimeout(function () { ie.focus(); }, 30); }
  function hide() { bg.classList.remove('on'); if (last && last.focus) last.focus(); }
  open.addEventListener('click', show);
  close.addEventListener('click', hide);
  bg.addEventListener('click', function (e) { if (e.target === bg) hide(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bg.classList.contains('on')) hide(); });
  x.addEventListener('click', function () { st.hid = Date.now(); save(); pill.remove(); });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var email = ie.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { msg.textContent = T.bad; ie.focus(); return; }
    if (!inn.value.trim()) { msg.textContent = T.badName; inn.focus(); return; }
    if (!kc[1].checked) { msg.textContent = T.badCommit; kc[1].focus(); return; }
    var d = form.querySelector('input[name=tqb-d]:checked');
    var body = new URLSearchParams();
    body.append('emailAddress', email);
    body.append(F_DEVICE, d ? d.value : 'iPhone');
    body.append(F_NAME, inn.value.trim());
    body.append(F_COUNTRY, ic.value.trim());
    body.append(F_COMMIT, 'Sí, me comprometo');
    body.append(F_PRO, kp[1].checked ? 'Sí' : 'No');
    body.append(F_NOTE, 'Web ' + location.pathname);
    send.disabled = true; msg.textContent = '';
    fetch(FORM, { method: 'POST', mode: 'no-cors', body: body }).then(function () {
      st.done = 1; save();
      form.replaceWith(el('p', { 'class': 'tqb-msg' }, T.ok));
      pill.remove();
      if (window.gtag) gtag('event', 'beta_signup', { device: d ? d.value : '' });
    }).catch(function () { send.disabled = false; msg.textContent = T.err; });
  });

  function mount() { document.body.appendChild(pill); document.body.appendChild(bg); if (force) show(); }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
