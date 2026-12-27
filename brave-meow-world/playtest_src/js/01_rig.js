// Per-cat animations. Every state is drawn from that cat's own pictures (CAT_IMG_MAP / CAT_POSE_ART)
// plus dynamic BMW_ASSETS poses (pose_<id>_<pose>) and reusable zero-quota art/props.
// Layers are clipped out of them in SVG, and faces, food and effects are vector overlays in the
// picture's own pixel coordinates. rigInit(pictures) once (safe to re-call), then rigSVG(id, state, size).
(function () {
  const INK = '#0f0c0b';
  const DEFAULT_DIM = [220, 200];
  const DIMS = {
    mochi: [220, 129], ink: [191, 220], yuzu: [220, 114], nori: [220, 131], soot: [211, 220], biscuit: [220, 124],
    matcha: [192, 220], albus: [220, 161], wizard: [220, 137], ramsay: [167, 220], ghost: [220, 178], disco: [220, 165],
    toner: [220, 140], bloop: [219, 220], mochi9: [220, 214], overlord: [220, 192],
    mochi_eating: [220, 204], mochi_petting: [220, 149], mochi_zoom: [220, 124], mochi_angry: [220, 171],
    mochi_box: [220, 152], ink_laser: [220, 144], yuzu_nap: [220, 187], yuzu_up: [220, 114],
    // Zero-quota reused art (exact normalized aspect ratios)
    toy_server_v5: [205, 220], prop_drone_v5: [220, 135],
    act_box_butt_v5: [217, 220], act_mitten_pet_v5: [204, 220], act_drone_stare_v5: [220, 167],
    act_squish: [164, 220], act_server_loaf_v5: [201, 220],
  };
  const EXTRA_ASSET_KEYS = [
    'toy_server_v5', 'prop_drone_v5',
    'act_box_butt_v5', 'act_mitten_pet_v5', 'act_drone_stare_v5',
    'act_squish', 'act_server_loaf_v5',
  ];
  const TOY_STATES = ['box', 'hide', 'server', 'mitten', 'laser', 'drone', 'squish', 'zoom'];
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const registered = new Set();

  const escAttr = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const dimsOf = key => DIMS[key] || DEFAULT_DIM;
  const poseScale = key => {
    const [w, h] = dimsOf(key);
    return Number(Math.min(212 / w, 206 / h, 1).toFixed(3));
  };
  const isEligibleAsset = key => typeof key === 'string' && (Boolean(DIMS[key]) || key.startsWith('pose_') || EXTRA_ASSET_KEYS.includes(key));

  // ---------- drawing helpers ----------
  const line = (d, w = 2.8, col = INK) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const patch = e => `<ellipse cx="${e.x}" cy="${e.y}" rx="${e.rx}" ry="${e.ry}" fill="${e.fur}" transform="rotate(${e.tilt || 0} ${e.x} ${e.y})"/>`;

  // One eye. side is -1 for the eye on the left of the picture, 1 for the right.
  function eye(kind, e, side) {
    const { x, y, r } = e, c = e.col || INK, w = e.w || 2.8;
    const dot = (cx, cy, rr) => `<circle cx="${cx}" cy="${cy}" r="${rr}" fill="${c}"/>`;
    let s = '';
    if (kind === 'happy') s = line(`M${x - r * 1.5} ${y + 2} Q${x} ${y - r * 1.4} ${x + r * 1.5} ${y + 2}`, w, c);
    else if (kind === 'closed') s = line(`M${x - r * 1.5} ${y} Q${x} ${y + r * 1.1} ${x + r * 1.5} ${y}`, w, c);
    else if (kind === 'dot') s = dot(x, y, r);
    else if (kind === 'half') s = `<path d="M${x - r} ${y} A${r} ${r} 0 0 0 ${x + r} ${y}Z" fill="${c}"/>` + line(`M${x - r * 1.6} ${y - .5} L${x + r * 1.6} ${y - .5}`, w, c);
    else if (kind === 'wide') s = `<circle cx="${x}" cy="${y}" r="${r * 1.55}" fill="#fff" stroke="${c}" stroke-width="2"/>` + dot(x, y, r * .9) + `<circle cx="${x + r * .4}" cy="${y - r * .4}" r="${r * .32}" fill="#fff"/>`;
    else if (kind === 'dead') s =
      `<path d="M${x - r * 1.45} ${y - r * .15} H${x + r * 1.45} A${r * 1.45} ${r * 1.25} 0 0 1 ${x - r * 1.45} ${y - r * .15}Z" fill="#EFECE6" stroke="${c}" stroke-width="${Math.max(1.8, w * .65)}"/>` +
      dot(x + side * .2, y + r * .35, Math.max(1.5, r * .52)) +
      line(`M${x - r * 1.75} ${y - r * .2} L${x + r * 1.75} ${y - r * .2}`, Math.max(2.6, w * 1.05), c) +
      line(`M${x - r * 1.05} ${y + r * 1.55} Q${x} ${y + r * 1.95} ${x + r * 1.05} ${y + r * 1.55}`, 1.4, '#6A6560');
    else if (kind === 'derp') {
      const px = side < 0 ? x - r * .62 : x + r * .68;
      const py = side < 0 ? y - r * .48 : y + r * .42;
      const pr = side < 0 ? r * .55 : r * .78;
      s = `<circle cx="${x}" cy="${y}" r="${r * 1.48}" fill="#fff" stroke="${c}" stroke-width="2"/>` +
        dot(px, py, pr) +
        `<circle cx="${px + r * .2}" cy="${py - r * .22}" r="${r * .22}" fill="#fff"/>`;
    }
    else if (kind === 'squish') s = line(side < 0 ? `M${x - r} ${y - r} L${x + r} ${y} L${x - r} ${y + r}` : `M${x + r} ${y - r} L${x - r} ${y} L${x + r} ${y + r}`, w, c);
    else if (kind === 'angry') s = dot(x, y + 1, r * .9) + line(`M${x - r * 1.7} ${y - r * 1.5 - (side < 0 ? 3 : -1)} L${x + r * 1.7} ${y - r * 1.5 - (side < 0 ? -1 : 3)}`, w, c);
    return `<g transform="rotate(${e.tilt || 0} ${x} ${y})">${s}</g>`;
  }
  const sideOf = (cat, i) => (!cat.eyes || cat.eyes.length === 1 ? -1 : i ? 1 : -1);
  const eyes = (cat, kind, list = cat.eyes) => (list || []).map((e, i) => patch(e) + eye(kind, e, sideOf({ eyes: list }, i))).join('');
  const blink = cat => (cat.eyes ? `<g class="rg-blink">${eyes(cat, 'closed')}</g>` : '');

  // A new mouth always covers the painted one first, so the two never show together.
  function mouth(m, kind = 'open', s = 1, fangs = false) {
    if (!m) return '';
    // a little wider and lower than the painted lines, so their soft edges go too and the nose stays
    const cover = m.rx ? patch({ ...m, y: m.y + .9, rx: m.rx + 1.8, ry: m.ry + 1.2 }) : '';
    let shape = '';
    if (kind === 'open') shape = `<path d="M-9 0 Q0 -5 9 0 Q8 13 0 13 Q-8 13 -9 0Z" fill="#F4918B" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` +
      (fangs ? `<path d="M-6 -1 L-3.5 4.5 L-1 -2.4Z M6 -1 L3.5 4.5 L1 -2.4Z" fill="#fff" stroke="${INK}" stroke-width="1"/>` : '');
    else if (kind === 'frown') shape = line('M-7 4 Q0 -2 7 4', 2.8 / (m.s || 1));
    else if (kind === 'flat') shape = line('M-6 1 L6 1', 2.8 / (m.s || 1));
    const k = (m.s || 1) * s;
    return `${cover}<g transform="translate(${m.ox} ${m.oy}) rotate(${m.tilt || 0}) scale(${k})">${shape}</g>`;
  }

  // Tiny goofy pink tongue sticking out (for Big Whisker's derpy vibe).
  function blep(m, s = 1) {
    if (!m) return '';
    const k = (m.s || 1) * s;
    return `<g transform="translate(${m.ox} ${m.oy + 2.5}) rotate(${m.tilt || 0}) scale(${k})">` +
      `<path d="M-4.2 0 L4.2 0 L4.2 6 Q4.2 10.5 0 10.5 Q-4.2 10.5 -4.2 6 Z" fill="#FF8FA3" stroke="${INK}" stroke-width="1.9" stroke-linejoin="round"/>` +
      line('M0 1.2 L0 6.2', 1.3, '#D85E77') + `</g>`;
  }

  // Blinking red camera LED perched on top of Stoker Soot's glass dome helmet.
  const sootCam = () =>
    `<g class="rg-flash">` +
    `<circle cx="98" cy="13.8" r="5.5" fill="#FF2D2D" opacity=".32"/>` +
    `<circle cx="98" cy="13.8" r="2.7" fill="#FF2D2D"/>` +
    `<circle cx="97.1" cy="12.9" r=".9" fill="#FFD1D4"/>` +
    `</g>`;

  // Dead-eyed eyelids painted over the tuxedo cat's dot eyes in act_drone_stare_v5.
  const inkDroneEyes = () => eyes({ eyes: [
    { x: 115.5, y: 41.5, r: 3.1, rx: 4.8, ry: 4.6, fur: '#9f9c97' },
    { x: 144.5, y: 42.5, r: 3.1, rx: 4.8, ry: 4.6, fur: '#9f9c97' },
  ] }, 'dead');

  const sushi = `<rect x="-17" y="-3" width="34" height="14" rx="7" fill="#FFFDF9" stroke="${INK}" stroke-width="2.6"/>
    <path d="M-19 1 Q-16 -14 2 -13 Q20 -12 20 -1 Q12 4 2 1 Q-9 -2 -19 1Z" fill="#F58A4E" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M-9 -10 L-12 -3 M0 -12 L-3 -3 M9 -11 L6 -2" stroke="#FFD9BF" stroke-width="2" fill="none" stroke-linecap="round"/>`;
  const nigiri = ([x, y, s], cls = 'rg-food') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${sushi}</g></g>`;

  const tie = `<path d="M58 127 L75 127 L72 137 L61 137Z M61 137 L72 137 L77 156 L66 165 L57 153Z" fill="#DF4A44" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;

  // ---------- bespoke hat / crown overlays for zero-quota adaptations ----------
  const beretOverlay = (cx, cy, rot = 0, s = 1) =>
    `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">` +
    `<path d="M-28 5 Q-30 -14 -4 -17 Q18 -20 30 -6 Q34 2 24 7 Z" fill="#D9383A" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M-21 -3 Q-6 -14 17 -10" fill="none" stroke="#F06A6C" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>` +
    `<rect x="-25" y="3" width="50" height="7" rx="3.5" fill="#9E2226" stroke="${INK}" stroke-width="2.4"/>` +
    `<path d="M2 -17 Q5 -24 10 -22" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` +
    `<path d="M-8 -4 L-6.2 -0.5 L-2.4 -0.2 L-5.2 2.2 L-4.5 5.9 L-8 4 L-11.5 5.9 L-10.8 2.2 L-13.6 -0.2 L-9.8 -0.5 Z" fill="#FFD75E" stroke="${INK}" stroke-width="1"/>` +
    `</g>`;

  const crownOverlay = (cx, cy, rot = 0, s = 1) =>
    `<g transform="translate(${cx} ${cy}) rotate(${rot}) scale(${s})">` +
    `<path d="M-24 10 L-26 -10 L-12 -1 L0 -15 L12 -1 L26 -10 L24 10 Z" fill="#FFD34E" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>` +
    `<path d="M-22 4 L22 4 L22 10 L-22 10 Z" fill="#F2B429" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` +
    `<circle cx="-26" cy="-11" r="3" fill="#FFF4B8" stroke="${INK}" stroke-width="1.8"/>` +
    `<circle cx="0" cy="-16" r="3.4" fill="#FFF4B8" stroke="${INK}" stroke-width="1.8"/>` +
    `<circle cx="26" cy="-11" r="3" fill="#FFF4B8" stroke="${INK}" stroke-width="1.8"/>` +
    `<circle cx="0" cy="4" r="3" fill="#E64A4A" stroke="${INK}" stroke-width="1.5"/>` +
    `<circle cx="-13" cy="4.5" r="2.2" fill="#4BA3E3" stroke="${INK}" stroke-width="1.2"/>` +
    `<circle cx="13" cy="4.5" r="2.2" fill="#4BA3E3" stroke="${INK}" stroke-width="1.2"/>` +
    `</g>`;

  // ---------- props drawn on top of a picture ----------
  const spark = (x, y, d, col = '#FFD75E', s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="rg-twinkle" style="animation-delay:${d}s" d="M0 -8 L2.4 -2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4 -2.4Z" fill="${col}" stroke="${INK}" stroke-width="1.2"/></g>`;
  const puff = (x, y, d, r = 6, fill = '#fff', stroke = '#8D99AE') => `<circle class="rg-rise" style="animation-delay:${d}s" cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
  const shred = (x, y, d, col) => `<g transform="translate(${x} ${y})"><rect class="rg-fall" style="animation-delay:${d}s" x="-2.5" y="-8" width="5" height="16" rx="1.5" fill="${col}" stroke="${INK}" stroke-width="1"/></g>`;

  // ---------- effects, in stage coordinates (floor at y 232) ----------
  const heart = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="rg-rise" style="animation-delay:${d}s" d="M0 6 C-14 -4 -8 -14 0 -6 C8 -14 14 -4 0 6Z" fill="#F59AA5" stroke="#B9505E" stroke-width="1.4"/></g>`;
  const zed = (x, y, s, d) => `<g transform="translate(${x} ${y}) scale(${s})"><path class="rg-rise" style="animation-delay:${d}s" d="M-6 -6 L6 -6 L-6 6 L6 6" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const vein = (x, y) => `<g transform="translate(${x} ${y})"><g class="rg-pulse"><path d="M-10 -3 Q-3 -3 -3 -10 M3 -10 Q3 -3 10 -3 M10 3 Q3 3 3 10 M-3 10 Q-3 3 -10 3" fill="none" stroke="#D63F3F" stroke-width="3.2" stroke-linecap="round"/></g></g>`;
  const FX = {
    love: top => heart(60, top, 1.1, 0) + heart(198, top + 14, .8, .7) + heart(132, top - 12, .7, 1.3),
    calm: top => heart(196, top + 12, .8, 0),
    sleep: top => zed(178, top + 16, .7, 0) + zed(196, top, .95, .8) + zed(216, top - 18, 1.2, 1.6),
    angry: top => vein(52, top + 6),
    held: top => spark(70, top + 4, 0) + spark(130, top - 10, .25) + spark(192, top + 6, .5),
  };

  // ---------- fallback SVG props when optional PNGs aren't loaded ----------
  const serverFallbackSVG = () =>
    `<g transform="translate(58 76) scale(0.70)">` +
    `<path d="M18 68 L104 34 L188 68 L188 188 L104 218 L18 188 Z" fill="#A9DAD0" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M18 68 L104 102 L104 218 L18 188 Z" fill="#89C7BA" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M18 68 L104 34 L188 68 L104 102 Z" fill="#F9CDD3" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>` +
    `<ellipse cx="104" cy="68" rx="64" ry="24" fill="#FFF4E1" stroke="${INK}" stroke-width="3.2"/>` +
    `<circle cx="38" cy="112" r="5" fill="#F5A623" stroke="${INK}" stroke-width="2"/>` +
    `<circle cx="54" cy="118" r="5" fill="#FF6B6B" stroke="${INK}" stroke-width="2"/>` +
    `<rect x="34" y="138" width="54" height="36" rx="4" fill="#5D7D7A" stroke="${INK}" stroke-width="2.6"/>` +
    `<path d="M126 124 L170 108 M126 140 L170 124 M126 156 L170 140" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` +
    `</g>`;

  const droneFallbackSVG = () =>
    `<g transform="translate(14 48)">` +
    `<ellipse cx="16" cy="28" rx="14" ry="3.5" fill="#BFD9E6" stroke="${INK}" stroke-width="2"/>` +
    `<ellipse cx="88" cy="28" rx="14" ry="3.5" fill="#BFD9E6" stroke="${INK}" stroke-width="2"/>` +
    `<path d="M16 34 L32 34 M72 34 L88 34" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M32 22 L38 8 L48 18 M58 18 L66 8 L72 22" fill="#F8B8C0" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>` +
    `<circle cx="52" cy="36" r="22" fill="#FFFFFF" stroke="${INK}" stroke-width="3"/>` +
    `<circle cx="60" cy="38" r="10" fill="#7DE0B8" stroke="${INK}" stroke-width="2.6"/>` +
    `<circle cx="60" cy="38" r="4.5" fill="#215B48"/>` +
    `<circle cx="57" cy="35" r="2" fill="#FFFFFF"/>` +
    `</g>`;

  // ---------- pictures cut into layers ----------
  const poly = p => 'M' + p.map(q => q.join(' ')).join('L') + 'Z';
  const without = (...ps) => `<path clip-rule="evenodd" d="M-200 -200H500V500H-200Z${ps.map(poly).join('')}"/>`;
  // The tail reaches a little past the cut, plus a root hidden behind the body, so no gap shows as it swings.
  const tailShape = t => [[0, 0], [1.3, 0], [-1.3, 0], [0, 1.3], [0, -1.3]].map(([dx, dy]) => `<path d="${poly(t.cut.map(([x, y]) => [x + dx, y + dy]))}"/>`).join('') + `<path d="${poly(t.root)}"/>`;

  const TAILS = {
    ink: { x: 152, y: 164, cut: [[158,150],[196,156],[196,224],[130,224],[130,202],[146,190],[163,182],[166,178],[161,175],[150,174],[156,162]], root: [[146, 152], [170, 166], [160, 172], [142, 174], [140, 160]] },
    yuzu: { x: 164, y: 52, cut: [[167,29],[224,39],[224,81],[187,75],[183,63],[177,59],[167,57],[167,46]], root: [[155, 30], [170, 34], [172, 66], [160, 62], [154, 46]] },
    nori: { x: 166, y: 52, cut: [[167,34],[181,41],[197,47],[213,46],[225,55],[224,73],[207,78],[185,77],[180,69],[176,60],[170,57],[168,46]], root: [[154, 36], [170, 40], [172, 58], [158, 60]] },
    soot: { x: 170, y: 178, cut: [[174,165],[194,169],[215,181],[216,199],[211,217],[193,224],[169,224],[163,214],[165,200],[177,198],[184,197],[184,195],[179,192],[165,191],[170,180],[172,174]], root: [[160, 168], [174, 170], [170, 188], [158, 190]] },
    matcha: { x: 156, y: 168, cut: [[158,153],[174,156],[193,169],[197,188],[192,210],[171,224],[141,224],[133,214],[137,197],[154,194],[164,189],[166,185],[163,180],[150,175],[153,165]], root: [[142, 158], [158, 157], [152, 172], [140, 180]] },
    ramsay: { x: 136, y: 174, cut: [[139,161],[154,167],[169,180],[172,194],[166,211],[149,223],[124,224],[115,213],[118,200],[136,196],[144,191],[144,187],[140,182],[130,180],[134,171]], root: [[128, 164], [139, 165], [132, 178], [122, 184]] },
    albus: { x: 158, y: 143, cut: [[161,125],[178,132],[195,135],[212,131],[225,143],[221,157],[198,163],[175,162],[164,153],[164,146],[160,138],[160,133]], root: [[146, 124], [161, 130], [155, 137], [159, 150], [148, 146]] },
    disco: { x: 166, y: 148, cut: [[169,133],[186,141],[199,142],[215,138],[225,151],[219,166],[197,170],[176,168],[168,159],[168,149],[167,141]], root: [[154, 134], [169, 138], [163, 142], [164, 156], [156, 150]] },
  };

  function collectPictures(pictures) {
    const out = {};
    const merge = obj => {
      if (!obj || typeof obj !== 'object') return;
      Object.keys(obj).forEach(k => {
        const v = obj[k];
        if (typeof v === 'string' && v.length > 0 && isEligibleAsset(k)) out[k] = v;
      });
    };
    merge(window.BMW_ASSETS);
    merge(pictures);
    return out;
  }

  function makeImageEl(key, href) {
    const img = document.createElementNS(SVG_NS, 'image');
    img.setAttribute('id', `rgimg-${key}`);
    img.setAttribute('href', href);
    if (DIMS[key]) {
      const [w, h] = DIMS[key];
      img.setAttribute('width', String(w));
      img.setAttribute('height', String(h));
    } else {
      img.setAttribute('width', String(DEFAULT_DIM[0]));
      img.setAttribute('height', String(DEFAULT_DIM[1]));
      img.setAttribute('preserveAspectRatio', 'xMidYMid meet');
    }
    return img;
  }

  function defs(src) {
    let clips = '', art = '';
    const clip = (id, body) => { clips += `<clipPath id="rgc-${id}" clipPathUnits="userSpaceOnUse">${body}</clipPath>`; return `url(#rgc-${id})`; };
    const use = (key, attrs = '') => `<use href="#rgimg-${key}" ${attrs}/>`;
    Object.keys(src).forEach(k => {
      const href = escAttr(src[k]);
      if (DIMS[k]) {
        const [w, h] = DIMS[k];
        art += `<image id="rgimg-${k}" href="${href}" width="${w}" height="${h}"/>`;
      } else {
        art += `<image id="rgimg-${k}" href="${href}" width="${DEFAULT_DIM[0]}" height="${DEFAULT_DIM[1]}" preserveAspectRatio="xMidYMid meet"/>`;
      }
      registered.add(k);
    });
    Object.entries(TAILS).forEach(([k, t]) => {
      art += `<g id="rgimg-${k}_body"><g clip-path="${clip(k + '-body', without(t.cut))}">${use(k)}</g></g>`;
      art += `<g id="rgimg-${k}_tail"><g clip-path="${clip(k + '-tail', tailShape(t))}">${use(k)}</g></g>`;
    });
    // Yuzu awake: the dozing loaf with the head from the server-nap picture lifted on top, visor kept.
    const loaf = clip('yuzu-loaf', without([[-9, 38], [34, 38], [24, 58], [16, 72], [16, 96], [-9, 96]]));
    const head = clip('yuzu-head', `<path d="${poly([[19, 41], [38, 46], [56, 40], [76, 46], [99, 42], [100, 56], [98, 72], [103, 80], [102, 93], [94, 101], [80, 104], [60, 106], [40, 104], [27, 99], [18, 89], [15, 76], [19, 66], [26, 58], [20, 50]])}"/>`);
    const visor = clip('yuzu-visor', `<path d="${poly([[2, 82], [4, 73], [17, 62], [18, 54], [25, 49], [33, 49], [40, 44], [52, 41], [68, 43], [86, 49], [92, 56], [93, 62], [76, 70], [62, 73], [48, 83], [30, 88], [10, 88]])}"/>`);
    art += `<g id="rgimg-yuzu_up"><g clip-path="${loaf}">${use('yuzu_body')}</g><g transform="translate(-9 9)"><g clip-path="${head}">${use('yuzu_nap')}</g></g><g transform="matrix(.804 0 0 .796 3.4 2.2)"><g clip-path="${visor}">${use('yuzu')}</g></g></g>`;
    clip('bloop-stray', without([[-9, 60], [45, 60], [45, 140], [-9, 140]]));
    clip('ghost-stray', without([[200, -9], [230, -9], [230, 190], [200, 190]]));
    clip('nozzz', without([[20, -9], [80, -9], [80, 16], [46, 36], [20, 36]]));
    clip('nostray', without([[-9, 40], [12, 40], [12, 72], [-9, 72]]));
    clip('nodot', without([[34, 128], [72, 128], [72, 160], [34, 160]]));
    clip('box-slot', `<rect x="0" y="-40" width="260" height="260"/>`);
    return `<svg id="rg-defs" xmlns="${SVG_NS}" width="0" height="0" style="position:absolute;overflow:hidden" aria-hidden="true"><defs>${clips}${art}</defs></svg>`;
  }

  function registerMissing(src) {
    const svg = document.getElementById('rg-defs');
    if (!svg) return false;
    const defsEl = svg.querySelector('defs');
    if (!defsEl) return false;
    Object.keys(src).forEach(k => {
      if (registered.has(k) || document.getElementById(`rgimg-${k}`)) {
        registered.add(k);
        return;
      }
      defsEl.appendChild(makeImageEl(k, src[k]));
      registered.add(k);
    });
    if (!document.getElementById('rgc-box-slot')) {
      const cp = document.createElementNS(SVG_NS, 'clipPath');
      cp.setAttribute('id', 'rgc-box-slot');
      cp.setAttribute('clipPathUnits', 'userSpaceOnUse');
      const r = document.createElementNS(SVG_NS, 'rect');
      r.setAttribute('x', '0'); r.setAttribute('y', '-40'); r.setAttribute('width', '260'); r.setAttribute('height', '260');
      cp.appendChild(r);
      defsEl.appendChild(cp);
    }
    return true;
  }

  function hasAsset(key) {
    if (!key) return false;
    if (key === 'yuzu_up') return hasAsset('yuzu') && hasAsset('yuzu_nap');
    if (registered.has(key)) return true;
    const b = window.BMW_ASSETS;
    if (b && typeof b[key] === 'string' && b[key].length > 0 && isEligibleAsset(key)) {
      if (document.getElementById('rg-defs')) {
        registerMissing({ [key]: b[key] });
        return registered.has(key);
      }
    }
    return Boolean(document.getElementById(`rgimg-${key}`));
  }

  // ---------- the cats ----------
  // mouth: x,y,rx,ry = the painted mouth to cover; ox,oy = where a new one goes.
  const C = {
    mochi: { name: 'Chairman Mochi', food: null,
      eyes: [{ x: 44.6, y: 54, r: 4.3, rx: 6, ry: 6, fur: '#ffffff' }, { x: 87.2, y: 55.8, r: 4.3, rx: 6, ry: 6, fur: '#ffffff' }],
      mouth: { x: 63.5, y: 64.8, rx: 13, ry: 3.8, fur: '#ffffff', ox: 63.5, oy: 63, s: .65 } },
    ink: { name: 'Commissar Ink', food: [76, 104, 1.15],
      eyes: [{ x: 48, y: 63.5, r: 3.6, rx: 13, ry: 7.6, tilt: -8, fur: '#424141' }, { x: 93, y: 56.5, r: 3.6, rx: 14, ry: 7.8, tilt: -13, fur: '#424241' }],
      mouth: { x: 72, y: 76.6, rx: 11, ry: 4.4, fur: '#ffffff', ox: 71, oy: 74, s: .85 } },
    yuzu: { name: 'Inspector Yuzu', food: [6, 101, 1.05],
      eyes: [{ x: 26.5, y: 88, r: 3.6, rx: 8.5, ry: 5, tilt: 8, fur: '#f0b460' }, { x: 59, y: 90.5, r: 3.6, rx: 9.5, ry: 5, tilt: 6, fur: '#f0b460' }],
      mouth: { x: 41, y: 101.4, rx: 11.5, ry: 4.6, fur: '#fddfac', ox: 41, oy: 99, s: .65 } },
    nori: { name: 'Citizen Nori', food: [8, 106, 1],
      eyes: [{ x: 29, y: 101.8, r: 3.2, rx: 6, ry: 4, tilt: 8, fur: '#fcefd5' }, { x: 63, y: 104, r: 3.2, rx: 7, ry: 4, tilt: 4, fur: '#feefd2' }], mouth: null },
    soot: { name: 'Stoker Soot', food: [93, 132, 1.15],
      eyes: [{ x: 76.5, y: 70, r: 3.8, rx: 6, ry: 5.5, fur: '#57656c' }, { x: 118.3, y: 71, r: 3.8, rx: 6, ry: 5.5, fur: '#57646a' }],
      mouth: { x: 95.5, y: 81, rx: 9, ry: 5, fur: '#57646b', ox: 95.5, oy: 78, s: .75 } },
    biscuit: { name: 'Auditor Biscuit', food: [62, 82, 1],
      eyes: [{ x: 44, y: 54, r: 3.8, rx: 6, ry: 6, fur: '#aeaead' }],
      mouth: { x: 63, y: 64.6, rx: 10, ry: 3.8, fur: '#afafae', ox: 63, oy: 63, s: .65 } },
    matcha: { name: 'Director Matcha', food: [83, 114, 1.15],
      eyes: [{ x: 49.5, y: 61, r: 4.2, rx: 11, ry: 6, tilt: -8, fur: '#60c1c8', col: '#1c5f6c' }, { x: 93, y: 55.5, r: 4.2, rx: 12, ry: 6.5, tilt: -12, fur: '#62b8bd', col: '#1c5f6c' }],
      mouth: { x: 72, y: 74.8, rx: 9.5, ry: 4.4, fur: '#756251', ox: 72, oy: 73, s: .7 } },
    albus: { name: 'Big Whisker', food: [68, 70, 1.05],
      eyes: [{ x: 42.4, y: 45, r: 3.8, rx: 6.5, ry: 5.5, tilt: -20, fur: '#ffffff' }, { x: 76.6, y: 33, r: 3.6, rx: 6.5, ry: 5, tilt: -20, fur: '#ffffff' }],
      mouth: { x: 66.5, y: 48, rx: 13, ry: 4.6, tilt: -20, fur: '#ffffff', ox: 66, oy: 45.5, s: .8 } },
    wizard: { name: 'Wizard Bean', food: [64, 110, 1.1],
      eyes: [{ x: 43.5, y: 82.2, r: 3.4, rx: 9, ry: 4.4, tilt: -6, fur: '#dccfe6' }, { x: 86.5, y: 84, r: 3.4, rx: 9, ry: 4.4, tilt: 10, fur: '#ded1e5' }],
      mouth: { x: 63.5, y: 92, rx: 13, ry: 3.8, fur: '#ddcee5', ox: 63.5, oy: 90.5, s: .7 } },
    ramsay: { name: 'Chef Ramsay-Paws', food: [70, 128, 1.15],
      eyes: [{ x: 45.6, y: 83.2, r: 3.9, rx: 5.4, ry: 4.8, fur: '#fabd7d' }, { x: 79.6, y: 79.2, r: 3.9, rx: 5.4, ry: 4.6, fur: '#fabc7e' }],
      mouth: { x: 63.5, y: 94.6, rx: 9.5, ry: 4.6, fur: '#f8be7f', ox: 63, oy: 92, s: .85 } },
    ghost: { name: 'Cardboard Phantom', food: [73, 90, 1.1],
      eyes: [{ x: 53.5, y: 49, r: 6.6, rx: 11, ry: 14, tilt: 10, fur: '#fefefe' }, { x: 92.5, y: 49.3, r: 6.6, rx: 11, ry: 14, tilt: -10, fur: '#fffeff' }],
      mouth: { ox: 73, oy: 70, s: .9 } },
    disco: { name: 'Disco Mackerel', food: [86, 82, 1], eyes: null,
      mouth: { x: 81.5, y: 65.6, rx: 9, ry: 3.6, tilt: -10, fur: '#b0d5e9', ox: 81.5, oy: 63.5, s: .65 } },
    toner: { name: 'Toner', food: [69, 86, 1],
      eyes: [{ x: 51.8, y: 60.6, r: 3.5, rx: 5, ry: 5, fur: '#efdec4' }, { x: 89.2, y: 62.4, r: 3.5, rx: 5, ry: 5, fur: '#efdec5' }],
      mouth: { x: 69, y: 69.6, rx: 12, ry: 3.6, fur: '#efdec4', ox: 69, oy: 68, s: .65 } },
    bloop: { name: 'Bloop', food: [120, 116, 1.1],
      eyes: [{ x: 101, y: 80, r: 4.4, rx: 11.5, ry: 7.5, tilt: 8, fur: '#97adba' }, { x: 141, y: 73, r: 4.6, rx: 12, ry: 8.2, tilt: -18, fur: '#96abb9' }],
      mouth: { x: 120, y: 91.4, rx: 8.5, ry: 4.6, fur: '#96adbb', ox: 120, oy: 89, s: .7 } },
    mochi9: { name: 'Mochi-9', food: [45, 115, 1.1],
      eyes: [{ x: 23.5, y: 79.5, r: 4.5, rx: 6, ry: 6, fur: '#fcc7d9' }, { x: 70, y: 82, r: 4.5, rx: 6, ry: 6, fur: '#f9ccd7' }],
      mouth: { x: 44.5, y: 93.6, rx: 14, ry: 4.2, fur: '#fffffe', ox: 44.5, oy: 92, s: .8 } },
    overlord: { name: 'Overlord Biscuit', food: [86, 68, 1.05],
      eyes: [{ x: 54.6, y: 48.8, r: 3.4, rx: 6, ry: 3.8, tilt: -30, fur: '#f3ac6d' }, { x: 88, y: 33.6, r: 3.4, rx: 8, ry: 4.4, tilt: -20, fur: '#5f5755' }],
      mouth: { x: 79, y: 50, rx: 13, ry: 4.4, tilt: -22, fur: '#fefefe', ox: 78, oy: 47.5, s: .75 } },
  };

  // ---------- states ----------
  // anim = how the body moves, tail = how the tail moves, art = which picture (default: the cat's own).
  function states(cat, o = {}) {
    const pet = o.pet || 'closed', idleAnim = o.idle || 'breathe';
    return Object.assign({
      idle: { anim: idleAnim, face: () => (o.sleepyEyes ? '' : blink(cat)) },
      petted: { anim: 'purr', tail: 'slow', face: () => eyes(cat, pet), fx: o.hearts === false ? 'calm' : 'love' },
      eating: { anim: 'chew', tail: 'slow', face: () => eyes(cat, o.eat || pet) + mouth(cat.mouth, 'open', 1), over: () => nigiri(cat.food) },
      grumpy: { anim: 'grump', tail: 'lash', face: () => eyes(cat, 'angry') + mouth(cat.mouth, 'frown'), fx: 'angry' },
      impatient: { anim: idleAnim, tail: 'swish', face: () => eyes(cat, 'half') + mouth(cat.mouth, 'frown') },
      held: { anim: 'held', tail: 'lash', face: () => eyes(cat, o.held || 'wide') + mouth(cat.mouth, 'open', .85), fx: 'held' },
      asleep: { anim: 'sleep', tail: 'still', face: () => eyes(cat, 'closed'), fx: 'sleep' },
      play: { anim: 'pounce', tail: 'lash', face: () => eyes(cat, 'wide') },
    }, o.over);
  }

  const inkBrows = line('M34 52 L58 60', 3.4) + line('M80 54 L104 44', 3.4);
  const S = {};
  const m = C.mochi;
  S.mochi = states(m, { over: {
    petted: { art: 'mochi_petting', clip: 'nostray', k: 1.1, anim: 'purr' },
    eating: { art: 'mochi_eating', k: .87, anim: 'chew' },
    grumpy: { art: 'mochi_angry', k: 1.04, anim: 'grump', over: () => tie },
    held: { anim: 'held', face: () => eyes(m, 'squish') + mouth(m.mouth), fx: 'held' },
    play: { art: 'mochi_zoom', k: 1.1, anim: 'zoom' },
    hide: { art: 'mochi_box', k: .95, anim: 'peek' },
    box: { art: 'mochi_box', k: .95, anim: 'peek' },
    mitten: { art: 'act_mitten_pet_v5', k: .92, anim: 'purr', fx: 'love' },
  } });
  const ik = C.ink;
  S.ink = states(ik, { hearts: false, over: {
    idle: { anim: 'breathe', tail: 'swish', face: () => eyes(ik, 'dead') + mouth(ik.mouth, 'flat') },
    petted: { anim: 'purr', tail: 'slow', face: () => eyes(ik, 'dead') + mouth(ik.mouth, 'flat'), fx: 'calm' },
    eating: { anim: 'chew', tail: 'slow', face: () => eyes(ik, 'dead') + mouth(ik.mouth, 'open', .85), over: () => nigiri(ik.food) },
    grumpy: { anim: 'grump', tail: 'lash', face: () => inkBrows + mouth(ik.mouth, 'open', 1.15, true), fx: 'angry' },
    impatient: { anim: 'breathe', tail: 'lash', face: () => inkBrows },
    held: { anim: 'held', tail: 'lash', face: () => eyes(ik, 'dead') + mouth(ik.mouth, 'flat'), fx: 'held' },
    play: { art: 'ink_laser', clip: 'nodot', k: 1.05, anim: 'pounce', over: () => `<g class="rg-laser"><ellipse cx="53" cy="137" rx="9" ry="4" fill="#E0353C"/><ellipse cx="53" cy="137" rx="16" ry="7" fill="none" stroke="#E0353C" stroke-width="2" opacity=".6"/></g>` },
    laser: { art: 'ink_laser', clip: 'nodot', k: 1.05, anim: 'pounce', over: () => `<g class="rg-laser"><ellipse cx="53" cy="137" rx="9" ry="4" fill="#E0353C"/><ellipse cx="53" cy="137" rx="16" ry="7" fill="none" stroke="#E0353C" stroke-width="2" opacity=".6"/></g>` },
    drone: { art: 'act_drone_stare_v5', k: 1, anim: 'breathe', over: () => inkDroneEyes() + beretOverlay(143, 13, -4, .95) },
  } });
  // Yuzu is the sunbeam napper: heavy lids, flat mouth, nothing energetic.
  const y = C.yuzu;
  S.yuzu = states(y, { over: {
    idle: { anim: 'doze', tail: 'slow' },
    petted: { anim: 'doze', tail: 'slow', fx: 'calm' },
    eating: { art: 'yuzu_up', anim: 'munch', tail: 'slow', face: () => eyes(y, 'half') + mouth(y.mouth, 'open', .85), over: () => nigiri(y.food, 'rg-food rg-slowfood') },
    grumpy: { art: 'yuzu_up', anim: 'grump', tail: 'lash', face: () => eyes(y, 'angry') + mouth(y.mouth, 'frown'), fx: 'angry' },
    impatient: { art: 'yuzu_up', anim: 'doze', tail: 'swish', face: () => eyes(y, 'half') + mouth(y.mouth, 'flat') },
    held: { art: 'yuzu_up', anim: 'dangle', tail: 'slow', face: () => eyes(y, 'half') + mouth(y.mouth, 'flat') },
    asleep: { art: 'yuzu_nap', clip: 'nozzz', k: .95, anim: 'sleep', fx: 'sleep' },
    play: { art: 'yuzu_up', anim: 'doze', tail: 'swish', face: () => patch(y.eyes[0]) + eye('half', y.eyes[0], -1) + patch(y.eyes[1]) + eye('closed', y.eyes[1], 1) + mouth(y.mouth, 'flat') },
    box: { art: 'act_box_butt_v5', k: .92, anim: 'peek' },
    hide: { art: 'act_box_butt_v5', k: .92, anim: 'peek' },
  } });

  const n = C.nori;
  S.nori = states(n, { sleepyEyes: true, hearts: false, held: 'half', over: {
    idle: { anim: 'doze', tail: 'slow' },
    petted: { anim: 'doze', tail: 'slow', face: () => eyes(n, 'half'), fx: 'calm' },
    eating: { anim: 'chew', tail: 'swish', face: () => eyes(n, 'half'), over: () => nigiri(n.food) },
    asleep: { anim: 'sleep', tail: 'still', fx: 'sleep' },
    server: { art: 'act_server_loaf_v5', k: .92, anim: 'sleep', fx: 'sleep' },
    // "I just like watching the little plates go round."
    play: { anim: 'doze', tail: 'slow', face: () => n.eyes.map(patch).join('') + `<g class="rg-look">${n.eyes.map((e, i) => eye('half', e, i ? 1 : -1)).join('')}</g>`,
      over: () => `<g class="rg-pass"><ellipse cx="0" cy="124" rx="24" ry="6" fill="#BFE6F5" stroke="${INK}" stroke-width="2.4"/>${nigiri([0, 113, .9], '')}</g>` },
  } });

  const so = C.soot;
  S.soot = states(so, { hearts: false, over: {
    idle: { anim: 'breathe', tail: 'swish', over: () => sootCam() },
    petted: { anim: 'purr', tail: 'slow', face: () => eyes(so, 'dot') + mouth(so.mouth, 'flat'), over: () => sootCam(), fx: 'calm' },
    eating: { anim: 'chew', tail: 'slow', face: () => eyes(so, 'dot') + mouth(so.mouth, 'open', .85), over: () => sootCam() + nigiri(so.food) },
    grumpy: { anim: 'grump', tail: 'lash', face: () => eyes(so, 'dot') + mouth(so.mouth, 'frown'), over: () => sootCam(), fx: 'angry' },
    impatient: { anim: 'breathe', tail: 'swish', face: () => eyes(so, 'dot') + mouth(so.mouth, 'flat'), over: () => sootCam() },
    held: { anim: 'held', tail: 'lash', face: () => eyes(so, 'dot') + mouth(so.mouth, 'flat'), over: () => sootCam(), fx: 'held' },
    asleep: { anim: 'sleep', tail: 'still', face: () => eyes(so, 'closed'), over: () => sootCam(), fx: 'sleep' },
    play: { anim: 'breathe', tail: 'swish', face: () => eyes(so, 'dot'), over: () => sootCam() + puff(96, 2, 0, 7) + puff(108, -2, .8, 9) + puff(84, -4, 1.6, 6) },
  } });

  const b = C.biscuit;
  const lens = (fill, cls = '') => `<rect class="${cls}" x="81" y="49.5" width="10.5" height="10.5" rx="3" fill="${fill}"/>`;
  S.biscuit = states(b, { hearts: false, over: {
    idle: { anim: 'breathe', face: () => lens('#FF2D2D', 'rg-flash') },
    petted: { anim: 'purr', tail: 'slow', face: () => eyes(b, 'dot') + mouth(b.mouth, 'flat') + lens('#FF2D2D', 'rg-flash'), fx: 'calm' },
    eating: { anim: 'chew', tail: 'slow', face: () => eyes(b, 'dot') + mouth(b.mouth, 'open', .85), over: () => nigiri(b.food) },
    grumpy: { anim: 'grump', face: () => eyes(b, 'angry') + mouth(b.mouth, 'frown') + lens('#FF2D2D', 'rg-flash'), fx: 'angry' },
    impatient: { anim: 'breathe', tail: 'swish', face: () => eyes(b, 'dot') + mouth(b.mouth, 'frown') + lens('#FF2D2D', 'rg-flash') },
    held: { anim: 'held', tail: 'lash', face: () => eyes(b, 'dot') + mouth(b.mouth, 'flat') + lens('#FF2D2D', 'rg-flash'), fx: 'held' },
    asleep: { anim: 'sleep', face: () => eyes(b, 'closed') + `<g opacity=".65">${lens('#3a1a1a')}</g>`, fx: 'sleep' },
    play: { anim: 'breathe', face: () => eyes(b, 'dot') + lens('#FF2D2D', 'rg-flash'), over: () => `<g class="rg-scan" style="transform-origin:86px 55px"><path d="M86 55 L40 122 L76 130Z" fill="#FF5A5A" opacity=".32"/></g>` },
  } });

  const mt = C.matcha;
  const visor = (cls, fill, op) => `<path class="${cls}" d="M27 53 L111 38 L115 55 Q92 68 76 61 Q68 59 62 63 Q52 72 29 69Z" fill="${fill}" opacity="${op}"/>`;
  const visorGlint = () => `<g class="rg-sweep"><path d="M36 52 L46 50 L42 70 L32 69Z" fill="#fff" opacity=".75"/></g>`;
  S.matcha = states(mt, { hearts: false, over: {
    petted: { anim: 'breathe', tail: 'slow', face: () => eyes(mt, 'angry') + mouth(mt.mouth, 'flat'), over: visorGlint, fx: 'calm' },
    eating: { anim: 'chew', tail: 'slow', face: () => eyes(mt, 'angry') + mouth(mt.mouth, 'open', .85), over: () => nigiri(mt.food) },
    grumpy: { anim: 'grump', tail: 'lash', face: () => visor('rg-flash', '#FF4444', .55) + eyes(mt, 'angry') + mouth(mt.mouth, 'frown'), fx: 'angry' },
    held: { anim: 'held', tail: 'lash', face: () => eyes(mt, 'angry') + mouth(mt.mouth, 'frown'), fx: 'held' },
    play: { anim: 'breathe', tail: 'swish', face: () => eyes(mt, 'angry') + mouth(mt.mouth, 'frown'), over: visorGlint },
  } });

  const al = C.albus;
  S.albus = states(al, { pet: 'derp', over: {
    idle: { anim: 'breathe', tail: 'swish', face: () => eyes(al, 'derp') + blep(al.mouth, 1.05) },
    petted: { anim: 'purr', tail: 'slow', face: () => eyes(al, 'derp') + blep(al.mouth, 1.25), fx: 'love' },
    eating: { anim: 'chew', tail: 'slow', face: () => eyes(al, 'derp') + mouth(al.mouth, 'open', 1.05), over: () => nigiri(al.food) },
    // "Big Whisker is watching you slice."
    play: { anim: 'breathe', tail: 'swish', face: () => al.eyes.map(patch).join('') + `<g class="rg-look">${al.eyes.map((e, i) => eye('derp', e, i ? 1 : -1)).join('')}</g>` + blep(al.mouth, 1.1) },
    squish: { art: 'act_squish', k: .76, anim: 'held', fx: 'held', over: () => crownOverlay(104, 16, -22, .80) },
    held: { art: 'act_squish', k: .76, anim: 'held', fx: 'held', over: () => crownOverlay(104, 16, -22, .80) },
  } });

  const wz = C.wizard;
  const glitter = () => spark(30, 30, 0, '#FFD75E') + spark(150, 22, .5, '#C9A7F0', 1.2) + spark(190, 60, 1, '#8FE3D0') + spark(10, 80, .3, '#F59AA5', .8) + spark(120, 6, .8, '#FFD75E', .8);
  S.wizard = states(wz, { sleepyEyes: true, held: 'wide', over: {
    petted: { anim: 'purr', face: () => eyes(wz, 'happy'), fx: 'love' },
    asleep: { anim: 'sleep', fx: 'sleep' },
    play: { anim: 'breathe', face: () => eyes(wz, 'dot'), over: glitter },
  } });

  const rm = C.ramsay;
  S.ramsay = states(rm, { hearts: false, over: {
    // His painted scowl stays; grumpy is him shouting.
    grumpy: { anim: 'grump', tail: 'lash', face: () => mouth(rm.mouth, 'open', 1.5, true), fx: 'angry' },
    impatient: { anim: 'grump', tail: 'lash' },
    held: { anim: 'held', tail: 'lash', face: () => mouth(rm.mouth, 'open', 1.1, true), fx: 'held' },
    play: { anim: 'breathe', tail: 'swish', over: () => nigiri([70, 128, 1.15], 'rg-toss') },
  } });

  const g = C.ghost;
  S.ghost = states(g, { pet: 'happy', idle: 'float', held: 'squish', over: {
    grumpy: { anim: 'boo', face: () => eyes(g, 'angry') + mouth(g.mouth, 'open', 1.4), fx: 'angry' },
    play: { anim: 'peekaboo', face: () => blink(g) },
  } });

  const d = C.disco;
  S.disco = states(d, { sleepyEyes: true, over: {
    idle: { anim: 'groove', tail: 'swish' },
    impatient: { anim: 'breathe', tail: 'lash', face: () => mouth(d.mouth, 'frown') },
    grumpy: { anim: 'grump', tail: 'lash', face: () => mouth(d.mouth, 'frown') + line('M56 38 L76 46', 3.4) + line('M98 40 L116 30', 3.4), fx: 'angry' },
    play: { anim: 'dance', tail: 'lash', over: () => ['#FF6FAE', '#FFD75E', '#6FD6FF', '#9BE37A', '#C9A7F0'].map((c, i) => `<circle class="rg-lights" style="animation-delay:${i * .24}s" cx="${[20, 196, 180, 40, 118][i]}" cy="${[110, 30, 112, 150, 6][i]}" r="10" fill="${c}"/>`).join('') },
  } });

  const t = C.toner;
  S.toner = states(t, { pet: 'happy', over: {
    drone: { art: 'act_drone_stare_v5', k: 1, anim: 'breathe' },
    // Junior shredder intern.
    play: { anim: 'wiggle', face: () => eyes(t, 'happy'), over: () => [[18, 0, '#fff'], [52, .5, '#F59AA5'], [96, .2, '#fff'], [128, .9, '#BFE6F5'], [164, .4, '#fff'], [190, 1.1, '#FCE39D']].map(([x, dl, c]) => shred(x, 10, dl, c)).join('') },
  } });

  const bl = C.bloop;
  S.bloop = states(bl, { hearts: true, over: {
    // Hydration officer: bubbles in the helmet.
    play: { anim: 'breathe', face: () => eyes(bl, 'happy'), over: () => puff(96, 96, 0, 4, '#DDF4FF', '#4E86B0') + puff(150, 92, .7, 5.5, '#DDF4FF', '#4E86B0') + puff(112, 64, 1.4, 3.5, '#DDF4FF', '#4E86B0') },
  } });

  S.mochi9 = states(C.mochi9, { pet: 'happy', idle: 'float', over: { play: { anim: 'zoom', face: () => eyes(C.mochi9, 'happy') } } });

  const ov = C.overlord;
  S.overlord = states(ov, { sleepyEyes: true, over: {
    play: { anim: 'breathe', face: () => eyes(ov, 'happy'), over: () => spark(10, 24, 0) + spark(52, 2, .5, '#FFD75E', 1.2) + spark(34, -8, 1, '#FFD75E', .8) },
  } });

  // ---------- dynamic pose_<id>_<pose> upgrade resolver ----------
  function resolvePoseOverride(id, state) {
    const poseMap = {
      eating: { suffix: 'eat', anim: 'chew' },
      box: { suffix: 'box', anim: 'peek' },
      hide: { suffix: 'box', anim: 'peek' },
      server: { suffix: 'server', anim: 'sleep', fx: 'sleep' },
      zoom: { suffix: 'zoom', anim: 'zoom' },
      play: { suffix: 'zoom', anim: 'zoom' },
      petted: { suffix: 'pet', anim: 'purr', fx: 'love' },
      laser: { suffix: 'laser', anim: 'pounce' },
      mitten: { suffix: 'mitten', anim: 'purr', fx: 'love' },
      drone: { suffix: 'drone', anim: 'breathe' },
      squish: { suffix: 'squish', anim: 'held', fx: 'held' },
    };
    if (state === 'asleep') {
      // Keep dedicated nap art (e.g. yuzu_nap) when present; otherwise upgrade asleep to pose_<id>_server.
      const hasDedicatedNap = (id === 'yuzu' && hasAsset('yuzu_nap'));
      if (!hasDedicatedNap) {
        const key = `pose_${id}_server`;
        if (hasAsset(key)) return { art: key, k: poseScale(key), anim: 'sleep', fx: 'sleep' };
      }
      return null;
    }
    const spec = poseMap[state];
    if (!spec) return null;
    const key = `pose_${id}_${spec.suffix}`;
    if (!hasAsset(key)) return null;
    return { art: key, k: poseScale(key), anim: spec.anim, fx: spec.fx };
  }

  // ---------- per-cat personality overrides for composed toy scenes ----------
  // Ensures deadpan/sleepy/stern/derpy cats never fall back to bubbly generic faces.
  function toyPersona(id, scene) {
    if (id === 'ink') return {
      anim: scene === 'server' ? 'sleep' : scene === 'mitten' ? 'purr' : scene === 'squish' ? 'held' : scene === 'box' || scene === 'hide' ? 'peek' : 'breathe',
      tail: scene === 'server' ? 'still' : scene === 'squish' ? 'lash' : 'swish',
      fx: scene === 'mitten' ? 'calm' : null,
      face: c => eyes(c, scene === 'server' ? 'closed' : 'dead') + mouth(c.mouth, 'flat'),
    };
    if (id === 'albus') return {
      anim: scene === 'server' ? 'sleep' : scene === 'mitten' ? 'purr' : scene === 'squish' ? 'held' : scene === 'box' || scene === 'hide' ? 'peek' : 'breathe',
      tail: scene === 'server' ? 'still' : 'slow',
      face: c => eyes(c, 'derp') + blep(c.mouth, 1.15),
    };
    if (id === 'yuzu') return {
      anim: scene === 'server' ? 'sleep' : scene === 'squish' ? 'dangle' : 'doze',
      tail: scene === 'server' ? 'still' : 'slow',
      fx: scene === 'mitten' ? 'calm' : null,
      face: c => eyes(c, scene === 'laser' || scene === 'squish' ? 'half' : 'closed') + mouth(c.mouth, 'flat'),
    };
    if (id === 'nori') return {
      anim: scene === 'server' ? 'sleep' : scene === 'box' || scene === 'hide' ? 'peek' : scene === 'squish' ? 'held' : 'doze',
      tail: scene === 'server' ? 'still' : 'slow',
      fx: scene === 'mitten' ? 'calm' : null,
      face: c => eyes(c, 'half'),
    };
    if (id === 'matcha') return {
      anim: scene === 'server' ? 'sleep' : scene === 'box' || scene === 'hide' ? 'peek' : scene === 'squish' ? 'held' : 'breathe',
      tail: scene === 'server' ? 'still' : scene === 'laser' ? 'lash' : 'swish',
      fx: scene === 'mitten' ? 'calm' : null,
      face: c => eyes(c, scene === 'server' ? 'half' : 'angry') + mouth(c.mouth, scene === 'server' ? 'flat' : 'frown'),
      over: () => visorGlint(),
    };
    if (id === 'biscuit') return {
      anim: scene === 'server' ? 'sleep' : scene === 'box' || scene === 'hide' ? 'peek' : scene === 'squish' ? 'held' : 'breathe',
      tail: 'still',
      fx: scene === 'mitten' ? 'calm' : null,
      face: c => eyes(c, 'dot') + mouth(c.mouth, 'flat') + (scene === 'server' ? `<g opacity=".55">${lens('#4a1919')}</g>` : lens('#FF2D2D', 'rg-flash')),
      over: () => (scene === 'laser' || scene === 'drone') ? `<g class="rg-scan" style="transform-origin:86px 55px"><path d="M86 55 L40 122 L76 130Z" fill="#FF5A5A" opacity=".3"/></g>` : '',
    };
    if (id === 'soot') return {
      anim: scene === 'server' ? 'sleep' : scene === 'box' || scene === 'hide' ? 'peek' : scene === 'squish' ? 'held' : scene === 'mitten' ? 'purr' : 'breathe',
      tail: scene === 'server' ? 'still' : 'swish',
      fx: scene === 'mitten' ? 'calm' : null,
      face: c => eyes(c, 'dot') + mouth(c.mouth, 'flat'),
      over: () => sootCam(),
    };
    return null;
  }

  // ---------- per-cat rigged toy compositor ----------
  function catSpriteLayer(id, { anim = 'breathe', tail = 'swish', face = null, over = null } = {}) {
    const cat = C[id];
    const hasBase = hasAsset(id);
    if (!hasBase) return '';
    const [bw, bh] = dimsOf(id);
    const hasTail = Boolean(TAILS[id] && hasAsset(id + '_tail') && hasAsset(id + '_body'));
    const clip = (id === 'bloop' || id === 'ghost') ? id + '-stray' : '';
    let art = '';
    if (hasTail) art += `<g class="rg-tail rg-tail-${tail}" style="transform-origin:${TAILS[id].x}px ${TAILS[id].y}px"><use href="#rgimg-${id}_tail"/></g>`;
    const body = `<use href="#rgimg-${hasTail ? id + '_body' : id}"/>`;
    art += clip ? `<g clip-path="url(#rgc-${clip})">${body}</g>` : body;
    if (face) art += face(cat);
    if (over) art += over(cat);
    return `<g class="rg-body rg-${anim}" style="transform-origin:${bw / 2}px ${bh}px">${art}</g>`;
  }

  function composeToyScene(id, scene, staticMode) {
    const cat = C[id];
    const [bw, bh] = dimsOf(id);
    const p = toyPersona(id, scene);
    const spriteFor = defaults => catSpriteLayer(id, {
      anim: (p && p.anim) || defaults.anim,
      tail: (p && p.tail) || defaults.tail,
      face: (p && p.face) || defaults.face,
      over: p && p.over,
    });
    if (scene === 'box' || scene === 'hide') {
      const k = Number(Math.min(148 / bw, 152 / bh, .88).toFixed(3));
      const eyeY = cat.eyes && cat.eyes.length ? cat.eyes.reduce((a, e) => a + e.y, 0) / cat.eyes.length : bh * .4;
      const ox = Number((130 - bw * k / 2).toFixed(1));
      const oy = Number(Math.max(20, Math.min(168 - bh * k, 128 - eyeY * k)).toFixed(1));
      const sprite = spriteFor({ anim: 'peek', tail: 'still', face: c => eyes(c, 'wide') });
      const back =
        `<path d="M60 144 L40 124 L118 122 L128 144 Z" fill="#C99A65" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="M132 144 L142 122 L218 124 L200 144 Z" fill="#C99A65" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
        `<rect x="60" y="144" width="140" height="82" fill="#A87C4F" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`;
      const front =
        `<rect x="60" y="160" width="140" height="68" fill="#DEB37D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
        `<path d="M56 160 L204 160 L212 184 L48 184 Z" fill="#E8C18D" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>` +
        `<rect x="118" y="184" width="24" height="22" rx="2" fill="#F2E2BE" stroke="${INK}" stroke-width="2" opacity=".9"/>` +
        `<g transform="translate(154 192) rotate(-6)"><rect x="0" y="0" width="26" height="22" rx="1.5" fill="#FFF199" stroke="${INK}" stroke-width="1.8"/><path d="M4 7 H20 M4 13 H16" stroke="#C7A84A" stroke-width="1.6" stroke-linecap="round"/></g>`;
      return back + `<g clip-path="url(#rgc-box-slot)"><g transform="translate(${ox} ${oy}) scale(${k})">${sprite}</g></g>` + front;
    }
    if (scene === 'server') {
      const serverArt = hasAsset('toy_server_v5')
        ? `<g transform="translate(58 76) scale(0.70)"><use href="#rgimg-toy_server_v5"/></g>`
        : serverFallbackSVG();
      const k = Number(Math.min(130 / bw, 96 / bh, .72).toFixed(3));
      const ox = Number((130 - bw * k / 2).toFixed(1));
      const oy = Number((126 - bh * k).toFixed(1));
      const sprite = spriteFor({ anim: 'sleep', tail: 'still', face: c => eyes(c, 'closed') });
      const steam = puff(82, 92, 0, 6) + puff(176, 86, .8, 7) + puff(116, Math.max(46, oy - 2), 1.5, 5);
      return serverArt +
        `<g transform="translate(${ox} ${oy}) scale(${k})">${sprite}</g>` +
        steam + FX.sleep(Math.max(20, oy - 6));
    }
    if (scene === 'mitten') {
      const k = Number(Math.min(176 / bw, 166 / bh, .92).toFixed(3));
      const ox = Number((140 - bw * k / 2).toFixed(1));
      const oy = Number((232 - bh * k).toFixed(1));
      const pivotX = 30, pivotY = Number(Math.max(36, oy - 12).toFixed(1));
      const handX = 128, handY = Number(Math.max(24, oy + 14).toFixed(1));
      const elbowX = Number(((pivotX + handX) * .48).toFixed(1)), elbowY = Number((Math.min(pivotY, handY) - 18).toFixed(1));
      const armMotion = staticMode ? '' : `<animateTransform attributeName="transform" type="rotate" values="-8 ${pivotX} ${pivotY};9 ${pivotX} ${pivotY};-8 ${pivotX} ${pivotY}" dur="1.15s" repeatCount="indefinite"/>`;
      const arm =
        `<g>${armMotion}` +
        `<path d="M${pivotX} ${pivotY} Q${elbowX} ${elbowY} ${handX - 8} ${handY}" fill="none" stroke="${INK}" stroke-width="18" stroke-linecap="round"/>` +
        `<path d="M${pivotX} ${pivotY} Q${elbowX} ${elbowY} ${handX - 8} ${handY}" fill="none" stroke="#C5DCEB" stroke-width="12" stroke-linecap="round"/>` +
        `<circle cx="${pivotX}" cy="${pivotY}" r="12" fill="#9BBAD0" stroke="${INK}" stroke-width="2.8"/>` +
        `<circle cx="${pivotX}" cy="${pivotY}" r="4.5" fill="#E3F0F8" stroke="${INK}" stroke-width="1.8"/>` +
        `<g transform="translate(${handX} ${handY}) rotate(8)">` +
        `<path d="M-24 -8 C-26 -20 -4 -22 14 -14 C24 -9 26 6 12 10 L-12 10 C-22 10 -24 2 -24 -8 Z" fill="#F8AFC3" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/>` +
        `<path d="M-12 8 C-14 16 -2 18 4 10" fill="#F8AFC3" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>` +
        `<path d="M-14 -8 L-10 4 M-4 -10 L-1 3" fill="none" stroke="#D16F89" stroke-width="1.8" stroke-dasharray="2.5 2.5" stroke-linecap="round"/>` +
        `</g></g>`;
      const sprite = spriteFor({ anim: 'purr', tail: 'slow', face: c => eyes(c, 'happy') });
      const fxName = (p && p.fx) || 'love';
      return `<g transform="translate(${ox} ${oy}) scale(${k})">${sprite}</g>` + arm + FX[fxName](Math.max(20, oy - 8));
    }
    if (scene === 'laser') {
      const k = Number(Math.min(182 / bw, 178 / bh, .94).toFixed(3));
      const ox = Number((144 - bw * k / 2).toFixed(1));
      const oy = Number((232 - bh * k).toFixed(1));
      const beamPulse = staticMode ? '' : `<animate attributeName="opacity" values="0.16;0.34;0.16" dur="0.9s" repeatCount="indefinite"/>`;
      const dotPulse = staticMode ? '' : `<animate attributeName="r" values="6;8.5;6" dur="0.65s" repeatCount="indefinite"/>`;
      const sprite = spriteFor({ anim: 'pounce', tail: 'lash', face: c => eyes(c, 'wide') });
      const laser =
        `<path class="rg-beam" d="M12 40 L54 222" fill="none" stroke="#FF4A52" stroke-width="2.4" stroke-linecap="round" opacity=".24">${beamPulse}</path>` +
        `<g class="rg-laser">` +
        `<ellipse cx="54" cy="222" rx="16" ry="7" fill="none" stroke="#E0353C" stroke-width="2" opacity=".6"/>` +
        `<circle cx="54" cy="222" r="7" fill="#FF2D3A">${dotPulse}</circle>` +
        `<circle cx="54" cy="222" r="3" fill="#FFD1D4"/>` +
        `</g>`;
      return `<g transform="translate(${ox} ${oy}) scale(${k})">${sprite}</g>` + laser;
    }
    if (scene === 'drone') {
      const k = Number(Math.min(156 / bw, 152 / bh, .84).toFixed(3));
      const ox = Number((160 - bw * k / 2).toFixed(1));
      const oy = Number((232 - bh * k).toFixed(1));
      const catTop = Math.max(40, oy + 10), catBot = Math.min(224, oy + bh * k * .82);
      const hover = staticMode ? '' : `<animateTransform attributeName="transform" type="translate" values="0 -4;0 4;0 -4" dur="2.6s" repeatCount="indefinite"/>`;
      const scanPulse = staticMode ? '' : `<animate attributeName="opacity" values="0.20;0.42;0.20" dur="1.6s" repeatCount="indefinite"/>`;
      const droneGraphic = hasAsset('prop_drone_v5')
        ? `<g transform="translate(114 48) scale(-0.48 0.48)"><use href="#rgimg-prop_drone_v5"/></g>`
        : droneFallbackSVG();
      const beam =
        `<polygon points="74,84 ${Math.round(ox + 8)},${Math.round(catTop)} ${Math.round(ox + bw * k * .78)},${Math.round(catBot)}" fill="#5CE1FF" opacity=".28">${scanPulse}</polygon>` +
        `<line x1="${Math.round(ox + 12)}" y1="${Math.round((catTop + catBot) / 2)}" x2="${Math.round(ox + bw * k * .76)}" y2="${Math.round((catTop + catBot) / 2)}" stroke="#8EF0FF" stroke-width="2" stroke-dasharray="5 4" opacity=".65"/>`;
      const sprite = spriteFor({ anim: 'breathe', tail: 'swish', face: c => eyes(c, 'wide') });
      return `<g transform="translate(${ox} ${oy}) scale(${k})">${sprite}</g>` +
        `<g>${hover}${beam}${droneGraphic}</g>`;
    }
    if (scene === 'squish') {
      const sx = .78, sy = 1.1;
      const k = Number(Math.min(168 / bw, 192 / (bh * sy), .9).toFixed(3));
      const visW = bw * k * sx;
      const cx = Number((212 - visW / 2).toFixed(1));
      const oy = Number((230 - bh * k * sy).toFixed(1));
      const baseY = 230;
      const glass =
        `<rect x="211" y="24" width="12" height="210" rx="4" fill="#DDF4FF" fill-opacity=".55" stroke="#6FAEC7" stroke-width="2.4"/>` +
        `<path d="M215 40 L215 92 M218 118 L218 156" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".8"/>`;
      const sprite = spriteFor({ anim: 'held', tail: 'lash', face: c => eyes(c, 'squish') + mouth(c.mouth, 'open', .85) });
      return `<g transform="translate(${cx} ${baseY}) scale(${sx} ${sy}) translate(${-bw * k / 2} ${-bh * k}) scale(${k})">${sprite}</g>` +
        glass + FX.held(Math.max(20, oy - 6));
    }
    return '';
  }

  // ---------- render ----------
  window.rigInit = function (pictures) {
    const src = collectPictures(pictures);
    if (!document.getElementById('rg-defs')) {
      registered.clear();
      document.body.insertAdjacentHTML('afterbegin', defs(src));
    } else {
      registerMissing(src);
    }
  };

  // stage: draw on the full 260x250 stage with a floor shadow. Otherwise the box frames the cat's own
  // picture exactly as the old <img> did, and other poses may spill past it.
  window.rigSVG = function (id, state, size = 132, { stage = false, filter = '' } = {}) {
    const cat = C[id];
    if (!cat) return '';
    // Keep definitions up to date if BMW_ASSETS gained optional pose art after rigInit().
    const defsEl = document.getElementById('rg-defs');
    if (defsEl && window.BMW_ASSETS) {
      const missing = {};
      Object.keys(window.BMW_ASSETS).forEach(k => {
        if (isEligibleAsset(k) && !registered.has(k) && typeof window.BMW_ASSETS[k] === 'string' && window.BMW_ASSETS[k].length > 0) {
          missing[k] = window.BMW_ASSETS[k];
        }
      });
      if (Object.keys(missing).length) registerMissing(missing);
    }
    const [bw, bh] = dimsOf(id), box = Math.max(bw, bh);
    const vb = stage ? '0 0 260 250' : `${130 - box / 2} ${232 - bh / 2 - box / 2} ${box} ${box}`;
    const staticMode = size <= 50;
    // Which toy is painted into this picture, so the house can put its own copy away.
    const toyOf = art => !art ? null
      : /^pose_.*_box$/.test(art) || art === 'mochi_box' || art === 'act_box_butt_v5' ? 'box'
      : /^pose_.*_server$/.test(art) || art === 'act_server_loaf_v5' || art === 'yuzu_nap' ? 'server'
      : art === 'act_mitten_pet_v5' ? 'mitten'
      : /^pose_.*_laser$/.test(art) || art === 'ink_laser' ? 'laser' : null;
    const withToy = (svg, toy) => toy ? svg.replace('<svg ', `<svg data-toy="${toy}" `) : svg;
    const svgOpen = `<svg class="rg${staticMode ? ' rg-still' : ''}" width="${size}" height="${size}" viewBox="${vb}" role="img" aria-label="${escAttr(cat.name)}"${filter ? ` style="filter:${escAttr(filter)}"` : ''}>` +
      (stage ? '<ellipse cx="130" cy="233" rx="92" ry="9" fill="rgba(74,55,40,.18)"/>' : '');

    // 1. Dynamic pose_<id>_<pose> overrides (highest priority)
    const dyn = resolvePoseOverride(id, state);
    if (dyn && hasAsset(dyn.art)) {
      const [w, h] = dimsOf(dyn.art), k = dyn.k || 1;
      const ox = 130 - w * k / 2, oy = 232 - h * k;
      return withToy(svgOpen, toyOf(dyn.art)) +
        `<g transform="translate(${ox} ${oy}) scale(${k})"><g class="rg-body rg-${dyn.anim}" style="transform-origin:${w / 2}px ${h}px"><use href="#rgimg-${dyn.art}"/></g></g>` +
        (dyn.fx ? FX[dyn.fx](Math.max(26, oy - 6)) : '') + '</svg>';
    }

    // 2. Existing per-cat bespoke state / zero-quota adaptations (only when referenced asset exists)
    const aliasState = state === 'zoom' ? 'play' : state === 'hide' ? 'box' : state;
    const direct = S[id][state] || (aliasState !== state ? S[id][aliasState] : null);
    if (direct && (!direct.art || hasAsset(direct.art))) {
      const key = direct.art || id, [w, h] = dimsOf(key), k = direct.k || 1;
      const ox = 130 - w * k / 2, oy = 232 - h * k;
      const tail = TAILS[id] && (key === id || key === id + '_up') && hasAsset(id + '_tail') && hasAsset(id + '_body') ? TAILS[id] : null;
      let art = '';
      if (tail) art += `<g class="rg-tail rg-tail-${direct.tail || 'swish'}" style="transform-origin:${tail.x}px ${tail.y}px"><use href="#rgimg-${id}_tail"/></g>`;
      const bodyKey = tail && key === id ? id + '_body' : key;
      const body = hasAsset(bodyKey) || tail ? `<use href="#rgimg-${bodyKey}"/>` : '';
      const clip = direct.clip || (key === id && (id === 'bloop' || id === 'ghost') ? id + '-stray' : '');
      art += clip ? `<g clip-path="url(#rgc-${clip})">${body}</g>` : body;
      if (direct.face) art += direct.face();
      if (direct.over) art += direct.over();
      return withToy(svgOpen, toyOf(direct.art)) +
        `<g transform="translate(${ox} ${oy}) scale(${k})"><g class="rg-body rg-${direct.anim}" style="transform-origin:${w / 2}px ${h}px">${art}</g></g>` +
        (direct.fx ? FX[direct.fx](Math.max(26, oy - 6)) : '') + '</svg>';
    }

    // 3. Per-cat rigged toy compositor for toy states without bespoke art
    if (['box', 'hide', 'server', 'mitten', 'laser', 'drone', 'squish'].includes(state)) {
      const toy = state === 'hide' ? 'box' : ['box', 'server', 'mitten', 'laser'].includes(state) ? state : null;
      return withToy(svgOpen, toy) + composeToyScene(id, state, staticMode) + '</svg>';
    }

    // 4. Safe fallback to idle (using base portrait)
    const fallback = S[id].idle;
    const key = (fallback.art && hasAsset(fallback.art)) ? fallback.art : id;
    const [w, h] = dimsOf(key), k = (key === fallback.art ? fallback.k : 1) || 1;
    const ox = 130 - w * k / 2, oy = 232 - h * k;
    const tail = TAILS[id] && key === id && hasAsset(id + '_tail') && hasAsset(id + '_body') ? TAILS[id] : null;
    let art = '';
    if (tail) art += `<g class="rg-tail rg-tail-${fallback.tail || 'swish'}" style="transform-origin:${tail.x}px ${tail.y}px"><use href="#rgimg-${id}_tail"/></g>`;
    const body = hasAsset(tail ? id + '_body' : key) ? `<use href="#rgimg-${tail ? id + '_body' : key}"/>` : '';
    const clip = key === id && (id === 'bloop' || id === 'ghost') ? id + '-stray' : '';
    art += clip ? `<g clip-path="url(#rgc-${clip})">${body}</g>` : body;
    if (fallback.face) art += fallback.face();
    if (fallback.over) art += fallback.over();
    return svgOpen +
      `<g transform="translate(${ox} ${oy}) scale(${k})"><g class="rg-body rg-${fallback.anim}" style="transform-origin:${w / 2}px ${h}px">${art}</g></g>` +
      (fallback.fx ? FX[fallback.fx](Math.max(26, oy - 6)) : '') + '</svg>';
  };

  window.RIG_CATS = C;
  window.RIG_STATES = id => {
    if (!S[id]) return [];
    return Array.from(new Set(Object.keys(S[id]).concat(TOY_STATES)));
  };
  window.rigHasToyScene = true;
})();
