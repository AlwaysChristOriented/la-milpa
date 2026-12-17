{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + n.toFixed(2);
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const fmtTime = mins => { const h = Math.floor(mins / 60), m = mins % 60; return `${(h + 11) % 12 + 1}:${pad(m)} ${h < 12 ? 'AM' : 'PM'}`; };
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem('milpa_' + k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem('milpa_' + k, JSON.stringify(v)); } catch {} },
};

// ---------- Papel picado banner ----------
const picado = $('#picado');
if (picado) {
  const cols = ['#ffb000', '#16a58c', '#ffffff', '#7b3fe4', '#ff7a1a'];
  let flags = '';
  for (let i = 0; i < 24; i++) {
    const x = i * 70 + 6, c = cols[i % cols.length];
    let zig = '';
    for (let z = 0; z <= 6; z++) zig += ` L${x + 58 - z * 9.66} ${z % 2 ? 58 : 64}`;
    flags += `<path d="M${x} 8 H${x + 58} V60${zig} Z" fill="${c}"/>
      <circle cx="${x + 29}" cy="28" r="8" fill="#e8336f"/>
      <path d="M${x + 29} 40 l6 8 l-6 8 l-6 -8Z" fill="#e8336f"/>
      <circle cx="${x + 12}" cy="20" r="3" fill="#e8336f"/><circle cx="${x + 46}" cy="20" r="3" fill="#e8336f"/>`;
  }
  picado.innerHTML = `<line x1="0" y1="8" x2="1700" y2="8" stroke="#2a1419" stroke-width="2"/>${flags}`;
}

// ---------- Hero illustration ----------
function taco(x, y, rot, s, kind) {
  const meat = {pastor:'#b4471f', fish:'#f0c06a', hongos:'#6b4a35'}[kind];
  let bits = '';
  for (let i = 0; i < 9; i++) bits += `<ellipse cx="${-80 + i * 20}" cy="${-52 - (i % 3) * 8}" rx="6" ry="3.5" fill="#3c9a3a" transform="rotate(${i * 37} ${-80 + i * 20} ${-52 - (i % 3) * 8})"/>`;
  if (kind === 'pastor') for (let i = 0; i < 4; i++) bits += `<rect x="${-62 + i * 36}" y="-62" width="12" height="10" rx="2" fill="#ffc533"/>`;
  if (kind === 'fish') bits += `<path d="M-90 -44 Q-60 -70 -30 -46 T30 -46 T90 -44" stroke="#8fd0e8" stroke-width="10" fill="none" opacity=".8"/>`;
  bits += `<path d="M-84 -40 l14 -10 l14 10 l14 -10 l14 10 l14 -10 l14 10 l14 -10 l14 10 l14 -10 l14 10" stroke="#ffffff" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
  bits += `<path d="M-50 -66 a8 8 0 0 1 14 0 M20 -70 a8 8 0 0 1 14 0 M50 -60 a8 8 0 0 1 14 0" stroke="#e85a9a" stroke-width="4" fill="none"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <ellipse cx="0" cy="40" rx="118" ry="20" fill="#000" opacity=".12"/>
    <path d="M-108 -14 Q-104 -62 -62 -56 Q-40 -82 -8 -62 Q18 -86 44 -60 Q76 -78 90 -48 Q112 -42 108 -14Z" fill="${meat}"/>
    ${bits}
    <path d="M-118 -16 Q0 128 118 -16 Q0 70 -118 -16Z" fill="#f2cf7a"/>
    <path d="M40 46 Q86 24 118 -16 Q76 40 40 46Z" fill="#d6a74e"/>
    <ellipse cx="-50" cy="30" rx="6" ry="3" fill="#c98b3c"/><ellipse cx="10" cy="44" rx="5" ry="3" fill="#c98b3c"/><ellipse cx="-14" cy="24" rx="4" ry="2" fill="#c98b3c"/>
  </g>`;
}
const pin = (x, y, t) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="${t.length * 11 + 26}" height="34" rx="17" fill="#2a1419"/><text x="13" y="23" font-family="Work Sans,sans-serif" font-weight="700" font-size="16" fill="#fff">${t}</text></g>`;
const art = $('#art');
if (art) {
  art.innerHTML = `<svg viewBox="0 0 600 500" role="img" aria-label="Three tacos on a plate with lime wedges and salsa">
    <circle cx="300" cy="260" r="235" fill="#0f6b5c"/>
    <circle cx="300" cy="260" r="235" fill="none" stroke="#ffb000" stroke-width="10" stroke-dasharray="2 22" stroke-linecap="round"/>
    <ellipse cx="300" cy="318" rx="250" ry="150" fill="#000" opacity=".18"/>
    <ellipse cx="300" cy="300" rx="250" ry="150" fill="#f6efe4"/>
    <ellipse cx="300" cy="300" rx="212" ry="124" fill="#fffaf2"/>
    <path d="M88 300 A212 124 0 0 0 512 300 A212 112 0 0 1 88 300Z" fill="#eadfce"/>
    <g transform="translate(470 210)"><ellipse cx="0" cy="10" rx="52" ry="22" fill="#9c3a1a"/><ellipse cx="0" cy="0" rx="52" ry="22" fill="#c7502a"/><ellipse cx="0" cy="0" rx="42" ry="15" fill="#d9311f"/><circle cx="-12" cy="-2" r="4" fill="#3c9a3a"/><circle cx="10" cy="2" r="3" fill="#f7e6c4"/><circle cx="18" cy="-4" r="3" fill="#3c9a3a"/></g>
    ${taco(190, 300, -8, 0.95, 'pastor')}
    ${taco(310, 355, 4, 1, 'fish')}
    ${taco(420, 300, 10, 0.9, 'hongos')}
    <g transform="translate(140 400) rotate(-20)"><path d="M-40 0 A40 40 0 0 0 40 0Z" fill="#4d9e2a"/><path d="M-32 0 A32 32 0 0 0 32 0Z" fill="#c9e77a"/><path d="M0 0 V30 M0 0 L-22 22 M0 0 L22 22" stroke="#e8f5b5" stroke-width="3"/></g>
    <g transform="translate(470 395) rotate(25)"><path d="M-34 0 A34 34 0 0 0 34 0Z" fill="#4d9e2a"/><path d="M-27 0 A27 27 0 0 0 27 0Z" fill="#c9e77a"/><path d="M0 0 V26 M0 0 L-19 19 M0 0 L19 19" stroke="#e8f5b5" stroke-width="3"/></g>
    ${pin(70, 150, 'Al pastor')}${pin(250, 446, 'Baja fish')}${pin(410, 120, 'Hongos')}
  </svg>`;
}

// ---------- Menu & order ----------
const MENU = [
  {cat:'Tacos', items:[
    {id:'pastor',   name:'Al pastor',    price:4.5,  desc:'Spit-roasted pork, grilled pineapple, onion, cilantro, salsa roja', tags:['hot']},
    {id:'asada',    name:'Carne asada',  price:4.75, desc:'Charred skirt steak, guacamole, pickled onion'},
    {id:'tinga',    name:'Pollo tinga',  price:4.25, desc:'Chipotle-stewed chicken, crema, queso fresco', tags:['hot']},
    {id:'baja',     name:'Baja fish',    price:5.25, desc:'Beer-battered cod, cabbage slaw, lime crema'},
    {id:'carnitas', name:'Carnitas',     price:4.5,  desc:'Slow-braised pork shoulder, salsa verde, onion'},
    {id:'hongos',   name:'Hongos',       price:4.25, desc:'Roasted mushrooms, poblano rajas, epazote', tags:['veg']},
  ]},
  {cat:'Plates & bowls', items:[
    {id:'bowl',  name:'Milpa bowl',        price:12.5, desc:'Rice, black beans, corn, choice of filling, pico, avocado', tags:['veg']},
    {id:'burr',  name:'Burrito grande',    price:11.75,desc:'Flour tortilla, rice, beans, cheese, choice of filling'},
    {id:'quesa', name:'Quesadilla de flor',price:10.5, desc:'Blue corn, Oaxaca cheese, squash blossoms', tags:['veg']},
  ]},
  {cat:'Sides', items:[
    {id:'guac',  name:'Chips & guacamole', price:7,  desc:'Made to order, with house chips', tags:['veg']},
    {id:'elote', name:'Elote',             price:5,  desc:'Grilled corn, mayo, cotija, chile, lime', tags:['veg']},
    {id:'beans', name:'Rice & beans',      price:4,  desc:'Red rice and refried pinto beans', tags:['veg']},
  ]},
  {cat:'Drinks', items:[
    {id:'horch', name:'Horchata',     price:4,   desc:'Rice, cinnamon, vanilla'},
    {id:'jam',   name:'Agua de jamaica', price:4, desc:'Hibiscus, lightly sweet'},
    {id:'coke',  name:'Mexican Coke', price:3.5, desc:'Glass bottle, cane sugar'},
  ]},
];
const ITEMS = Object.fromEntries(MENU.flatMap(c => c.items).map(i => [i.id, i]));

const menuEl = $('#menuList');
if (menuEl) {
  let cart = store.get('cart', {});
  for (const k of Object.keys(cart)) if (!ITEMS[k]) delete cart[k];
  const tag = t => t === 'hot' ? '<span class="hot">Spicy</span>' : '<span class="veg">Vegetarian</span>';
  const slug = c => c.toLowerCase().replace(/[^a-z]+/g, '-');
  $('#tabs').innerHTML = MENU.map(c => `<a href="#${slug(c.cat)}">${esc(c.cat)}</a>`).join('');
  menuEl.innerHTML = MENU.map(c => `<section class="cat" id="${slug(c.cat)}"><h2>${esc(c.cat)}</h2>${c.items.map(i => `
    <div class="item">
      <div><h3>${esc(i.name)}${i.tags ? `<span class="tags">${i.tags.map(tag).join('')}</span>` : ''}</h3><p>${esc(i.desc)}</p></div>
      <div class="side"><span class="pr">${money(i.price)}</span><button class="add" type="button" data-add="${i.id}" aria-label="Add ${esc(i.name)}">Add</button></div>
    </div>`).join('')}</section>`).join('');

  // pickup times: every 15 min from now+20 until 9:30 PM
  const now = new Date(), start = Math.ceil((now.getHours() * 60 + now.getMinutes() + 20) / 15) * 15;
  const opts = ['<option value="asap">As soon as possible (about 20 min)</option>'];
  for (let m = Math.max(start, 11 * 60); m <= 21 * 60 + 30; m += 15) opts.push(`<option>${fmtTime(m)}</option>`);
  $('#pickup').innerHTML = opts.join('');

  function draw() {
    const ids = Object.keys(cart).filter(k => cart[k] > 0);
    const total = ids.reduce((s, k) => s + ITEMS[k].price * cart[k], 0);
    $('#lines').innerHTML = ids.length ? ids.map(k => `<div class="line"><span>${esc(ITEMS[k].name)}</span>
      <span class="qty"><button type="button" data-dec="${k}" aria-label="Remove one">−</button><b>${cart[k]}</b><button type="button" data-add="${k}" aria-label="Add one">+</button></span>
      <span>${money(ITEMS[k].price * cart[k])}</span></div>`).join('')
      : '<p class="muted">Your order is empty. Add something tasty from the menu.</p>';
    $('#total').textContent = money(total);
    $('#count').textContent = ids.reduce((s, k) => s + cart[k], 0);
    store.set('cart', cart);
    return {ids, total};
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]'), d = e.target.closest('[data-dec]');
    if (a) cart[a.dataset.add] = (cart[a.dataset.add] || 0) + 1;
    else if (d) { cart[d.dataset.dec]--; if (cart[d.dataset.dec] <= 0) delete cart[d.dataset.dec]; }
    else return;
    draw();
  });
  $('#orderForm').addEventListener('submit', e => {
    e.preventDefault();
    const {ids, total} = draw();
    if (!ids.length) { $('#oErr').textContent = 'Add at least one item first.'; return; }
    if (!$('#oName').value.trim() || !$('#oPhone').value.trim()) { $('#oErr').textContent = 'Please add your name and phone number.'; return; }
    $('#oErr').textContent = '';
    const when = $('#pickup').value === 'asap' ? fmtTime(now.getHours() * 60 + now.getMinutes() + 20) : $('#pickup').value;
    $('#okNum').textContent = '#' + (1000 + Math.floor(Math.random() * 9000));
    $('#okText').textContent = `Thanks, ${$('#oName').value.trim()}. ${ids.reduce((s, k) => s + cart[k], 0)} items, ${money(total)}, ready for pickup around ${when}. Pay at the counter.`;
    cart = {}; draw(); $('#orderForm').reset();
    $('#orderForm').hidden = true; $('#ok').hidden = false;
  });
  $('#newOrder').addEventListener('click', () => { $('#ok').hidden = true; $('#orderForm').hidden = false; });
  draw();
}

// ---------- Reservations ----------
const resForm = $('#resForm');
if (resForm) {
  let slot = '';
  const today = new Date();
  $('#rDate').min = ymd(today);
  $('#rDate').value = ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2));
  function slots() {
    const d = parse($('#rDate').value || ymd(today)), seed = d.getDate() * 7 + d.getMonth() * 3 + +$('#rSize').value;
    const closed = d.getDay() === 1;
    const times = [];
    for (let m = 17 * 60; m <= 21 * 60; m += 30) times.push(m);
    $('#slots').innerHTML = closed ? '<p class="muted" style="grid-column:1/-1;margin:0">We are closed on Mondays. Please pick another day.</p>'
      : times.map((m, i) => { const full = (seed + i * 5) % 7 === 0; const t = fmtTime(m);
          return `<button type="button" data-t="${t}" aria-pressed="${t === slot}" ${full ? 'disabled aria-label="' + t + ' fully booked"' : ''}>${t}</button>`; }).join('');
    if (closed || !$('#slots').querySelector(`[data-t="${slot}"]:not(:disabled)`)) slot = '';
  }
  $('#slots').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    slot = b.dataset.t;
    $('#slots').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  });
  $('#rDate').addEventListener('change', slots);
  $('#rSize').addEventListener('change', slots);
  resForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!slot) { $('#rErr').textContent = 'Choose a time for your table.'; return; }
    if (!resForm.checkValidity()) { $('#rErr').textContent = 'Please fill in your name, phone and email.'; resForm.reportValidity(); return; }
    $('#rErr').textContent = '';
    const d = parse($('#rDate').value).toLocaleDateString('en-US', {weekday:'long', month:'long', day:'numeric'});
    $('#rOkText').textContent = `Table for ${$('#rSize').value} on ${d} at ${slot}, under ${$('#rName').value.trim()}. We'll hold the table for 15 minutes.`;
    resForm.reset(); slot = ''; $('#rDate').value = ymd(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2)); slots();
    $('#resView').hidden = true; $('#rOk').hidden = false;
  });
  $('#rAgain').addEventListener('click', () => { $('#rOk').hidden = true; $('#resView').hidden = false; });
  slots();
}
}
