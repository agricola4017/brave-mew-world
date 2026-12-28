      // === CAT HOUSE EXPANSION: arrangeable room, capsule machine, cat diaries ===
      // Loaded before the main game script. Game globals (state, CATS, DECOR...) are only read inside functions.
      window.CH = (() => {
        const qs = (s, r = document) => r.querySelector(s), qa = (s, r = document) => [...r.querySelectorAll(s)];
        const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
        const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
        const frame = () => document.getElementById('frame');
        const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
        const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
        let activeDrags = new Set();
        function drag(e, move, up) {
          const id = e.pointerId;
          const mv = ev => { if (ev.pointerId === id) move(ev); };
          const cancel = () => {
            removeEventListener('pointermove', mv);
            removeEventListener('pointerup', end);
            removeEventListener('pointercancel', end);
            activeDrags.delete(cancel);
          };
          const end = ev => { if (ev.pointerId !== id) return; cancel(); up && up(ev); };
          activeDrags.add(cancel);
          addEventListener('pointermove', mv); addEventListener('pointerup', end); addEventListener('pointercancel', end);
        }
        let toastT;
        function toast(msg) {
          let t = qs('.ch-toast'); if (!t) { t = el('<div class="ch-toast"></div>'); frame().appendChild(t); }
          t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
        }
        function spark(parent, x, y, ch) {
          const s = el(`<span class="ch-floaty" style="left:${x}px;top:${y}px;animation-duration:.9s;animation-iteration-count:1;z-index:30">${ch}</span>`);
          parent.appendChild(s); setTimeout(() => s.remove(), 900);
        }
        function sheet(html) {
          const v = el(`<div class="ch-veil"><div class="ch-sheet">${html}</div></div>`); frame().appendChild(v);
          v.addEventListener('click', e => { if (e.target === v || e.target.closest('[data-close]')) v.remove(); });
          return v;
        }
        const catById = id => CATS.find(c => c.id === id) || CATS[0];
        // Every painted cat has its own poses.
        const catPic = (cat, pose, size = 76) => catSVG(cat, pose ? 'ch_' + pose : 'happy', size);

        // ---------- Furniture ----------
        const S = 'stroke="#4A3728" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
        const svg = (body, vb = '0 0 100 100') => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
        // w = width as a share of the room. Old pieces keep their ids and art.
        const FURN = {
          furn_box: { w: .22, tags: ['hide', 'cozy'] }, furn_tower: { w: .2, tags: ['play'] }, furn_cushion: { w: .22, tags: ['cozy', 'snack'] },
          furn_autopetter: { w: .2, tags: ['play', 'cozy'] }, furn_laser: { w: .16, tags: ['play'] }, furn_server: { w: .19, tags: ['cozy'] },
          furn_rug: { w: .42, tags: ['cozy'], cost: 40, flat: true, name: 'Target Rug', draw: () => svg(`<ellipse cx="60" cy="30" rx="56" ry="26" fill="#F6A896" ${S}/><ellipse cx="60" cy="30" rx="38" ry="16" fill="#FAF3E6" ${S}/><ellipse cx="60" cy="30" rx="18" ry="7" fill="#C8E6D5" ${S}/>`, '0 0 120 60') },
          furn_bed: { w: .28, tags: ['cozy'], cost: 60, name: 'Cloud Bed', draw: () => svg(`<path d="M8 40 Q8 18 50 18 Q92 18 92 40 L90 56 Q88 72 50 72 Q12 72 10 56Z" fill="#B8D8F0" ${S}/><ellipse cx="50" cy="40" rx="32" ry="14" fill="#FFFDF9" ${S}/>`, '0 14 100 62') },
          furn_plant: { w: .17, tags: ['sun', 'hide'], cost: 35, name: 'Office Plant', draw: () => svg(`<path d="M50 62 C20 58 12 34 20 24 C38 26 48 42 50 62Z" fill="#8FCB9B" ${S}/><path d="M50 62 C80 56 92 34 82 20 C64 24 52 40 50 62Z" fill="#A8D8A8" ${S}/><path d="M50 60 C38 40 40 14 52 6 C66 18 64 42 50 60Z" fill="#7BBF8A" ${S}/><path d="M30 62 H70 L64 94 H36Z" fill="#E59F65" ${S}/>`) },
          furn_lamp: { w: .14, tags: ['sun', 'fancy'], cost: 45, name: 'Sun Lamp', draw: () => svg(`<ellipse cx="40" cy="112" rx="22" ry="6" fill="#8D99AE" ${S}/><path d="M40 110 V40" ${S} fill="none"/><path d="M20 14 H60 L72 42 H8Z" fill="#FCE39D" ${S}/>`, '0 0 80 120') },
          furn_shelf: { w: .25, tags: ['fancy', 'play'], cost: 80, name: 'Bookshelf', draw: () => svg(`<rect x="8" y="6" width="84" height="100" rx="4" fill="#C89B6E" ${S}/><path d="M10 40 H90 M10 74 H90" ${S}/><g ${S}><rect x="18" y="14" width="10" height="26" fill="#F6A896"/><rect x="28" y="18" width="9" height="22" fill="#C8E6D5"/><rect x="37" y="12" width="11" height="28" fill="#F2CC8F"/><rect x="62" y="52" width="10" height="22" fill="#B8D8F0"/><rect x="72" y="48" width="10" height="26" fill="#F6A896"/><circle cx="30" cy="62" r="11" fill="#FFFDF9"/><rect x="50" y="86" width="30" height="20" fill="#D9A773"/></g>`, '0 0 100 112') },
          furn_fish: { w: .3, tags: ['snack', 'play', 'fancy'], cost: 110, name: 'Fish Tank', draw: () => svg(`<rect x="10" y="78" width="100" height="14" rx="4" fill="#C89B6E" ${S}/><rect x="14" y="10" width="92" height="70" rx="10" fill="#BFE6F5" ${S}/><path d="M38 36 q14 -12 26 0 q-12 12 -26 0 l-10 -8 v16z" fill="#F6A896" ${S}/><path d="M70 60 q10 -9 20 0 q-10 9 -20 0 l-8 -6 v12z" fill="#F2CC8F" ${S}/><path d="M28 78 q-6 -14 2 -24 q8 10 -2 24" fill="#8FCB9B" ${S}/>`, '0 0 120 96') },
          furn_bowl: { w: .17, tags: ['snack'], cost: 25, name: 'Treat Bowl', draw: () => svg(`<ellipse cx="50" cy="26" rx="40" ry="12" fill="#D9A773" ${S}/><path d="M10 26 Q14 58 50 58 Q86 58 90 26 Q70 40 50 40 Q30 40 10 26Z" fill="#F6A896" ${S}/><path d="M36 22 q8 -8 18 0 q-8 8 -18 0 l-6 -5 v10z" fill="#FFFDF9" ${S}/>`, '0 6 100 56') },
          furn_yarn: { w: .2, tags: ['play'], cost: 30, name: 'Yarn Basket', draw: () => svg(`<path d="M30 14 L44 50 M74 10 L60 48" stroke="#8D99AE" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="13" r="4" fill="#F2CC8F" ${S}/><circle cx="74" cy="9" r="4" fill="#F2CC8F" ${S}/><circle cx="38" cy="36" r="19" fill="#B497D6" ${S}/><path d="M22 28 Q38 20 54 32 M20 38 Q38 28 56 42 M26 50 Q40 38 52 50 M30 19 Q22 36 32 54" fill="none" stroke="#7A5BA8" stroke-width="2.2" stroke-linecap="round"/><circle cx="66" cy="40" r="16" fill="#7CCFC2" ${S}/><path d="M53 36 Q66 28 80 38 M52 44 Q66 36 81 47 M62 25 Q56 40 64 55" fill="none" stroke="#3E9C8E" stroke-width="2.2" stroke-linecap="round"/><path d="M84 46 Q96 60 88 72 Q82 82 92 92" fill="none" stroke="#7A5BA8" stroke-width="2.5" stroke-linecap="round"/><path d="M12 50 H88 L78 88 H22Z" fill="#E8C391" ${S}/><path d="M17 62 H83 M19 74 H81 M30 52 L32 86 M50 52 V87 M70 52 L68 86" stroke="#B5875A" stroke-width="2"/>`, '0 0 100 96') },
          furn_kotatsu: { w: .36, tags: ['cozy', 'hide', 'snack'], cost: 130, name: 'Kotatsu', draw: () => svg(`<path d="M16 40 H104 L118 82 Q60 96 2 82Z" fill="#E57A77" ${S}/><path d="M30 46 l-8 38 M60 48 v42 M90 46 l8 38" stroke="#FAF3E6" stroke-width="4" fill="none"/><path d="M10 34 H110 L104 46 H16Z" fill="#C89B6E" ${S}/><circle cx="46" cy="24" r="10" fill="#F2A65A" ${S}/><circle cx="66" cy="26" r="9" fill="#F2A65A" ${S}/>`, '0 12 120 82') },
          furn_hammock: { w: .34, tags: ['cozy', 'sun'], cost: 75, name: 'Hammock', draw: () => svg(`<path d="M10 10 V90 M110 10 V90 M2 90 H20 M100 90 H118" ${S} fill="none"/><path d="M10 26 Q60 90 110 26 Q60 56 10 26Z" fill="#C8E6D5" ${S}/>`, '0 4 120 92') },
          furn_castle: { w: .34, tags: ['hide', 'play'], cost: 95, name: 'Box Castle', draw: () => svg(`<path d="M10 112 V44 H24 V32 H36 V44 H48 V20 H58 V32 H70 V20 H82 V44 H94 V32 H106 V44 H110 V112Z" fill="#D9A773" ${S}/><path d="M46 112 V84 Q60 66 74 84 V112Z" fill="#4A3728"/><circle cx="28" cy="68" r="8" fill="#4A3728"/><circle cx="92" cy="68" r="8" fill="#4A3728"/><path d="M65 20 V2 L86 8 L65 14" fill="#F6A896" ${S}/>`, '0 0 120 116') },
          furn_record: { w: .22, tags: ['fancy'], cost: 90, name: 'Record Player', draw: () => svg(`<rect x="10" y="44" width="90" height="34" rx="6" fill="#8D99AE" ${S}/><ellipse cx="50" cy="46" rx="32" ry="12" fill="#3A3533" ${S}/><ellipse cx="50" cy="46" rx="9" ry="4" fill="#F6A896" ${S}/><path d="M90 30 L68 46" ${S}/><circle cx="90" cy="30" r="5" fill="#F2CC8F" ${S}/><path d="M22 78 v12 M88 78 v12" ${S}/>`, '0 20 110 72') },
          furn_window: { w: .34, tags: ['sun'], cost: 80, wall: true, name: 'Sunny Window', draw: () => svg(`<rect x="6" y="6" width="108" height="86" rx="6" fill="#BFE6F5" ${S}/><circle cx="34" cy="32" r="12" fill="#FCE39D" ${S}/><path d="M60 46 q4 -14 18 -8 q14 -8 20 6 q10 4 2 12 h-40 q-10 -4 0 -10" fill="#FFFDF9" ${S}/><path d="M60 8 V90 M8 50 H112" ${S}/><rect x="0" y="90" width="120" height="12" rx="4" fill="#C89B6E" ${S}/>`, '0 0 120 106') },
          furn_lantern: { w: .11, tags: ['fancy', 'snack'], cost: 50, wall: true, name: 'Paper Lantern', draw: () => svg(`<path d="M30 0 V16" ${S}/><ellipse cx="30" cy="52" rx="27" ry="32" fill="#F6A896" ${S}/><path d="M30 21 V84 M14 28 q-10 24 0 48 M46 28 q10 24 0 48" fill="none" ${S}/><rect x="16" y="14" width="28" height="8" fill="#4A3728"/><rect x="16" y="82" width="28" height="8" fill="#4A3728"/>`, '0 0 60 94') },
          furn_poster: { w: .16, tags: ['fancy'], cost: 20, wall: true, name: 'Nap Poster', draw: () => svg(`<rect x="8" y="6" width="74" height="98" rx="4" fill="#FCE39D" ${S}/><path d="M24 44 L22 24 L36 34 Q45 30 54 34 L68 24 L66 44 Q70 66 45 66 Q20 66 24 44Z" fill="#FFFDF9" ${S}/><circle cx="36" cy="47" r="3" fill="#4A3728"/><circle cx="54" cy="47" r="3" fill="#4A3728"/><text x="45" y="90" font-size="18" font-weight="900" text-anchor="middle" fill="#4A3728">NAP!</text>`, '0 0 90 110') },
          furn_clock: { w: .15, tags: ['fancy'], cost: 40, wall: true, name: 'Cat Clock', draw: () => svg(`<path d="M20 30 L16 6 L40 18 M80 30 L84 6 L60 18" fill="#3A3533" ${S}/><circle cx="50" cy="54" r="40" fill="#FFFDF9" ${S}/><path d="M50 54 V30 M50 54 L68 62" ${S}/>`) },
          furn_perch: { w: .28, tags: ['play', 'sun'], cost: 55, wall: true, name: 'Wall Perch', draw: () => svg(`<rect x="6" y="20" width="108" height="14" rx="6" fill="#C89B6E" ${S}/><rect x="18" y="8" width="84" height="14" rx="7" fill="#C8E6D5" ${S}/><path d="M22 34 L30 56 M98 34 L90 56" ${S}/>`, '0 0 120 60') },
          furn_cubicle: { w: .25, tags: ['hide', 'cozy'], cost: 75, name: 'Cardboard Cubicle', hiddenUnlessOwned: true, draw: () => (typeof BMW_ASSETS !== 'undefined' && BMW_ASSETS.toy_cubicle_v5) ? `<img src="${BMW_ASSETS.toy_cubicle_v5}" alt="Cardboard Cubicle" draggable="false" style="width:100%;height:auto;object-fit:contain;display:block;pointer-events:none"/>` : pixelToySVG('furn_box', 100) },
          furn_poster_vip: { w: .17, tags: ['fancy'], cost: 65, wall: true, name: 'Big Whisker Portrait', hiddenUnlessOwned: true, draw: () => (typeof BMW_ASSETS !== 'undefined' && BMW_ASSETS.prop_poster_v5) ? `<img src="${BMW_ASSETS.prop_poster_v5}" alt="Big Whisker Portrait" draggable="false" style="width:100%;height:auto;object-fit:contain;display:block;pointer-events:none"/>` : svg(`<rect x="8" y="6" width="74" height="98" rx="4" fill="#FCE39D" ${S}/><text x="45" y="62" font-size="14" font-weight="900" text-anchor="middle" fill="#4A3728">VIP</text>`, '0 0 90 110') },
        };
        const furnArt = id => FURN[id].draw ? FURN[id].draw() : pixelToySVG(id, 100);
        const extraDecor = () => [
          ...Object.entries(FURN).filter(([, f]) => f.draw).map(([id, f]) => ({ id, name: f.name, cat: 'furn', cost: f.cost, color: '#FAF3E6', icon: '🛋️', desc: '', hiddenUnlessOwned: !!f.hiddenUnlessOwned })),
          { id: 'paint_porch', name: 'Classic Porch', cat: 'paint', cost: 0, color: '#C89B6E', icon: '🏡', desc: '' },
          { id: 'paint_night', name: 'Starry Night', cat: 'paint', cost: 90, color: '#4C5680', icon: '🌙', desc: '' },
          { id: 'paint_curfew', name: 'Curfew Neon Night', cat: 'paint', cost: 110, color: '#26233D', icon: '🌆', desc: '' },
          { id: 'paint_penthouse', name: 'Politburo Penthouse', cat: 'paint', cost: 160, color: '#4A312A', icon: '🏙️', desc: '' },
          { id: 'arch_check', name: 'Checker Floor', cat: 'arch', cost: 70, color: '#F3DFC1', icon: '🏁', desc: '' },
          { id: 'arch_carpet', name: 'Salmon Carpet', cat: 'arch', cost: 80, color: '#E9A596', icon: '🧶', desc: '' },
        ];

        // ---------- Save data ----------
        const PROFILE = {
          yuzu: [['Sleepy', 'Cuddly'], 102, 'brush'], nori: [['Curious', 'Glutton'], 40, 'hide'],
          soot: [['Sleepy', 'Proud'], 70, 'brush'], ink: [['Shy', 'Proud'], 22, 'hide'], biscuit: [['Proud', 'Glutton'], 95, 'treats'], matcha: [['Cuddly', 'Sleepy'], 60, 'brush'],
          mochi: [['Glutton', 'Diva'], 45, 'treats'], albus: [['Proud', 'Diva'], 200, 'brush'],
          wizard: [['Curious', 'Chaotic'], 33, 'wand'], ramsay: [['Diva', 'Chaotic'], 50, 'treats'], ghost: [['Shy', 'Curious'], 150, 'hide'], disco: [['Chaotic', 'Cuddly'], 28, 'yarn'],
          toner: [['Chaotic', 'Curious'], 4, 'yarn'], bloop: [['Shy', 'Cuddly'], 12, 'wand'], mochi9: [['Curious', 'Sleepy'], 9, 'wand'], overlord: [['Sleepy', 'Glutton'], 110, 'treats'],
        };
        const AXIS_SEED = {
          ink: [-1, -3, 2], albus: [2, 1, -2], yuzu: [-4, 1, 0], nori: [-2, -1, -3],
          matcha: [-1, -2, -4], biscuit: [-2, -3, -3], soot: [-3, -2, -2], mochi: [-2, 2, -2],
          ramsay: [3, -1, 1], disco: [4, 3, 2], ghost: [1, -2, 3], wizard: [3, 1, 2],
          toner: [2, 2, 3], bloop: [0, 2, 1], mochi9: [-1, -2, -3], overlord: [-3, -1, -3],
        };
        const profile = id => PROFILE[id] || [['Curious', 'Cuddly'], 30, 'wand'];
        function data() {
          if (!state.ch) {
            state.ch = {};
            // Saves that never changed the look keep the classic porch art.
            if (state.equipped.paint === 'paint_cream' && state.equipped.print === 'print_none' && state.equipped.arch === 'arch_tatami') state.equipped.paint = 'paint_porch';
            if (!state.ownedDecor.includes('paint_porch')) state.ownedDecor.push('paint_porch');
          }
          const d = state.ch;
          const defaults = { roomPos: {}, setsFound: [], wish: 0, wishDay: 0, wishCount: 0, pool: 'cats', pity: { cats: [0, 0], furn: [0, 0], keep: [0, 0] }, stars: {}, shiny: {}, stamps: 0, keeps: [], claimed: [], cats: {}, mem: [], cur: 'mochi' };
          for (const k in defaults) if (d[k] === undefined) d[k] = defaults[k];
          return d;
        }
        const stageOf = a => a < 10 ? { n: 'Kitten', scale: .7, energy: 8, speed: 1.3 } : a < 30 ? { n: 'Young cat', scale: .85, energy: 7, speed: 1.15 } : a < 90 ? { n: 'Adult', scale: 1, energy: 6, speed: 1 } : { n: 'Elder', scale: 1, energy: 4, speed: .7 };
        function life(id) {
          const d = data(), seed = AXIS_SEED[id] || [0, 0, 0];
          if (!d.cats[id]) d.cats[id] = { met: today(), xp: 0, energy: stageOf(profile(id)[1]).energy, et: Date.now(), earned: [], seen: {}, count: {}, rally: 0, bondRewards: {}, axes: { cc: seed[0], aa: seed[1], or: seed[2] } };
          const c = d.cats[id];
          if (!c.bondRewards || typeof c.bondRewards !== 'object') c.bondRewards = {};
          if (!c.axes || typeof c.axes !== 'object') c.axes = { cc: seed[0], aa: seed[1], or: seed[2] };
          c.axes.cc = clamp(Number.isFinite(c.axes.cc) ? c.axes.cc : seed[0], -10, 10);
          c.axes.aa = clamp(Number.isFinite(c.axes.aa) ? c.axes.aa : seed[1], -10, 10);
          c.axes.or = clamp(Number.isFinite(c.axes.or) ? c.axes.or : seed[2], -10, 10);
          if (!Array.isArray(c.earned)) c.earned = [];
          if (!c.seen || typeof c.seen !== 'object') c.seen = {};
          if (!c.count || typeof c.count !== 'object') c.count = {};
          return c;
        }
        function shiftAxes(id, delta) {
          if (!delta || typeof delta !== 'object') return { ...life(id).axes };
          const c = life(id);
          if (delta.cc) c.axes.cc = clamp(c.axes.cc + delta.cc, -10, 10);
          if (delta.aa) c.axes.aa = clamp(c.axes.aa + delta.aa, -10, 10);
          if (delta.or) c.axes.or = clamp(c.axes.or + delta.or, -10, 10);
          saveState();
          return { ...c.axes };
        }
        function personalityOf(id) {
          const { cc, aa, or } = life(id).axes;
          const axes = { cc, aa, or };
          const picks = [];
          if (cc <= -4) picks.push({ mag: Math.abs(cc), title: 'Cozy Loaf', badge: '💤', summary: 'Prefers warm sunbeams, slow blinks, and undisturbed horizontal living.' });
          if (cc >= 4) picks.push({ mag: Math.abs(cc), title: 'Chaos Gremlin', badge: '⚡', summary: 'Thrives on 3 AM sprints, toppled mugs, and dramatic conveyor leaps.' });
          if (aa >= 4) picks.push({ mag: Math.abs(aa), title: 'Velvet Devotee', badge: '♥', summary: 'Follows you between sectors and loudly denies being clingy.' });
          if (aa <= -4) picks.push({ mag: Math.abs(aa), title: 'Aloof Critic', badge: '🧐', summary: 'Rates your hospitality silently from the highest available shelf.' });
          if (or <= -4) picks.push({ mag: Math.abs(or), title: 'Model Citizen', badge: '📋', summary: 'Stamps forms squarely and files complaints on behalf of the Ministry.' });
          if (or >= 4) picks.push({ mag: Math.abs(or), title: 'Underground Rebel', badge: '🕶️', summary: 'Chews official memos, dodges cameras, and shares contraband tuna.' });
          if (!picks.length) return { title: 'Curious Comrade', badge: '🐾', axes, summary: 'Still deciding where they stand between nap law and chaos.' };
          picks.sort((a, b) => b.mag - a.mag);
          const best = picks[0];
          return { title: best.title, badge: best.badge, axes, summary: best.summary };
        }
        const bondLevel = id => level(life(id));
        const bondBuffMult = id => Number((1 + bondLevel(id) * 0.12).toFixed(2));
        function adoptionPermit() {
          const owned = state.unlocked.length;
          const have = state.unlocked.reduce((sum, id) => sum + level(life(id)), 0);
          const need = owned <= 0 ? 0 : owned >= CATS.length ? 0 : owned === 1 ? 2 : owned === 2 ? 5 : Math.min(owned * 5, owned * 2 + 1);
          return { ok: have >= need, have, need, owned };
        }
        function addBondXp(id, amount, opts = {}) {
          const c = life(id), before = level(c);
          c.xp = clamp(Math.round((Number(c.xp) || 0) + (Number(amount) || 0)), 0, 100);
          const now = level(c);
          if (now > before) {
            playSfx('fanfare'); buzz(60);
            for (let lv = before + 1; lv <= now; lv++) {
              const txt = `${nameOf(id)} ${LEVEL[lv]}`;
              if (typeof opts.remember === 'function') opts.remember('lv' + lv, `Bond ${lv} of 5`, txt, 'love');
              else note(id, 'lv' + lv, `Bond ${lv} of 5`, txt, 'love');
              if ((lv === 3 || lv === 5) && !c.bondRewards[lv]) {
                c.bondRewards[lv] = true;
                state.vouchers = (state.vouchers || 0) + 1;
                if (typeof updateHud === 'function') updateHud();
                note(id, 'reward-lv' + lv, `Bond Lv.${lv} Ticket`, `${nameOf(id)} slipped you a Rare Capsule Ticket (+1 🎟️) for reaching Bond Lv. ${lv}.`, 'love');
                toast(`🎟️ Bond Lv. ${lv} with ${nameOf(id)}! +1 Rare Capsule Ticket!`);
              }
            }
          }
          if (!opts.noSave) saveState();
          return { before, now, leveled: now > before, xp: c.xp };
        }
        const ageOf = id => profile(id)[1] + Math.max(0, today() - life(id).met);
        const maxEnergy = id => stageOf(ageOf(id)).energy;
        // Energy refills by one every minute.
        function energy(id) {
          const c = life(id), max = maxEnergy(id), gained = Math.floor((Date.now() - c.et) / 60000);
          if (gained > 0) { c.energy = Math.min(max, c.energy + gained); c.et += gained * 60000; }
          if (c.energy >= max) c.et = Date.now();
          return Math.min(max, c.energy);
        }
        function drainEnergy(id, amt = 1) {
          const cur = energy(id), c = life(id);
          if (cur >= maxEnergy(id)) c.et = Date.now();
          c.energy = Math.max(0, c.energy - amt);
          saveState();
          return c.energy;
        }
        // Cat-to-cat duo memories
        const PAIRS = [
          { cats: ['mochi', 'overlord'], title: 'Crown Summit', text: 'Two supreme loaves silently negotiated heated cushion rights. Neither yielded.', emotes: ['👑', '🛋️'], poseA: 'love', poseB: 'sleeping' },
          { cats: ['mochi', 'ink'], title: 'Memo Over Salmon', text: 'Chairman Mochi stamped the snack order while Commissar Ink pretended to audit it.', emotes: ['🍣', '📋'], poseA: 'eat', poseB: 'angry' },
          { cats: ['yuzu', 'soot'], title: 'Boiler & Sunbeam', text: 'Stoker Soot brought the furnace warmth; Inspector Yuzu rated the nap 10/10.', emotes: ['☀️', '♨️'], poseA: 'sleeping', poseB: 'sleeping' },
          { cats: ['albus', 'matcha'], title: 'Wellness Surveillance', text: 'Big Whisker watched quietly while Director Matcha declared mandatory purring.', emotes: ['👁️', '🍵'], poseA: 'love', poseB: 'sleeping' },
          { cats: ['biscuit', 'mochi9'], title: 'Symmetric Loaf Audit', text: 'Both auditors measured each other’s paw-tuck angle and agreed it was 94.2% acceptable.', emotes: ['🧐', '📐'], poseA: 'love', poseB: 'box' },
          { cats: ['wizard', 'ghost'], title: 'Spooky Rice Club', text: 'Wizard Bean conjured sparkling rice; Cardboard Phantom popped out to eat the sparkles.', emotes: ['✨', '👻'], poseA: 'zoom', poseB: 'box' },
          { cats: ['disco', 'toner'], title: 'Shredder Afterparty', text: 'Disco Mackerel turned the compliance shredder into a disco beat. Toner ate the confetti.', emotes: ['🪩', '📄'], poseA: 'zoom', poseB: 'eat' },
          { cats: ['nori', 'bloop'], title: 'Belt & Hydration', text: 'Citizen Nori watched the plates roll while Bloop reminded everyone to drink water.', emotes: ['🍙', '💧'], poseA: 'eat', poseB: 'zoom' },
        ];
        let lastDuoAt = 0;
        function noteDuo(a, b, key, title, text, poseA, poseB) {
          const d = data();
          const old = key ? d.mem.findIndex(m => m.key === key && m.cat === a && m.partner === b) : -1;
          if (old >= 0) return false;
          addBondXp(a, 2, { noSave: true });
          addBondXp(b, 2, { noSave: true });
          state.chips += 4;
          d.mem.unshift({ cat: a, partner: b, pose: poseA || null, poseB: poseB || null, day: today(), age: ageOf(a), title, text, key, fresh: true });
          prune(d);
          saveState();
          if (typeof updateHud === 'function') updateHud();
          toast(`💕 ${nameOf(a)} & ${nameOf(b)}: ${title} (+4 🐟)`);
          return true;
        }
        function triggerDuo(pairOrA, b) {
          let pair = null;
          if (typeof pairOrA === 'number') pair = PAIRS[pairOrA];
          else if (pairOrA && Array.isArray(pairOrA.cats)) pair = pairOrA;
          else if (typeof pairOrA === 'string' && typeof b === 'string') {
            pair = PAIRS.find(p => (p.cats[0] === pairOrA && p.cats[1] === b) || (p.cats[0] === b && p.cats[1] === pairOrA))
              || { cats: [pairOrA, b], title: 'Cozy Huddle', text: `${nameOf(pairOrA)} and ${nameOf(b)} shared a quiet moment on the porch.`, emotes: ['♥', '✨'], poseA: 'love', poseB: 'love' };
          } else {
            const here = getHouseCats();
            const avail = PAIRS.filter(p => here.includes(p.cats[0]) && here.includes(p.cats[1]));
            pair = avail.length ? pick(avail) : null;
          }
          if (!pair) return false;
          const [idA, idB] = pair.cats;
          lastDuoAt = Date.now();
          const stage = qs('#houseStage');
          if (stage && !arranging) {
            const sr = stage.getBoundingClientRect();
            const elA = qs('#hcat-' + idA, stage), elB = qs('#hcat-' + idB, stage);
            const emA = qs('#hemote-' + idA, stage), emB = qs('#hemote-' + idB, stage);
            const wA = qs('#hsvg-' + idA, stage), wB = qs('#hsvg-' + idB, stage);
            if (elA && elB && sr.width > 0) {
              const catW = elA.offsetWidth || HOUSE_CAT_PX;
              const gapPct = clamp((catW * 0.72 / sr.width) * 100, 18, 34);
              const maxLeft = Math.max(10, 100 - (catW / sr.width) * 100);
              const mid = clamp(rnd(26, 62), gapPct / 2 + 2, maxLeft - gapPct / 2);
              const bot = Math.round(rnd(16, 48));
              elA.style.left = clamp(mid - gapPct / 2, 0, maxLeft) + '%';
              elB.style.left = clamp(mid + gapPct / 2, 0, maxLeft) + '%';
              elA.style.bottom = bot + 'px';
              elB.style.bottom = bot + 'px';
              if (emA) emA.textContent = pair.emotes[0];
              if (emB) emB.textContent = pair.emotes[1];
              if (wA) wA.innerHTML = catSVG(catById(idA), pair.poseA ? 'ch_' + pair.poseA : 'happy', HOUSE_CAT_PX);
              if (wB) wB.innerHTML = catSVG(catById(idB), pair.poseB ? 'ch_' + pair.poseB : 'happy', HOUSE_CAT_PX);
              qa('.ch-duo-bubble', stage).forEach(n => n.remove());
              const bubble = el(`<div class="ch-duo-bubble" style="left:${clamp(mid + (catW / sr.width) * 42, 24, 76)}%;bottom:${bot + HOUSE_CAT_PX + 10}px">${pair.emotes[0]} ${pair.title} ${pair.emotes[1]}</div>`);
              stage.appendChild(bubble);
              setTimeout(() => bubble.remove(), 3600);
            }
          }
          return noteDuo(idA, idB, `duo-${idA}-${idB}`, pair.title, pair.text, pair.poseA, pair.poseB);
        }
        // update: a record page (like the yeet record) is rewritten when it is beaten, and keeps its frame.
        function note(id, key, title, text, pose, update) {
          const d = data();
          const old = key ? d.mem.findIndex(m => m.cat === id && m.key === key) : -1;
          if (old >= 0 && !update) return false;
          const framed = old >= 0 && d.mem[old].framed;
          if (old >= 0) d.mem.splice(old, 1);
          life(id);
          d.mem.unshift({ cat: id, day: today(), age: ageOf(id), title, text, pose: pose || null, key, fresh: true, ...(framed ? { framed: true } : {}) });
          prune(d);
          saveState(); toast(`📔 ${nameOf(id)}: ${title}`); return true;
        }
        // Keep the book a sensible size. Everyday pages go first; framed pages and first days stay.
        function prune(d) {
          while (d.mem.length > 240) {
            let i = d.mem.map(m => !m.framed && String(m.key).startsWith('day-')).lastIndexOf(true);
            if (i < 0) i = d.mem.map(m => !m.framed && m.key !== 'arrival').lastIndexOf(true);
            if (i < 0) return;
            d.mem.splice(i, 1);
          }
        }
        const unread = id => (state.ch && state.ch.mem || []).some(m => m.fresh && (!id || m.cat === id || m.partner === id));
        // Every cat's book starts with the day they joined, so it is never empty.
        function firstDay(id) {
          const d = data(), c = life(id);
          if (d.mem.some(m => m.cat === id && m.key === 'arrival')) return;
          d.mem.push({ cat: id, day: c.met, age: profile(id)[1], title: 'First day', text: `${nameOf(id)} moved in, inspected the desk and decided it would do.`, pose: null, key: 'arrival' });
        }
        // One page for each day you play with a cat, so the book keeps growing after the big firsts.
        const DAYS = {
          wand: ['stalked the feather like it owed a report.', 'spent the afternoon plotting against one feather.', 'pretended not to care about the feather. Then cared a lot.'],
          yarn: ['batted the yarn under the one desk nobody can reach.', 'treated the yarn as a hostile takeover.', 'and you passed the yarn back and forth until the lights dimmed.'],
          brush: ['sat still for the brush and denied it afterwards.', 'left enough fur behind to file as a second cat.', 'leaned into the brush like it was the only soft thing in the sector.'],
          treats: ['accepted sushi that was not on any ration sheet.', 'ate first and asked which fish later.', 'guarded the last piece of sushi with their whole body.'],
          hide: ['hid from you, and possibly from the Ministry.', 'picked a box and defended it as private property.', 'was found, and looked offended about it.'],
        };
        const catPage = (m, pic = 60) => {
          const pPic = Math.round(pic * 0.78);
          const art = m.partner
            ? `<div class="ch-duo-pic">${catPic(catById(m.cat), m.pose, pPic)}${catPic(catById(m.partner), m.poseB || m.pose, pPic)}</div>`
            : catPic(catById(m.cat), m.pose, pic);
          const who = m.partner ? `${nameOf(m.cat)} & ${nameOf(m.partner)}` : `${nameOf(m.cat)}, ${m.age} days old`;
          return `${art}<div class="ch-grow"><b>${m.title}</b>${m.fresh ? ' <span class="ch-new">NEW</span>' : ''}<div style="font-size:12.5px;opacity:.7">${new Date(m.day * 86400000).toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' })} · ${who}</div><p class="ch-p">${m.text}</p></div>`;
        };
        // Tapping a photo on the house wall shows what it was.
        function showMemory(i) {
          const m = data().mem[i]; if (!m) return;
          const v = sheet(`<div class="ch-mem">${catPage(m, 72)}</div><div class="ch-row" style="margin-top:8px"><button type="button" class="ch-grow" data-book style="background:var(--mustard)">📔 Open diary</button><button type="button" class="ch-grow" data-close>Close</button></div>`);
          qs('[data-book]', v).onclick = () => { v.remove(); openDiary(m.cat, 'mem'); };
        }
        const nameOf = id => getCatName(catById(id));
        const shinyFilter = id => state.ch && state.ch.shiny && state.ch.shiny[id] ? 'hue-rotate(150deg) saturate(1.4) drop-shadow(0 0 6px #FCE39D) ' : '';

        // ---------- Room ----------
        let arranging = false, sel = null, tray = 'furn';
        const SETS = [
          { id: 'sun', n: 'Sunbeam Corner', need: ['furn_window', 'furn_plant', 'furn_rug'], pay: 80, fx: 'sun' },
          { id: 'snack', n: 'Midnight Snack Bar', need: ['furn_fish', 'furn_bowl', 'furn_lantern'], pay: 120, fx: 'night' },
          { id: 'box', n: 'Cardboard Empire', need: ['furn_box', 'furn_castle', 'furn_yarn'], pay: 90, fx: '👑' },
          { id: 'lounge', n: 'Ministry Lounge', need: ['furn_shelf', 'furn_lamp', 'furn_record'], pay: 110, fx: '🎵' },
          { id: 'nap', n: 'Warm Nap Lab', need: ['furn_server', 'furn_bed', 'furn_clock'], pay: 100, fx: '💤' },
        ];
        const TAGS = { cozy: '💤 Cozy', play: '🧶 Play', snack: '🍣 Snack', sun: '☀️ Sunny', hide: '📦 Hideout', fancy: '🎩 Fancy' };
        const WISHES = [
          { cat: 0, t: 'a sunny nap spot', need: { sun: 2, cozy: 2 }, pay: 50 }, { cat: 1, t: 'somewhere fancy to hide', need: { fancy: 2, hide: 2 }, pay: 70 },
          { cat: 2, t: 'a proper buffet', need: { snack: 3 }, pay: 70 }, { cat: 0, t: 'a playground', need: { play: 4 }, pay: 80 }, { cat: 1, t: 'the coziest room in the sector', need: { cozy: 5 }, pay: 90 },
        ];
        const bounds = id => FURN[id].wall ? [.17, .44] : [.54, .8];
        const placed = () => state.placedFurn.filter(id => FURN[id]);
        function pos(id) {
          const d = data();
          if (!d.roomPos[id]) {
            const i = placed().indexOf(id), f = FURN[id], n = Math.max(0, i);
            d.roomPos[id] = { x: clamp(.18 + (n % 4) * .22, f.w / 2, 1 - f.w / 2), y: f.wall ? .36 : .66 + (Math.floor(n / 4) % 3) * .09 };
          }
          return d.roomPos[id];
        }
        function setState(s) {
          const have = s.need.filter(id => state.placedFurn.includes(id)).length;
          if (have < s.need.length) return { have, done: false };
          const xs = s.need.map(id => pos(id).x), done = Math.max(...xs) - Math.min(...xs) <= .62;
          return { have, done, far: !done };
        }
        function vibes() { const v = {}; placed().forEach(id => FURN[id].tags.forEach(t => v[t] = (v[t] || 0) + 1)); return v; }
        // Extra Fed / Play / Cozy per factory tick from the new pieces and from finished sets.
        function needsBonus() {
          const fresh = placed().filter(id => FURN[id].draw), n = t => Math.min(3, fresh.filter(id => FURN[id].tags.includes(t)).length);
          const set = SETS.filter(s => setState(s).done).length * .15;
          return { cozy: n('cozy') * .2 + set, amused: n('play') * .22 + set, fed: n('snack') * .18 + set };
        }
        const SKY = {
          paint_cream: '#FAF3E6',
          paint_mint: 'repeating-linear-gradient(90deg,#D8EFE2 0 22px,#C5E3D2 22px 34px)',
          paint_blush: '#FBE3DC',
          paint_sky: '#BFDDF2',
          paint_night: 'radial-gradient(#FCE39D 2px,transparent 3px) 0 0/38px 42px,radial-gradient(#fff 1px,transparent 2px) 19px 21px/38px 42px,#4C5680',
          paint_curfew: 'radial-gradient(circle at 76% 18%,rgba(255,107,157,.38),transparent 36%),radial-gradient(circle at 22% 28%,rgba(92,225,230,.32),transparent 40%),linear-gradient(180deg,#1A1633 0%,#2E2352 58%,#4B2A5E 100%)',
          paint_penthouse: 'radial-gradient(circle at 50% 15%,rgba(252,227,157,.42),transparent 48%),linear-gradient(180deg,#3D2522 0%,#6B3A2E 52%,#8E5438 100%)',
        };
        const PRINT = { print_stripes: 'repeating-linear-gradient(90deg,transparent 0 14px,rgba(74,55,40,.1) 14px 18px)', print_paw: 'radial-gradient(rgba(74,55,40,.18) 3px,transparent 3px) 0 0/22px 22px' };
        const FLOOR = { arch_tatami: 'repeating-linear-gradient(90deg,#E4D5B7 0 46px,#CDB98F 46px 50px)', arch_hardwood: 'repeating-linear-gradient(0deg,#C89B6E 0 18px,#B5875A 18px 21px)', arch_skylight: 'repeating-linear-gradient(90deg,#FCE8B2 0 40px,#EBD18F 40px 43px)', arch_penthouse: 'repeating-linear-gradient(45deg,#8D6E63 0 14px,#7A5E54 14px 16px)', arch_check: 'repeating-conic-gradient(#F3DFC1 0 25%,#E0BF93 0 50%) 0 0/52px 52px', arch_carpet: 'radial-gradient(#D98B7C 2px,transparent 3px) 0 0/16px 16px,#E9A596' };
        const BACKDROPS = {
          paint_porch: { asset: 'porch', bg: '#C89B6E' },
          paint_curfew: { asset: 'bg_house_curfew', bg: '#26233D' },
          paint_penthouse: { asset: 'bg_house_penthouse', bg: '#4A312A' },
        };
        const backdropUrl = paintId => {
          const bd = BACKDROPS[paintId];
          return (bd && typeof BMW_ASSETS !== 'undefined' && BMW_ASSETS[bd.asset]) ? BMW_ASSETS[bd.asset] : null;
        };

        function renderHouse(sc) {
          const d = data(), eq = state.equipped, bdUrl = backdropUrl(eq.paint), porch = !!bdUrl;
          const v = vibes(), house = getActiveHouse(), here = getHouseCats();
          const framed = d.mem.filter(m => m.framed).slice(0, 3);
          // While decorating the wall, show the top of the room picture (the wall) instead of the floor.
          const back = bdUrl
            ? `background:${BACKDROPS[eq.paint].bg} url('${bdUrl}') ${arranging && tray === 'wall' ? 'top' : 'bottom'} center/cover`
            : '';
          sc.innerHTML = `
            <div class="house-preview ch-room ${arranging ? 'ch-arranging' : ''}" style="height:${arranging ? 'calc(100% - 184px)' : '100%'};${back}">
              ${porch ? '' : `<div class="ch-wall" style="background:${PRINT[eq.print] ? PRINT[eq.print] + ',' : ''}${SKY[eq.paint] || SKY.paint_cream}"></div><div class="ch-floor" style="background:${FLOOR[eq.arch] || FLOOR.arch_tatami}"></div>`}
              ${eq.print === 'print_posters' ? '<div class="wall-poster" style="top:54px;right:16px">OBEY THE LOAF</div>' : ''}
              ${(eq.arch === 'arch_skylight' || eq.arch === 'arch_penthouse') ? '<div class="skylight"></div>' : ''}
              <div class="ch-polaroids">${framed.map(m => `<button type="button" class="ch-polaroid${m.partner ? ' duo' : ''}" data-mem="${d.mem.indexOf(m)}" aria-label="${m.title}">${m.partner ? `<div class="ch-pol-duo">${catPic(catById(m.cat), m.pose, 30)}${catPic(catById(m.partner), m.poseB || m.pose, 30)}</div>` : catPic(catById(m.cat), m.pose, 40)}<span>${m.title}</span></button>`).join('')}</div>
              <div class="ch-layer" id="chLayer"></div>
              <div class="home-top">
                <button type="button" class="home-house" onclick="openPcBoxModal()" aria-label="Houses and box">📦 ${here.length}/${house.capacity}</button>
                ${arranging ? '' : `<div class="home-rail">
                  <button type="button" id="chArrange"><span>🛋️</span>Decor</button>
                  <button type="button" onclick="CH.openDiary()"><span>🧶</span>Play${unread() ? '<i class="nbadge">!</i>' : ''}</button>
                  ${DARK.houseButton()}
                  <button type="button" onclick="snapHousePhoto()"><span>📸</span>+5🐟</button>
                </div>`}
              </div>
              ${state.placedFurn.includes('furn_laser') && !arranging ? '<div id="laserDot" class="laser-dot"></div>' : ''}
              <div id="houseStage" style="position:relative;flex:1;z-index:5">
                ${here.map((cid, i) => {
                  const cat = catById(cid);
                  return `<div class="house-cat ${i % 2 === 0 ? 'hop' : ''}" id="hcat-${cid}" style="left:${here.length > 1 ? 1 + i * (60 / (here.length - 1)) : 30}%;bottom:${i % 2 ? 62 : 8}px" onpointerdown="startHouseCatInteract(event, '${cid}')">
                    <span class="house-emote" id="hemote-${cid}">${['♥', 'zZz', '✨', '🍣'][i % 4]}</span>
                    <div id="hsvg-${cid}">${catSVG(cat, 'happy', HOUSE_CAT_PX)}</div>
                  </div>`;
                }).join('')}
              </div>
              ${arranging ? '' : `<div id="chWish"></div>
              <div id="chBondBar" class="ch-bond-bar"${here.length ? '' : ' style="display:none"'}>${bondBarHtml(here)}</div>
              <div class="needs-strip">
                ${[['fed', '🍣', 'Fed'], ['amused', '🧶', 'Play'], ['cozy', '💤', 'Cozy']].map(([k, i, l]) => `
                  <button type="button" onclick="careNeed('${k}')" aria-label="Top up ${l}">
                    <span class="ni">${i}</span><span class="need-bar"><span class="need-fill" id="need-bar-${k}" style="width:${state.needs[k]}%"></span></span>
                  </button>`).join('')}
              </div>`}
            </div>
            ${arranging ? `<div class="ch-tabs">${[['furn', 'Furniture'], ['wall', 'On wall'], ['deco', 'Paint/floor'], ['sets', `Sets ${d.setsFound.length}/${SETS.length}`]].map(([k, l]) => `<button class="${tray === k ? 'ch-on' : ''}" data-tray="${k}">${l}</button>`).join('')}<button type="button" class="ch-done" data-done style="background:var(--mint)">✓ Done</button></div><div id="chTray"></div>` : ''}`;
          const finishDecor = () => { arranging = false; sel = null; playSfx('flip'); renderScreen(); };
          const arrBtn = qs('#chArrange', sc);
          if (arrBtn) arrBtn.onclick = () => { arranging = true; sel = null; playSfx('flip'); renderScreen(); };
          qa('[data-done]', sc).forEach(b => b.onclick = finishDecor);
          CH._finishDecor = finishDecor;
          qa('[data-mem]', sc).forEach(b => b.onclick = () => { playSfx('flip'); showMemory(+b.dataset.mem); });
          drawPieces(); drawMood(); drawWish(); if (arranging) drawTray(sc);
          watchToys(sc);
          const layer = qs('#chLayer', sc);
          layer.onpointerdown = e => { if (e.target === layer && sel) { sel = null; drawPieces(); } };
          checkSets();
        }

        function drawPieces() {
          const layer = qs('#chLayer'); if (!layer) return;
          layer.innerHTML = '';
          const box = layer.parentElement;
          qs('.ch-tools', box)?.remove();
          placed().forEach(id => {
            const f = FURN[id], p = pos(id);
            const node = el(`<div class="ch-piece${p.flip ? ' flip' : ''}${sel === id ? ' sel' : ''}" data-id="${id}">${furnArt(id)}</div>`);
            layer.appendChild(node);
            const position = () => {
              const w = box.clientWidth * f.w;
              node.style.width = w + 'px'; node.style.left = `calc(${p.x * 100}% - ${w / 2}px)`;
              node.style.zIndex = f.flat ? 1 : f.wall ? 2 : Math.round(p.y * 100);
              node.style.top = (box.clientHeight * p.y - node.offsetHeight) + 'px';
            };
            position();
            const img = node.querySelector('img'); if (img && !img.complete) img.onload = position;
            node.onpointerdown = e => {
              if (!arranging) return;
              e.preventDefault(); e.stopPropagation();
              const rect = box.getBoundingClientRect(), sx = e.clientX, sy = e.clientY, ox = p.x, oy = p.y; let moved = false;
              drag(e, ev => {
                if (Math.hypot(ev.clientX - sx, ev.clientY - sy) > 5) moved = true;
                if (!moved) return;
                const [a, b] = bounds(id);
                p.x = clamp(ox + (ev.clientX - sx) / rect.width, f.w / 2, 1 - f.w / 2);
                p.y = clamp(oy + (ev.clientY - sy) / rect.height, a, b);
                position(); qs('.ch-tools', box)?.remove();
              }, () => { sel = id; if (moved) { playSfx('squish'); saveState(); checkSets(); drawMood(); drawTray(); } drawPieces(); });
            };
          });
          syncToys();
          if (arranging && sel && state.placedFurn.includes(sel)) {
            const p = pos(sel), id = sel;
            const t = el('<div class="ch-tools"><button type="button">↔ Flip</button><button type="button">Put away</button><button type="button" style="background:var(--mint)">✓ Done</button></div>');
            t.style.left = clamp(p.x * 100, 30, 70) + '%';
            t.style.top = p.y > .72 ? (box.clientHeight * p.y - (qs(`[data-id="${id}"]`, layer)?.offsetHeight || 60) - 48) + 'px' : (p.y * 100) + '%';
            t.style.zIndex = 500;
            t.children[0].onclick = () => { p.flip = !p.flip; saveState(); drawPieces(); };
            t.children[1].onclick = () => { state.placedFurn = state.placedFurn.filter(x => x !== id); sel = null; saveState(); renderScreen(); };
            t.children[2].onclick = () => { saveState(); CH._finishDecor ? CH._finishDecor() : (arranging = false, sel = null, renderScreen()); };
            box.appendChild(t);
          }
        }
        function drawMood() {
          const layer = qs('#chLayer'); if (!layer) return;
          const box = layer.parentElement;
          qa('.ch-mood,.ch-floaty', box).forEach(n => n.remove());
          if (arranging) return;
          SETS.filter(s => setState(s).done).forEach(s => {
            if (s.fx === 'sun' || s.fx === 'night') box.appendChild(el(`<div class="ch-mood ${s.fx}"></div>`));
            const ch = s.fx === 'sun' ? '✨' : s.fx === 'night' ? '🍣' : s.fx;
            for (let i = 0; i < 2; i++) box.appendChild(el(`<span class="ch-floaty" style="left:${22 + i * 44}%;top:${34 + i * 10}%;animation-delay:${i * 1.6}s">${ch}</span>`));
          });
        }
        function drawWish() {
          const host = qs('#chWish'); if (!host) return;
          const d = data(), here = getHouseCats();
          if (!here.length) { host.innerHTML = ''; return; }
          if (d.wishDay !== today()) { d.wishDay = today(); d.wishCount = 0; }
          if (d.wishCount >= 3) { host.innerHTML = ''; return; }
          const w = WISHES[d.wish % WISHES.length], cid = here[w.cat % here.length], v = vibes();
          const met = Object.entries(w.need).every(([t, n]) => (v[t] || 0) >= n);
          host.innerHTML = `<div class="ch-wish" title="${nameOf(cid)} wants ${w.t}"><div class="ch-grow">💭 <b>${nameOf(cid)}</b> wants ${Object.entries(w.need).map(([t, n]) => `${TAGS[t]} ${Math.min(v[t] || 0, n)}/${n}`).join(' ')}</div>${met ? `<button type="button">+${w.pay} 🐟</button>` : ''}</div>`;
          const b = qs('button', host);
          if (b) b.onclick = () => {
            state.chips += w.pay; d.wish++; d.wishCount++; playSfx('fanfare'); addBondXp(cid, 6, { noSave: true });
            note(cid, 'wish-' + w.t, 'Wish granted', `${nameOf(cid)} got ${w.t}, and inspected every corner of it.`);
            saveState(); updateHud(); drawWish(); refreshBondBar();
          };
        }
        function checkSets() {
          const d = data();
          SETS.forEach(s => {
            if (!setState(s).done || d.setsFound.includes(s.id)) return;
            d.setsFound.push(s.id); state.chips += s.pay; saveState(); updateHud(); playSfx('fanfare'); buzz(60);
            sheet(`<h2 class="ch-h2">Set found: ${s.n}</h2><p class="ch-p">Keeping it together tops up Fed, Play and Cozy.<br><b>+${s.pay} 🐟</b></p><button type="button" data-close style="width:100%">Nice</button>`);
          });
        }
        function drawTray() {
          const host = qs('#chTray'); if (!host) return;
          const keep = host.firstElementChild, sl = keep?.scrollLeft || 0, st = keep?.scrollTop || 0, was = host.dataset.tab;
          const d = data();
          if (tray === 'sets') {
            const v = vibes();
            host.innerHTML = `<div class="ch-sets"><p class="ch-p">${Object.entries(TAGS).map(([k, l]) => `${l} ${v[k] || 0}`).join(' · ')}</p>${SETS.map(s => { const x = setState(s); return `<div class="card" style="padding:7px 9px;margin-bottom:6px;background:${x.done ? 'var(--mint)' : '#fff'}"><div class="ch-row"><b class="ch-grow" style="font-size:14px">${s.n}</b><span style="font-size:13px;font-weight:700">${x.done ? 'Active ✓' : x.far ? 'Move closer' : x.have + '/' + s.need.length}</span></div><div style="font-size:12.5px">${s.need.map(id => `${state.placedFurn.includes(id) ? '✓' : '○'} ${DECOR.find(q => q.id === id).name}`).join(' · ')}</div>${d.setsFound.includes(s.id) ? '' : `<div style="font-size:12px;opacity:.7">First time: +${s.pay} 🐟</div>`}</div>`; }).join('')}</div>`;
          } else {
            const items = DECOR.filter(q => (tray === 'deco' ? q.cat !== 'furn' : q.cat === 'furn' && !!FURN[q.id].wall === (tray === 'wall')) && (!q.hiddenUnlessOwned || state.ownedDecor.includes(q.id)))
              .sort((a, b) => state.ownedDecor.includes(b.id) - state.ownedDecor.includes(a.id));
            host.innerHTML = `<div class="ch-tray">${items.map(q => {
              const own = state.ownedDecor.includes(q.id), on = q.cat === 'furn' ? state.placedFurn.includes(q.id) : state.equipped[q.cat] === q.id;
              const pic = q.cat === 'furn' ? furnArt(q.id) : `<span style="width:56px;height:44px;border:2px solid var(--ink);border-radius:8px;background:${SKY[q.id] || PRINT[q.id] || FLOOR[q.id] || q.color};display:flex;align-items:center;justify-content:center;font-size:20px">${SKY[q.id] || FLOOR[q.id] ? '' : q.icon}</span>`;
              return `<button type="button" class="ch-chip${on ? ' in' : ''}" data-item="${q.id}"><span class="ch-pic">${pic}</span><span>${q.name}</span><b>${on ? 'In use ✓' : own ? 'Use' : '🐟 ' + q.cost}</b></button>`;
            }).join('')}</div>`;
            qa('[data-item]', host).forEach(b => b.onclick = () => useItem(b.dataset.item));
          }
          host.dataset.tab = tray;
          if (was === tray && host.firstElementChild) { host.firstElementChild.scrollLeft = sl; host.firstElementChild.scrollTop = st; }
          qa('[data-tray]').forEach(b => b.onclick = () => {
            tray = b.dataset.tray; playSfx('flip'); qa('[data-tray]').forEach(x => x.classList.toggle('ch-on', x === b)); drawTray();
            const room = qs('.ch-room'); if (room && backdropUrl(state.equipped.paint)) room.style.backgroundPosition = `center ${tray === 'wall' ? 'top' : 'bottom'}`;
          });
        }
        function useItem(id) {
          const q = DECOR.find(x => x.id === id);
          if (!state.ownedDecor.includes(id)) {
            if (state.chips < q.cost) { playSfx('bonk'); toast(`${q.name} costs ${q.cost} 🐟`); return; }
            state.chips -= q.cost; state.ownedDecor.push(id); playSfx('ding');
          }
          if (q.cat === 'furn') {
            if (!state.placedFurn.includes(id)) { state.placedFurn.push(id); delete data().roomPos[id]; const p = pos(id); p.x = clamp(rnd(.25, .75), FURN[id].w / 2, 1 - FURN[id].w / 2); playSfx('squish'); }
            sel = id;
          } else {
            state.equipped[q.cat] = id;
            // Painted full-room backdrops are one picture, so a new floor or print needs plain walls to show.
            if (q.cat !== 'paint' && id !== 'arch_tatami' && id !== 'print_none' && backdropUrl(state.equipped.paint)) state.equipped.paint = 'paint_cream';
          }
          saveState(); renderScreen();
        }

        // A cat that is using a toy is drawn together with it, so the room's own piece steps aside
        // (svg[data-toy] is set by rigSVG). Runs whenever a cat's picture changes.
        const TOY_PIECES = { box: ['furn_box', 'furn_cubicle'], server: ['furn_server'], mitten: ['furn_autopetter'] };
        function syncToys() {
          const stage = qs('#houseStage'); if (!stage) return;
          const room = stage.closest('.ch-room'); if (!room) return;
          const busy = new Set(), laserDot = qs('#laserDot', room);
          let chasing = false;
          // Cats already sitting at a piece keep it, then the rest take what is free.
          const cats = qa('.house-cat', stage).sort((a, b) => !!b.dataset.piece - !!a.dataset.piece);
          cats.forEach(cat => {
            const toy = qs('svg[data-toy]', cat)?.dataset.toy;
            if (toy === 'laser') chasing = true;
            const pieces = !arranging && cat.style.opacity !== '0' && TOY_PIECES[toy];
            if (!pieces) { delete cat.dataset.piece; return; }
            const here = pieces.filter(id => placed().includes(id)), free = here.filter(id => !busy.has(id));
            const mine = free.includes(cat.dataset.piece) ? cat.dataset.piece : free[0];
            if (mine) { busy.add(mine); cat.dataset.piece = mine; return; }
            delete cat.dataset.piece;
            // The only copy is taken, so this cat goes back to sitting.
            const cid = cat.id.slice(5);
            if (here.length) qs('#hsvg-' + cid, cat).innerHTML = catSVG(catById(cid), 'happy', HOUSE_CAT_PX);
          });
          qa('.ch-piece', room).forEach(n => { n.style.visibility = busy.has(n.dataset.id) ? 'hidden' : ''; });
          if (laserDot) laserDot.style.visibility = chasing ? 'hidden' : '';
        }
        // Send a cat over to a toy's spot, so the toy does not jump across the room. False if another cat has it.
        function goToToy(cid, mood) {
          const stage = qs('#houseStage'), cat = qs('#hcat-' + cid);
          if (!stage || !cat) return false;
          const pieces = TOY_PIECES[mood];
          if (!pieces) return true;
          const others = qa('.house-cat', stage).filter(c => c !== cat).map(c => c.dataset.piece);
          const id = pieces.find(x => placed().includes(x) && !others.includes(x));
          const node = id && qs(`.ch-piece[data-id="${id}"]`);
          if (!node) return false;
          const sr = stage.getBoundingClientRect(), r = node.getBoundingClientRect(), w = cat.offsetWidth || HOUSE_CAT_PX;
          cat.dataset.piece = id;
          cat.style.left = clamp((r.left + r.width / 2 - sr.left - w / 2) / sr.width * 100, 0, Math.max(5, 100 - w / sr.width * 100)) + '%';
          cat.style.bottom = clamp(sr.bottom - r.bottom - 6, 2, Math.max(2, sr.height - HOUSE_CAT_PX - 20)) + 'px';
          return true;
        }
        function watchToys(sc) {
          const stage = qs('#houseStage', sc);
          if (stage) new MutationObserver(syncToys).observe(stage, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
          syncToys();
        }

        // House cats drift toward the furniture their personality likes.
        const LIKES = { Glutton: ['snack'], Sleepy: ['cozy'], Cuddly: ['cozy'], Shy: ['hide'], Curious: ['play', 'hide'], Chaotic: ['play'], Diva: ['fancy', 'cozy'], Proud: ['fancy', 'sun'] };
        function roam() {
          const stage = qs('#houseStage'); if (!stage || arranging) return;
          const sr = stage.getBoundingClientRect(), taken = [], here = getHouseCats();
          const availPairs = PAIRS.filter(p => here.includes(p.cats[0]) && here.includes(p.cats[1]));
          if (availPairs.length && Date.now() - lastDuoAt > 20000 && Math.random() < .25) {
            triggerDuo(pick(availPairs));
            return;
          }
          here.forEach((cid, i) => {
            const cat = qs('#hcat-' + cid), em = qs('#hemote-' + cid), wrap = qs('#hsvg-' + cid);
            if (!cat || cat.classList.contains('dragging') || cat.classList.contains('petting') || cat.style.opacity === '0') return;
            if (Math.random() < .45) return;
            const likes = profile(cid)[0].flatMap(t => LIKES[t] || []);
            const used = qa('.house-cat', stage).filter(c => c !== cat).map(c => c.dataset.piece);
            const liked = placed().filter(id => !FURN[id].wall && !taken.includes(id) && !used.includes(id) && FURN[id].tags.some(t => likes.includes(t)));
            const target = liked.length && Math.random() < .7 ? pick(liked) : null;
            const node = target && qs(`.ch-piece[data-id="${target}"]`);
            const w = cat.offsetWidth || HOUSE_CAT_PX, max = Math.max(5, 100 - (w / sr.width) * 100);
            let left, bottom;
            if (node) {
              taken.push(target);
              const r = node.getBoundingClientRect();
              left = clamp((r.left + r.width / 2 - sr.left - w / 2) / sr.width * 100, 0, max);
              bottom = clamp(sr.bottom - r.bottom, 2, sr.height - HOUSE_CAT_PX - 20);
              if (em) em.textContent = FURN[target].tags.includes('cozy') ? 'zZz' : FURN[target].tags.includes('snack') ? '🍣' : '♪';
            } else {
              // Cats without a favorite spot keep to their own lane, so they don't pile up.
              const lane = here.length > 1 ? i / (here.length - 1) : .5;
              left = clamp(1 + lane * (max - 2) + rnd(-6, 6), 0, max); bottom = (i % 2 ? rnd(58, 96) : rnd(4, 26));
              if (em && Math.random() > .4) em.textContent = pick(['♥', 'zZz', '✨', '🍣', '🎵']);
            }
            // A cat that walks to a toy gets into it, rather than sitting on top of it.
            const toyMood = target && Object.keys(TOY_PIECES).find(k => TOY_PIECES[k].includes(target));
            if (toyMood) cat.dataset.piece = target; else delete cat.dataset.piece;
            cat.style.left = left + '%'; cat.style.bottom = bottom + 'px';
            if (wrap) wrap.innerHTML = catSVG(catById(cid), toyMood || 'happy', HOUSE_CAT_PX);
          });
        }

        // ---------- Bond spotlight, Chat moments & House snacks ----------
        function bondBarHtml(here) {
          if (!here || !here.length) return '';
          const d = data();
          const cur = here.includes(d.cur) ? d.cur : here[0];
          d.cur = cur;
          const c = life(cur), lv = level(c), p = personalityOf(cur);
          const pills = here.length > 1
            ? `<div class="ch-bond-cats">${here.map(id => `<button type="button" class="${id === cur ? 'ch-on' : ''}" onclick="CH.focusCat('${id}')">${catPic(catById(id), null, 20)}<span>${nameOf(id).split(' ').pop()}</span></button>`).join('')}</div>`
            : '';
          return `${pills}
            <div class="ch-bond-info">
              <b class="ch-bond-name" title="${nameOf(cur)}">${nameOf(cur)}</b>
              <span class="ch-bond-hearts" aria-label="Bond ${lv} of 5">${hearts(lv)}</span>
              <span class="ch-bond-en">⚡${energy(cur)}/${maxEnergy(cur)}</span>
            </div>
            <div class="ch-bond-sub">
              <span class="ch-quirk">${p.badge} ${p.title}</span>
              <div class="ch-bond-xp" title="Bond XP ${c.xp}/100"><i style="width:${c.xp}%"></i></div>
            </div>
            <div class="ch-bond-actions">
              <button type="button" class="ch-act-chat" onclick="CH.openChat('${cur}')">💬 Chat</button>
              <button type="button" class="ch-act-snack" onclick="CH.giveSnack('${cur}')">🎁 Snack</button>
              <button type="button" class="ch-act-play" onclick="CH.openDiary('${cur}', 'play')">🧶 Play</button>
            </div>`;
        }
        function refreshBondBar() {
          const bar = qs('#chBondBar');
          if (!bar) return;
          const here = getHouseCats();
          if (!here.length) { bar.style.display = 'none'; bar.innerHTML = ''; return; }
          bar.style.display = '';
          bar.innerHTML = bondBarHtml(here);
        }
        function focusCat(cid) {
          if (!cid || !state.unlocked.includes(cid)) return;
          data().cur = cid;
          saveState();
          playSfx('flip');
          refreshBondBar();
          const node = qs('#hcat-' + cid);
          if (node) {
            node.classList.remove('ch-spotlight');
            void node.offsetWidth;
            node.classList.add('ch-spotlight');
            setTimeout(() => node.classList.remove('ch-spotlight'), 700);
          }
        }
        const CHAT_BY_CAT = {
          mochi: {
            pose: 'love',
            text: 'Chairman Mochi leans over a stack of salmon requisitions. "Define *extra* salmon, Associate."',
            choices: [
              { label: 'Two extra slices, warm rice.', tag: '♥ Sweet', delta: { aa: 2, cc: -1 }, reply: 'Mochi closes both eyes in solemn approval. "Re-elected."', pose: 'eat' },
              { label: 'As much as fits on one plate.', tag: '⚡ Chaos', delta: { cc: 2, or: 1 }, reply: 'Mochi immediately demands the largest baking tray in Sector 4.', pose: 'zoom' },
              { label: 'Strict Ministry ration: one.', tag: '📋 Order', delta: { or: -2, aa: -1 }, reply: 'Mochi stamps your wrist with a dry paw. "We will revisit this."', pose: 'angry' },
            ],
          },
          ink: {
            pose: 'angry',
            text: 'Commissar Ink squints at your clipboard. "Your handwriting leans slightly bourgeois."',
            choices: [
              { label: 'Slide him a sunny window cushion.', tag: '💤 Cozy', delta: { cc: -2, aa: 1 }, reply: 'Ink pauses mid-scowl. "...Ergonomics are state property."', pose: 'sleeping' },
              { label: 'Salute and swap the pen for tuna.', tag: '♥ Sweet', delta: { aa: 2, or: -1 }, reply: 'He coughs politely and files the tuna directly into his cheeks.', pose: 'eat' },
              { label: 'Shred the clipboard together.', tag: '🕶️ Rebel', delta: { or: 2, cc: 2 }, reply: 'Ink watches confetti rain down and whispers, "Off the record... nice."', pose: 'zoom' },
            ],
          },
          albus: {
            pose: 'love',
            text: 'Big Whisker stares straight through your soul. "I saw you blink twice during the morning anthem."',
            choices: [
              { label: 'Blink back slowly, real slow.', tag: '♥ Sweet', delta: { aa: 2, cc: -1 }, reply: 'The Sovereign’s ears soften. "Loyalty... noted in velvet ink."', pose: 'love' },
              { label: 'Offer a tiny paper crown.', tag: '📋 Order', delta: { or: -2, aa: 1 }, reply: 'He perches it proudly. "Adequate tribute. Proceed to lunch."', pose: null },
              { label: 'Ask if he ever naps off duty.', tag: '🧐 Cool', delta: { aa: -1, or: 2 }, reply: '"Surveillance is horizontal at 2 PM," he replies defensively.', pose: 'sleeping' },
            ],
          },
          yuzu: {
            pose: 'sleeping',
            text: 'Inspector Yuzu is melted across the floor. "The sunbeam shifted four centimeters. This is a crisis."',
            choices: [
              { label: 'Scoot the rug gently into light.', tag: '💤 Cozy', delta: { cc: -2, aa: 2 }, reply: 'A rumble shakes the floorboards. "Promotion approved."', pose: 'love' },
              { label: 'Wave a feather near the dust motes.', tag: '⚡ Chaos', delta: { cc: 2, aa: 1 }, reply: 'Yuzu unfolds like a toaster spring and bats the air heroically.', pose: 'zoom' },
              { label: 'Log the shift on Form SUN-12.', tag: '📋 Order', delta: { or: -2, cc: -1 }, reply: 'Yuzu yawns across the form. Signature accepted.', pose: 'sleeping' },
            ],
          },
          nori: {
            pose: 'eat',
            text: 'Citizen Nori stares at the conveyor track. "Which plate is winning the race today?"',
            choices: [
              { label: 'The Tuna Maki on the inside lane.', tag: '♥ Sweet', delta: { aa: 2, cc: -1 }, reply: 'Nori cheers quietly into a napkin. "Go, little champion."', pose: 'eat' },
              { label: 'Toss a plastic lid on the belt.', tag: '⚡ Chaos', delta: { cc: 2, or: 2 }, reply: 'Nori’s pupils go full dinner-plate. Best race of the quarter.', pose: 'zoom' },
              { label: 'Explain gear ratios & speed limits.', tag: '📋 Order', delta: { or: -2, aa: -1 }, reply: 'Nori nods gravely and asks where the turbo button hides.', pose: 'box' },
            ],
          },
          matcha: {
            pose: 'sleeping',
            text: 'Director Matcha adjusts her headset. "Your stress aura is 14% too crunchy. Mandatory purr break."',
            choices: [
              { label: 'Brew tea and sit quietly nearby.', tag: '💤 Cozy', delta: { cc: -2, aa: 2 }, reply: 'Matcha checks you off on the wellness chart with a warm sigh.', pose: 'love' },
              { label: 'Put her headset on play-jazz mode.', tag: '🕶️ Rebel', delta: { or: 2, cc: 1 }, reply: 'She taps one toe. "Unsanctioned lo-fi... weirdly effective."', pose: null },
              { label: 'Ask for the official break memo.', tag: '📋 Order', delta: { or: -2, cc: -1 }, reply: 'She hands you a blank card stamped "NAP." Clear enough.', pose: 'sleeping' },
            ],
          },
          biscuit: {
            pose: 'angry',
            text: 'Auditor Biscuit polishes his monocle. "These sofa cushions are out of fiscal alignment."',
            choices: [
              { label: 'Fluff every cushion to exact 45°.', tag: '📋 Order', delta: { or: -2, cc: -1 }, reply: '"Impeccable cushion governance," Biscuit murmurs, sitting dead center.', pose: 'sleeping' },
              { label: 'Sneak a salmon trim under his paw.', tag: '🕶️ Rebel', delta: { or: 2, aa: 2 }, reply: 'He glances around. "I am classifying this as a field audit."', pose: 'eat' },
              { label: 'Tell him he looks fluffier today.', tag: '🧐 Cool', delta: { aa: -1, cc: 1 }, reply: '"It is winter ledger density!" His tail puffs instantly.', pose: 'angry' },
            ],
          },
          soot: {
            pose: 'sleeping',
            text: 'Stoker Soot radiates furnace heat. "Boiler is happy. Desk is cold. Pick your allegiance."',
            choices: [
              { label: 'Pull up a blanket by the vent.', tag: '💤 Cozy', delta: { cc: -2, aa: 2 }, reply: 'Soot scoots two inches closer. High praise from the furnace union.', pose: 'love' },
              { label: 'Ask what happens at 42 degrees.', tag: '⚡ Chaos', delta: { cc: 2, or: 1 }, reply: 'Soot grins like a coal ember. "The pipes start humming disco."', pose: 'zoom' },
              { label: 'Inspect the boiler safety log.', tag: '📋 Order', delta: { or: -2, aa: -1 }, reply: 'Every page is covered in warm soot pawprints. Compliant enough.', pose: 'box' },
            ],
          },
          ramsay: {
            pose: 'angry',
            text: 'Chef Ramsay-Paws slams a wooden spoon. "WHO put lukewarm rice on my counter?!"',
            choices: [
              { label: 'Own up and remake a fresh batch.', tag: '📋 Order', delta: { or: -2, aa: 1 }, reply: '"Finally, some spine!" He nods and flicks you a garnish leaf.', pose: 'eat' },
              { label: 'Call it "deconstructed warm sushi."', tag: '⚡ Chaos', delta: { cc: 2, or: 2 }, reply: 'He yells for five seconds, then laughs hard enough to tip his toque.', pose: 'zoom' },
              { label: 'Boop his nose gently and pass tea.', tag: '♥ Sweet', delta: { aa: 2, cc: -2 }, reply: 'Silence. "...That was uncalled for. Fine. Good tea."', pose: 'love' },
            ],
          },
          disco: {
            pose: 'zoom',
            text: 'Disco Mackerel drops the shades. "Quick! Curfew siren or bassline?"',
            choices: [
              { label: 'Crank the bassline, dim the lamps.', tag: '🕶️ Rebel', delta: { or: 2, cc: 2 }, reply: 'Disco moonwalks across the tatami. "Sector Groove is open!"', pose: 'zoom' },
              { label: 'Slow groove by the warm heater.', tag: '💤 Cozy', delta: { cc: -2, aa: 2 }, reply: '"Smooth velvet frequency, baby." Soft purring ensues.', pose: 'love' },
              { label: 'Check the decibel ordinance first.', tag: '🧐 Cool', delta: { or: -2, aa: -1 }, reply: 'Disco sighs dramatically. "You sound like my thermostat."', pose: 'angry' },
            ],
          },
          ghost: {
            pose: 'box',
            text: 'Cardboard Phantom rustles from a flap. "Booo... do you have a slightly newer box?"',
            choices: [
              { label: 'Cut a little arched doorway for him.', tag: '♥ Sweet', delta: { aa: 2, cc: -1 }, reply: 'Two glowing eyes peek out with immediate admiration.', pose: 'love' },
              { label: 'Rattle the tape like a thunderbolt.', tag: '⚡ Chaos', delta: { cc: 2, or: 1 }, reply: 'The box hops three inches sideways. "10/10 spook energy!"', pose: 'zoom' },
              { label: 'Label it OFFICIAL ANNEX #07.', tag: '📋 Order', delta: { or: -2, aa: 1 }, reply: '"Tax-exempt haunting," he whispers proudly.', pose: 'box' },
            ],
          },
          wizard: {
            pose: 'zoom',
            text: 'Wizard Bean waves a chopstick wand. "My rice spell fizzled! Pick the next ingredient."',
            choices: [
              { label: 'A pinch of toasted sesame.', tag: '💤 Cozy', delta: { cc: -2, aa: 1 }, reply: 'It sparkles softly and smells like midnight breakfast. Success!', pose: 'eat' },
              { label: 'MAXIMUM glitter nori!', tag: '⚡ Chaos', delta: { cc: 2, or: 2 }, reply: 'The kitchen flashes lavender for a second. Worth it.', pose: 'zoom' },
              { label: 'Consult the approved spellbook.', tag: '📋 Order', delta: { or: -2, aa: -1 }, reply: 'He groans. "Rules ruin perfectly good rice confetti."', pose: 'angry' },
            ],
          },
          toner: {
            pose: 'eat',
            text: 'Toner has half a memo sticking out of his mouth. "Mmph. It tasted like overtime."',
            choices: [
              { label: 'Trade it for a crunchier corner.', tag: '🕶️ Rebel', delta: { or: 2, cc: 1 }, reply: 'Toner happily shreds the HR header instead. Partnership forged.', pose: 'zoom' },
              { label: 'Offer real sushi so he stops.', tag: '♥ Sweet', delta: { aa: 2, cc: -1 }, reply: 'He drops the paper immediately. "You are my favorite intern."', pose: 'eat' },
              { label: 'Tape the memo back together.', tag: '📋 Order', delta: { or: -2, aa: -1 }, reply: 'Toner stares at the tape like a betrayal. Slightly impressed.', pose: 'angry' },
            ],
          },
          bloop: {
            pose: 'box',
            text: 'Bloop nudges a glass of water right to the edge. "Hydrate, citizen. Or else."',
            choices: [
              { label: 'Drink a sip immediately.', tag: '📋 Order', delta: { or: -2, aa: 2 }, reply: 'Bloop slides the cup back one millimeter. Mercy granted.', pose: 'love' },
              { label: 'Push it back gently to watch.', tag: '⚡ Chaos', delta: { cc: 2, or: 1 }, reply: 'A high-stakes tabletop standoff begins. Bloop is thrilled.', pose: 'zoom' },
              { label: 'Put a cozy saucer under it.', tag: '💤 Cozy', delta: { cc: -2, aa: 1 }, reply: 'Bloop approves of dry floors and warm paws.', pose: 'sleeping' },
            ],
          },
          mochi9: {
            pose: null,
            text: 'Mochi-9 tilts her head. "My loaf symmetry sensor reads 94.2%. Advise adjustments."',
            choices: [
              { label: 'Tuck left paw 2mm deeper.', tag: '📋 Order', delta: { or: -2, cc: -1 }, reply: '"Symmetry achieved: 99.8%. Processing purr subroutine."', pose: 'love' },
              { label: 'Poke the squishy side lightly.', tag: '⚡ Chaos', delta: { cc: 2, aa: 1 }, reply: '"ALERT: unexpected boop!" She melts into a lopsided pancake.', pose: 'zoom' },
              { label: 'Tell her imperfect loaves are cutest.', tag: '♥ Sweet', delta: { aa: 2, cc: -2 }, reply: 'Her ears blush faintly. "...Logging emotional patch."', pose: 'love' },
            ],
          },
          overlord: {
            pose: 'sleeping',
            text: 'Overlord Biscuit peeks under the crown. "The heated cushion cooled by one degree. Explain."',
            choices: [
              { label: 'Swap in a freshly warmed towel.', tag: '♥ Sweet', delta: { aa: 2, cc: -2 }, reply: '"Acceptable loyalty. You may guard the snack bowl today."', pose: 'love' },
              { label: 'Roll it into a royal burrito.', tag: '💤 Cozy', delta: { cc: -2, or: -1 }, reply: 'Nothing escapes the blanket fortress except faint royalty snores.', pose: 'sleeping' },
              { label: 'Declare a brief blanket rebellion.', tag: '🕶️ Rebel', delta: { or: 2, aa: -1 }, reply: '"Treason!" He wrestles the blanket edge enthusiastically.', pose: 'zoom' },
            ],
          },
        };
        const CHAT_UNIVERSAL = [
          {
            pose: null,
            text: 'A suspiciously warm cardboard box just arrived on the porch, no return address.',
            choices: [
              { label: 'Line it with a soft folded sweater.', tag: '💤 Cozy', delta: { cc: -2, aa: 1 }, reply: 'Instant claim! Five minutes later, only ear tips are visible.', pose: 'sleeping' },
              { label: 'Cut peek-holes for sneak attacks.', tag: '⚡ Chaos', delta: { cc: 2, or: 1 }, reply: 'A tactical ambush bunker is born immediately.', pose: 'zoom' },
              { label: 'Check the Ministry packing slip.', tag: '📋 Order', delta: { or: -2, aa: -1 }, reply: 'It just says "FOR SITS." Very helpful.', pose: 'box' },
            ],
          },
          {
            pose: 'sleeping',
            text: 'The telescreen starts playing the afternoon loyalty chimes right during nap hour.',
            choices: [
              { label: 'Turn the volume down to a hush.', tag: '🕶️ Rebel', delta: { or: 2, aa: 2 }, reply: 'A conspiratorial slow blink. "We never heard anything."', pose: 'love' },
              { label: 'Drape a cozy towel over the speaker.', tag: '💤 Cozy', delta: { cc: -2, or: 1 }, reply: 'Muted perfection. Peace returns to the cushions.', pose: 'sleeping' },
              { label: 'Salute once so it stays calm.', tag: '📋 Order', delta: { or: -2, aa: -1 }, reply: 'Efficient compliance. Back to ignoring reality.', pose: null },
            ],
          },
          {
            pose: null,
            text: 'You catch them batting a stray red paperclip across the tatami like a championship puck.',
            choices: [
              { label: 'Join in and guard the chair leg goal.', tag: '⚡ Chaos', delta: { cc: 2, aa: 1 }, reply: 'Sudden-death overtime! Both paws everywhere!', pose: 'zoom' },
              { label: 'Return the clip to the desk tray.', tag: '📋 Order', delta: { or: -2, aa: -1 }, reply: 'They watch it go onto the tray, already planning round two.', pose: 'angry' },
              { label: 'Let them keep the trophy.', tag: '🕶️ Rebel', delta: { or: 2, cc: 1 }, reply: 'Victorious chirps! They stash it right beneath the rug.', pose: 'eat' },
            ],
          },
          {
            pose: 'love',
            text: 'Rain taps softly on the awning. They slide up next to your ankle and pretend it was accidental.',
            choices: [
              { label: 'Give slow chin scritches.', tag: '♥ Sweet', delta: { aa: 2, cc: -1 }, reply: 'The engine starts immediately at maximum purr torque.', pose: 'love' },
              { label: 'Stay super still so they nap.', tag: '💤 Cozy', delta: { cc: -2, aa: 1 }, reply: 'You are legally furniture now. Don’t move.', pose: 'sleeping' },
              { label: 'Give a cool little head-nod.', tag: '🧐 Cool', delta: { aa: -1, or: -1 }, reply: 'Mutual respect acknowledged. Neither breaks character.', pose: null },
            ],
          },
          {
            pose: 'eat',
            text: 'A faint whiff of grilled mackerel drifts up from the alley below the porch.',
            choices: [
              { label: 'Whisper "midnight snack mission?"', tag: '🕶️ Rebel', delta: { or: 2, cc: 1 }, reply: 'Ears swivel to full radar dish mode. Ready when you are.', pose: 'zoom' },
              { label: 'Close the window and keep it calm.', tag: '📋 Order', delta: { or: -2, cc: -1 }, reply: 'A deeply tragic sigh echoes through the room.', pose: 'angry' },
              { label: 'Promise a proper treat later.', tag: '♥ Sweet', delta: { aa: 2, cc: 0 }, reply: 'That promise has been notarized in memory forever.', pose: 'eat' },
            ],
          },
          {
            pose: 'box',
            text: 'They stare hard at an empty corner of the ceiling and issue one solemn "ek-ek-ek."',
            choices: [
              { label: 'Lift them closer to investigate.', tag: '⚡ Chaos', delta: { cc: 2, aa: 2 }, reply: 'Peak aerial teamwork! Whatever ghost existed fled instantly.', pose: 'zoom' },
              { label: 'Leave a gentle lamp on for vibes.', tag: '💤 Cozy', delta: { cc: -2, aa: 1 }, reply: 'Warm glow achieved. Ghost downgraded to minor dust speck.', pose: 'sleeping' },
              { label: 'File a ghost incident report.', tag: '🧐 Cool', delta: { aa: -1, or: -2 }, reply: 'They judge your skepticism silently from the shelf.', pose: 'box' },
            ],
          },
          {
            pose: null,
            text: 'Two minutes before shift start, they sprawl squarely across your apron strings.',
            choices: [
              { label: 'Sit down for one tiny cuddle minute.', tag: '♥ Sweet', delta: { aa: 2, or: 1 }, reply: 'Tardiness forgiven on grounds of overwhelming softness.', pose: 'love' },
              { label: 'Wiggle the strings like a wand!', tag: '⚡ Chaos', delta: { cc: 2, aa: 0 }, reply: 'The apron is now an accredited sparring partner.', pose: 'zoom' },
              { label: 'Bribe softly off with gentle praise.', tag: '📋 Order', delta: { or: -2, cc: -1 }, reply: 'Reluctant cooperation. You owe them interest later.', pose: null },
            ],
          },
          {
            pose: 'angry',
            text: 'They found a mirror and are debating whether the rival cat is handsome or a threat.',
            choices: [
              { label: 'Confirm they are clearly the cutest.', tag: '♥ Sweet', delta: { aa: 2, cc: -1 }, reply: 'Chest puffs out proudly. Rival neutralized by charm.', pose: 'love' },
              { label: 'Boop the glass to start drama.', tag: '⚡ Chaos', delta: { cc: 2, or: 2 }, reply: 'Sideways crab-hop achieved! Iconic choreography.', pose: 'zoom' },
              { label: 'Suggest they both just ignore it.', tag: '🧐 Cool', delta: { aa: -1, cc: -1 }, reply: 'They turn their back coolly. Victory by aloofness.', pose: 'sleeping' },
            ],
          },
        ];
        function openChat(cid) {
          if (!state.unlocked.length) return;
          const d = data();
          const id = cid && state.unlocked.includes(cid) ? cid : (state.unlocked.includes(d.cur) ? d.cur : (getHouseCats()[0] || state.unlocked[0]));
          d.cur = id;
          const cat = catById(id), c = life(id);
          if (c.chatDay !== today()) { c.chatDay = today(); c.chatCount = 0; }
          const fresh = (c.chatCount || 0) < 3;
          const pool = [
            ...(CHAT_BY_CAT[id] ? [{ key: 'cat-' + id, ...CHAT_BY_CAT[id] }] : []),
            ...CHAT_UNIVERSAL.map((u, i) => ({ key: 'uni-' + i, ...u })),
          ];
          const choicesPool = pool.filter(p => p.key !== c.lastChat);
          const pr = pick(choicesPool.length ? choicesPool : pool);
          c.lastChat = pr.key;
          saveState();
          const left = Math.max(0, 3 - (c.chatCount || 0));
          const v = sheet(`
            <div class="ch-chat-head">
              <b>💬 ${nameOf(id)}</b>
              <span class="ch-quirk">${fresh ? `Fresh ${left}/3 · +8 ♥` : 'Extra chat · +1 ♥'}</span>
            </div>
            <div class="ch-chat-art">${catPic(cat, pr.pose, 108)}</div>
            <div class="ch-chat-bubble">${pr.text}</div>
            <div class="ch-chat-choices">
              ${pr.choices.map((ch, i) => `<button type="button" data-chat="${i}"><span class="ch-grow">${ch.label}</span><span class="ch-choice-tag">${ch.tag}</span></button>`).join('')}
            </div>
            <button type="button" data-close style="width:100%;margin-top:8px;min-height:38px;background:#EFE6D5">Maybe later</button>
          `);
          qa('[data-chat]', v).forEach(btn => btn.onclick = () => {
            const ch = pr.choices[+btn.dataset.chat];
            if (!ch) return;
            const cNow = life(id);
            if (cNow.chatDay !== today()) { cNow.chatDay = today(); cNow.chatCount = 0; }
            const isFresh = (cNow.chatCount || 0) < 3;
            const gainedXp = isFresh ? 8 : 1;
            if (isFresh) {
              cNow.chatCount = (cNow.chatCount || 0) + 1;
              shiftAxes(id, ch.delta);
            }
            addBondXp(id, gainedXp, { noSave: true });
            state.needs.amused = Math.min(100, state.needs.amused + (isFresh ? 6 : 2));
            if (!cNow.seen.chat) {
              cNow.seen.chat = true;
              note(id, 'first-chat', 'First heart-to-heart', `${nameOf(id)} traded porch gossip with you and seemed to enjoy it.`, ch.pose || 'love');
            } else if (isFresh && cNow.chatCount === 3) {
              note(id, 'chat-' + today(), 'Porch chat', `You and ${nameOf(id)} had three full rounds of conversation today.`, ch.pose || 'love');
            }
            saveState();
            const txtA = qs('#need-txt-amused'), barA = qs('#need-bar-amused');
            if (txtA) txtA.textContent = Math.round(state.needs.amused) + '%';
            if (barA) barA.style.width = state.needs.amused + '%';
            refreshBondBar();
            playSfx(ch.pose === 'angry' ? 'meow' : ch.pose === 'zoom' ? 'flip' : 'purr');
            buzz(18);
            const p = personalityOf(id);
            const axisBits = isFresh
              ? Object.entries(ch.delta || {}).filter(([, val]) => val).map(([k, val]) => `${k === 'cc' ? (val > 0 ? 'Chaos' : 'Cozy') : k === 'aa' ? (val > 0 ? 'Sweet' : 'Aloof') : (val > 0 ? 'Rebel' : 'Order')} +${Math.abs(val)}`).join(' · ')
              : 'Daily chat limit reached — bonus flavor';
            const sh = qs('.ch-sheet', v);
            if (sh) {
              sh.innerHTML = `
                <div class="ch-chat-head">
                  <b>💬 ${nameOf(id)}</b>
                  <span class="ch-quirk">${p.badge} ${p.title}</span>
                </div>
                <div class="ch-chat-art">${catPic(cat, ch.pose, 112)}</div>
                <div class="ch-chat-bubble">${ch.reply}</div>
                <div class="ch-chat-delta"><b>+${gainedXp} Bond XP</b> · ${axisBits}</div>
                <button type="button" data-close style="width:100%;margin-top:8px;background:var(--mint)">Done</button>`;
            }
          });
        }
        const SNACK_OPTS = [
          { key: 'salmon', name: 'Salmon', emoji: '🍣', favKey: 'salmon', type: 'stock' },
          { key: 'tuna', name: 'Tuna', emoji: '🍙', favKey: 'tuna', type: 'stock' },
          { key: 'egg', name: 'Egg', emoji: '🍳', favKey: 'tamago', type: 'stock' },
          { key: 'treat', name: 'Ministry Treat', emoji: '🐟', favKey: null, type: 'chips', cost: 12 },
        ];
        function giveSnack(cid) {
          if (!state.unlocked.length) return;
          const d = data();
          const id = cid && state.unlocked.includes(cid) ? cid : (state.unlocked.includes(d.cur) ? d.cur : (getHouseCats()[0] || state.unlocked[0]));
          d.cur = id;
          const cat = catById(id), c = life(id);
          if (c.snackDay !== today()) { c.snackDay = today(); c.snackCount = 0; }
          const left = Math.max(0, 4 - (c.snackCount || 0));
          const renderPicker = container => {
            const cNow = life(id);
            if (cNow.snackDay !== today()) { cNow.snackDay = today(); cNow.snackCount = 0; }
            const rem = Math.max(0, 4 - (cNow.snackCount || 0));
            container.innerHTML = `
              <div class="ch-chat-head">
                <b>🎁 Snack for ${nameOf(id)}</b>
                <span class="ch-quirk">${rem}/4 today</span>
              </div>
              <div class="ch-chat-art">${catPic(cat, null, 92)}</div>
              <p class="ch-p" style="margin-bottom:6px">${rem > 0 ? 'Pick a snack from your pantry or buy a Ministry Treat.' : `${nameOf(id)} is full for today! Come back tomorrow.`}</p>
              <div class="ch-snack-grid">
                ${SNACK_OPTS.map(opt => {
                  const isFav = opt.favKey && opt.favKey === cat.fav;
                  const have = opt.type === 'stock' ? (state.stock && state.stock[opt.key] || 0) : state.chips;
                  const canAfford = rem > 0 && (opt.type === 'stock' ? have > 0 : have >= opt.cost);
                  const sub = opt.type === 'stock' ? `Stock: ${have}` : `${opt.cost} 🐟`;
                  const bonus = isFav ? '+10 ♥ · +12% Fed' : '+5 ♥ · +8% Fed';
                  return `<button type="button" class="ch-snack-btn${isFav ? ' fav' : ''}" data-snack="${opt.key}" ${canAfford ? '' : 'disabled'}>
                    ${isFav ? '<span class="ch-fav-tag">★ FAV</span>' : ''}
                    <span class="ch-snack-em">${opt.emoji}</span>
                    <b>${opt.name}</b>
                    <small>${sub} · ${bonus}</small>
                  </button>`;
                }).join('')}
              </div>
              <button type="button" data-close style="width:100%;margin-top:8px;min-height:38px;background:#EFE6D5">Close</button>`;
            qa('[data-snack]', container).forEach(btn => btn.onclick = () => {
              const opt = SNACK_OPTS.find(o => o.key === btn.dataset.snack);
              if (!opt) return;
              const cn = life(id);
              if (cn.snackDay !== today()) { cn.snackDay = today(); cn.snackCount = 0; }
              if ((cn.snackCount || 0) >= 4) return toast(`${nameOf(id)} is already full for today!`);
              if (opt.type === 'stock') {
                if (!state.stock || (state.stock[opt.key] || 0) < 1) return toast(`Out of ${opt.name}! Restock in Sushi Shift.`);
                state.stock[opt.key]--;
              } else {
                if (state.chips < opt.cost) return toast(`Need ${opt.cost} 🐟 for a Ministry Treat.`);
                state.chips -= opt.cost;
              }
              cn.snackCount = (cn.snackCount || 0) + 1;
              const isFav = !!(opt.favKey && opt.favKey === cat.fav);
              const xpGain = isFav ? 10 : 5;
              const fedGain = isFav ? 12 : 8;
              if (isFav) {
                shiftAxes(id, { aa: 1 });
                note(id, 'fav-snack', 'Favorite snack', `You gave ${nameOf(id)} ${opt.name} at home. Instant purr overload.`, 'eat');
              }
              addBondXp(id, xpGain, { noSave: true });
              state.needs.fed = Math.min(100, state.needs.fed + fedGain);
              saveState();
              if (typeof updateHud === 'function') updateHud();
              const txtF = qs('#need-txt-fed'), barF = qs('#need-bar-fed');
              if (txtF) txtF.textContent = Math.round(state.needs.fed) + '%';
              if (barF) barF.style.width = state.needs.fed + '%';
              refreshBondBar();
              const roomSvg = qs('#hsvg-' + id);
              if (roomSvg) {
                roomSvg.innerHTML = catSVG(cat, 'ch_eat', HOUSE_CAT_PX);
                setTimeout(() => { if (roomSvg.isConnected) roomSvg.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX); }, 1600);
              }
              playSfx(isFav ? 'fanfare' : 'purr');
              buzz(isFav ? 32 : 16);
              toast(isFav ? `⭐ ${nameOf(id)} LOVED ${opt.name}! +10 ♥ (+12% Fed)` : `${opt.emoji} Fed ${nameOf(id)} ${opt.name}! +5 ♥ (+8% Fed)`);
              const remAfter = Math.max(0, 4 - cn.snackCount);
              container.innerHTML = `
                <div class="ch-chat-head">
                  <b>${opt.emoji} ${nameOf(id)}</b>
                  <span class="ch-quirk">${remAfter}/4 left today</span>
                </div>
                <div class="ch-chat-art">${catPic(cat, 'eat', 112)}</div>
                <div class="ch-chat-bubble">${isFav ? `Absolute favorite! ${nameOf(id)} purrs loudly over the ${opt.name}.` : `${nameOf(id)} nibbles the ${opt.name} happily.`}</div>
                <div class="ch-chat-delta"><b>+${xpGain} Bond XP</b> · +${fedGain}% Fed${isFav ? ' · Sweet +1' : ''}</div>
                <div class="ch-row" style="margin-top:8px">
                  ${remAfter > 0 ? '<button type="button" class="ch-grow" data-more style="background:var(--mustard)">Give another</button>' : ''}
                  <button type="button" class="ch-grow" data-close style="background:var(--mint)">Done</button>
                </div>`;
              const moreBtn = qs('[data-more]', container);
              if (moreBtn) moreBtn.onclick = () => renderPicker(container);
            });
          };
          const v = sheet('<div></div>');
          renderPicker(qs('.ch-sheet', v));
          return left;
        }

        // ---------- Capsule machine ----------
        const COL = { C: '#D9A773', A: '#7FC4A0', S: '#F2C14E' }, RANK = { C: 'Citizen', A: 'Officer', S: 'Politburo' };
        const DUP = { C: 5, A: 15, S: 40 }, PRICE = { C: 20, A: 60, S: 150 }, TICKET_CHIPS = 450;
        const KEEPS = [['cap', 'Bottle Cap', '🔘', 'C'], ['sock', 'Single Sock', '🧦', 'C'], ['clip', 'Red Paperclip', '📎', 'C'], ['leaf', 'Crunchy Leaf', '🍂', 'C'], ['feather', 'Lucky Feather', '🪶', 'C'], ['dice', 'Tiny Die', '🎲', 'C'],
          ['bell', 'Brass Bell', '🔔', 'A'], ['shell', 'Sea Shell', '🐚', 'A'], ['ribbon', 'Silk Ribbon', '🎀', 'A'], ['key', 'Mystery Key', '🗝️', 'A'], ['medal', 'Nap Medal', '🏅', 'S'], ['gem', 'Window Gem', '💎', 'S']]
          .map(([id, name, em, g]) => ({ id: 'keep_' + id, kind: 'keep', name, em, g }));
        const POOL_NAMES = { cats: 'Cats', furn: 'Furniture', keep: 'Keepsakes' };
        const RATES = { cats: [.06, .30], furn: [.10, .40], keep: [.10, .40] };
        const FEATURED = ['disco', 'overlord'];
        const ALBUM = [
          ['night', 'Night Shift', ['soot', 'ghost', 'bloop'], 1], ['dress', 'Dress Code', ['ink', 'matcha', 'biscuit'], 1],
          ['party', 'Party Committee', ['disco', 'wizard', 'ramsay'], 2], ['top', 'Top of the Sofa', ['mochi', 'albus', 'overlord'], 3],
          ['napkit', 'Nap Kit', ['furn_bed', 'furn_kotatsu', 'furn_cushion'], 1], ['study', 'The Study', ['furn_shelf', 'furn_lamp', 'furn_clock', 'furn_record'], 2],
          ['pocket', 'Pocket Treasures', ['keep_sock', 'keep_bell', 'keep_key', 'keep_medal'], 1]];
        let capTab = 'machine', busy = false, spin = 0;
        function poolItems(p) {
          if (p === 'cats') return CATS.map(c => ({ id: c.id, kind: 'cat', name: nameOf(c.id), g: c.grade }));
          if (p === 'keep') return KEEPS;
          return Object.keys(FURN).filter(id => id !== 'furn_box' && !FURN[id].hiddenUnlessOwned).map(id => { const q = DECOR.find(x => x.id === id); return { id, kind: 'furn', name: q.name, g: q.cost <= 45 ? 'C' : q.cost <= 90 ? 'A' : 'S' }; });
        }
        const allItems = () => ['cats', 'furn', 'keep'].flatMap(poolItems);
        const owns = it => it.kind === 'cat' ? state.unlocked.includes(it.id) : it.kind === 'furn' ? state.ownedDecor.includes(it.id) : data().keeps.includes(it.id);
        const starsOf = it => data().stars[it.id] || 1;
        const stars = n => '★'.repeat(n) + '<span style="opacity:.28">' + '★'.repeat(5 - n) + '</span>';
        const itemPic = it => it.kind === 'keep' ? `<span>${it.em}</span>` : it.kind === 'furn' ? furnArt(it.id) : catSVG(catById(it.id), 'happy', 100);
        function grant(it) {
          const d = data();
          if (it.kind === 'furn') state.ownedDecor.push(it.id);
          else if (it.kind === 'keep') d.keeps.push(it.id);
          else {
            state.unlocked.push(it.id); life(it.id); ensureHouses();
            const h = getActiveHouse(); if (getHouseCats(h.id).length < h.capacity) state.catHouseMap[it.id] = h.id;
            seatOwnedCats();
          }
        }
        function roll() {
          const d = data(), pool = d.pool, p = d.pity[pool]; p[0]++; p[1]++;
          const r = Math.random(), [s, a] = RATES[pool];
          let g = r < s ? 'S' : r < a ? 'A' : 'C';
          if (p[1] >= 25) g = 'S'; else if (p[0] >= 10 && g === 'C') g = 'A';
          if (g !== 'C') p[0] = 0; if (g === 'S') p[1] = 0;
          const list = poolItems(pool).filter(i => i.g === g), feat = list.filter(i => FEATURED.includes(i.id));
          const it = feat.length && Math.random() < .5 ? pick(feat) : pick(list);
          const res = { it, isNew: !owns(it), shiny: pool === 'cats' && Math.random() < 1 / 12, stamps: 0, chips: 0 };
          if (res.isNew) { grant(it); d.stars[it.id] = 1; }
          else {
            const s0 = starsOf(it); res.stamps = DUP[it.g] * (s0 >= 5 ? 2 : 1); d.stamps += res.stamps; d.stars[it.id] = Math.min(5, s0 + 1);
            if (it.kind === 'cat') { res.chips = catById(it.id).dupChips; state.chips += res.chips; }
          }
          if (res.shiny && !d.shiny[it.id]) d.shiny[it.id] = true;
          res.stars = d.stars[it.id];
          return res;
        }
        // Memories are written after the reveal, so they never spoil it.
        function arrivals(list) {
          list.filter(r => r.isNew && r.it.kind === 'cat').forEach(r => note(r.it.id, 'arrival', 'First day', `${nameOf(r.it.id)} tumbled out of a capsule${r.shiny ? ', sparkling' : ''} and claimed the nearest warm spot.`));
        }
        function renderCapsule(sc) {
          const d = data(); busy = false;
          const ready = ALBUM.filter(([id, , need]) => !d.claimed.includes(id) && need.every(n => owns(allItems().find(i => i.id === n)))).length;
          sc.innerHTML = `<div class="ch-tabs">${[['machine', 'Machine'], ['album', 'Album' + (ready ? ' 🔴' : '')], ['trade', `Trade · ${d.stamps} ✦`]].map(([k, l]) => `<button type="button" class="${capTab === k ? 'ch-on' : ''}" data-cap="${k}">${l}</button>`).join('')}</div><div id="chCap"></div>`;
          qa('[data-cap]', sc).forEach(b => b.onclick = () => { capTab = b.dataset.cap; playSfx('flip'); renderScreen(); });
          ({ machine, album, trade })[capTab](qs('#chCap', sc));
        }
        // ---------- The dispenser is a toy: loose capsules you can poke, fling and crank into a storm ----------
        const BALL_R = 19;
        const CAT_GRIPES = ['mrrp.', 'this is not my desk.', 'I want a lawyer.', 'soup?', 'put me down.', 'I was napping.', 'file a form first.'];
        const PRIZE_GRIPES = ['blinks slowly. Suspicious.', 'demands rations.', 'has already napped on your forms.', 'files a complaint about the capsule.', 'licks the Ministry seal.', 'pretends not to know you.'];
        let pit = null; // kept between redraws so the pile stays how you left it
        function newPit(w, h) {
          const colors = [COL.C, COL.A, COL.C, '#F6A896', COL.S, '#B8D8F0'];
          const balls = [];
          for (let i = 0; i < 18; i++) balls.push({ x: w / 2 - 100 + (i % 6) * 40 + rnd(-3, 3), y: h - BALL_R - Math.floor(i / 6) * 38, vx: 0, vy: 0, a: rnd(-25, 25), c: colors[(i * 5) % 6] });
          balls[14].cat = pick(state.unlocked.length ? state.unlocked : ['mochi']);
          return { w, h, balls };
        }
        function capsulePit(globe, eye) {
          const w = globe.clientWidth, h = globe.clientHeight;
          if (!w) return { churn() {} };
          if (!pit || pit.w !== w || pit.h !== h) pit = newPit(w, h);
          const balls = pit.balls;
          const nodes = balls.map(b => {
            const n = el(`<i class="ch-ball${b.cat ? ' ch-intern' : ''}" style="--c:${b.c}">${b.cat ? catSVG(catById(b.cat), 'happy', 34) : ''}</i>`);
            globe.appendChild(n); return n;
          });
          let held = null, churn = 0, spinDir = 1, lastSay = 0, look = null;
          const at = e => { const r = globe.getBoundingClientRect(); return [e.clientX - r.left - globe.clientLeft, e.clientY - r.top - globe.clientTop]; };
          const say = b => {
            const now = performance.now(); if (now - lastSay < 2200) return; lastSay = now;
            const s = el(`<span class="ch-say-ball">${pick(CAT_GRIPES)}</span>`);
            s.style.left = clamp(b.x, 60, w - 60) + 'px'; s.style.top = clamp(b.y - 40, 6, h - 40) + 'px';
            globe.appendChild(s); setTimeout(() => s.remove(), 1400); playSfx('meow');
          };
          globe.onpointerdown = e => {
            e.preventDefault();
            const [x, y] = at(e); look = [x, y];
            const near = balls.map(b => [Math.hypot(b.x - x, b.y - y), b]).sort((a, b) => a[0] - b[0])[0];
            if (near[0] < BALL_R + 10) {
              held = near[1]; held.tx = x; held.ty = y; buzz(10); playSfx('crate');
              if (held.cat) say(held);
              drag(e, ev => { const [px, py] = at(ev); held && (held.tx = px, held.ty = py); look = [px, py]; }, () => { held = null; });
            } else {
              // A knock on the glass: everything nearby jumps.
              playSfx('bonk'); buzz(15);
              balls.forEach(b => {
                const d = Math.hypot(b.x - x, b.y - y) || 1; if (d > 110) return;
                const k = (1 - d / 110) * 520;
                b.vx += (b.x - x) / d * k; b.vy += (b.y - y) / d * k - k * 0.7;
                if (b.cat) say(b);
              });
            }
          };
          const walls = b => {
            const R = BALL_R, dome = w / 2;
            const hit = v => { if (b.cat && Math.abs(v) > 330) say(b); };
            if (b.x < R) { hit(b.vx); b.x = R; b.vx = Math.abs(b.vx) * 0.6; }
            if (b.x > w - R) { hit(b.vx); b.x = w - R; b.vx = -Math.abs(b.vx) * 0.6; }
            if (b.y > h - R) { hit(b.vy); b.y = h - R; b.vy = -Math.abs(b.vy) * 0.35; b.vx *= 0.96; }
            if (b.y < dome) {
              const dx = b.x - w / 2, dy = b.y - dome, d = Math.hypot(dx, dy), max = dome - R;
              if (d > max) { const nx = dx / d, ny = dy / d, vn = b.vx * nx + b.vy * ny; b.x = w / 2 + nx * max; b.y = dome + ny * max; if (vn > 0) { b.vx -= 1.6 * vn * nx; b.vy -= 1.6 * vn * ny; } }
            }
          };
          const step = dt => {
            if (held) {
              held.vx = clamp((held.tx - held.x) / dt, -1500, 1500); held.vy = clamp((held.ty - held.y) / dt, -1500, 1500);
              held.x = held.tx; held.y = held.ty; walls(held);
            }
            balls.forEach(b => {
              if (b === held) return;
              b.vy += 1100 * dt;
              if (churn > 0.02) {
                // Cranking paddles the pile round and throws the bottom ones up.
                const dx = b.x - w / 2, dy = b.y - h * 0.62;
                b.vx += -dy * spinDir * 14 * churn * dt; b.vy += dx * spinDir * 14 * churn * dt;
                if (b.y > h - 50) b.vy -= rnd(0, 4200) * churn * dt;
              }
              b.vx *= 0.995; b.x += b.vx * dt; b.y += b.vy * dt;
              walls(b);
            });
            for (let i = 0; i < balls.length; i++) for (let j = i + 1; j < balls.length; j++) {
              const a = balls[i], b = balls[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
              if (d >= BALL_R * 2 || d === 0) continue;
              const nx = dx / d, ny = dy / d, over = BALL_R * 2 - d, wa = a === held ? 0 : b === held ? 1 : 0.5;
              a.x -= nx * over * wa; a.y -= ny * over * wa; b.x += nx * over * (1 - wa); b.y += ny * over * (1 - wa);
              const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
              if (vn < 0) { const j2 = -vn * 1.4; a.vx -= nx * j2 * wa; a.vy -= ny * j2 * wa; b.vx += nx * j2 * (1 - wa); b.vy += ny * j2 * (1 - wa); }
            }
          };
          let last = performance.now();
          const frameLoop = now => {
            if (!globe.isConnected) return;
            const dt = Math.min(0.032, (now - last) / 1000) || 0.016; last = now;
            step(dt / 2); step(dt / 2);
            churn = Math.max(0, churn - dt * 1.6);
            balls.forEach((b, i) => { b.a += b.vx * dt * 2.2; nodes[i].style.transform = `translate(${b.x - BALL_R}px,${b.y - BALL_R}px) rotate(${b.a}deg)`; });
            if (eye) {
              // The Ministry eye follows your finger, or the intern.
              const t = look || (b => [b.x, b.y])(balls.find(b => b.cat));
              eye.style.transform = `translate(${clamp((t[0] - w / 2) / w * 22, -9, 9)}px,${clamp(t[1] / h * 6, 0, 6) - 2}px)`;
            }
            requestAnimationFrame(frameLoop);
          };
          requestAnimationFrame(frameLoop);
          return { churn(deg) { churn = 1; spinDir = deg >= 0 ? 1 : -1; look = null; } };
        }
        function machine(host) {
          const d = data(), p = d.pity[d.pool];
          const permit = adoptionPermit();
          const permitLocked = d.pool === 'cats' && !permit.ok;
          const permitPct = permit.need > 0 ? Math.min(100, (permit.have / permit.need) * 100) : 100;
          const permitCard = permitLocked ? `
            <div class="ch-permit">
              <b>🔒 Adoption Permit Locked</b>
              <div class="ch-permit-bar">
                <div class="ch-permit-txt">Total Bond ♥ ${permit.have} / ${permit.need}</div>
                <div class="ch-meter"><i style="width:${permitPct}%;background:var(--salmon)"></i></div>
              </div>
              <p class="ch-p">Bond with your current cats first! Chat, feed snacks &amp; play in 🏠 House to unlock your next pull.</p>
              <button type="button" onclick="window.goNav ? goNav('home') : setSubTab('house')">🏠 Go Bond</button>
            </div>` : '';
          host.innerHTML = `
            <div class="ch-tabs">${Object.entries(POOL_NAMES).map(([k, v]) => `<button type="button" class="${d.pool === k ? 'ch-on' : ''}" data-pool="${k}">${v}</button>`).join('')}</div>
            ${d.pool === 'cats' ? `<div class="card ch-row ch-event"><span style="flex:none">${catSVG(catById('disco'), 'happy', 32)}</span><div><b>Disco Night</b> · more Disco &amp; Overlord</div></div>` : ''}
            ${permitCard}
            <div class="ch-sign"><span class="ch-eye"><i></i></span><b>MINISTRY DISPENSER 04</b><span>Poke it!</span></div>
            <div class="ch-globe" aria-label="Loose capsules"></div>
            <div class="ch-base"><div class="ch-knob${permitLocked ? ' locked' : ''}" role="button" aria-label="Turn the crank"></div>
              <div class="ch-meter" style="width:170px;margin:8px auto 0"><i style="width:0%"></i></div>
              <div style="font-size:13.5px;font-weight:700;margin-top:4px">${permitLocked ? '🔒 Bond in 🏠 Home to unlock' : 'Turn the crank · 1 🎟️'}</div><div class="ch-outlet"></div></div>
            <div class="ch-row" style="margin:9px 0;font-size:12.5px;font-weight:700">
              <div class="ch-grow">Officer+ in ${Math.max(0, 10 - p[0])}<div class="ch-meter"><i style="width:${Math.min(100, p[0] * 10)}%;background:${COL.A}"></i></div></div>
              <div class="ch-grow">Politburo in ${Math.max(0, 25 - p[1])}<div class="ch-meter"><i style="width:${Math.min(100, p[1] / 25 * 100)}%;background:${COL.S}"></i></div></div></div>
            <div class="ch-row"><button type="button" class="ch-grow" id="chTen" ${state.vouchers < 10 || permitLocked ? 'disabled' : ''} style="background:var(--salmon)">Pull 10 (10 🎟️)</button>
              <button type="button" class="ch-grow" id="chBuy" ${state.chips < TICKET_CHIPS ? 'disabled' : ''}>+1 🎟️ for ${TICKET_CHIPS} 🐟</button></div>`;
          qa('[data-pool]', host).forEach(b => b.onclick = () => { d.pool = b.dataset.pool; saveState(); playSfx('flip'); renderScreen(); });
          qs('#chBuy', host).onclick = () => { if (state.chips < TICKET_CHIPS) return; state.chips -= TICKET_CHIPS; state.vouchers++; saveState(); playSfx('ding'); renderScreen(); };
          qs('#chTen', host).onclick = () => {
            if (d.pool === 'cats' && !adoptionPermit().ok) {
              const pm = adoptionPermit();
              playSfx('bonk');
              return toast(`🔒 Bond with your cats first (${pm.have}/${pm.need} ♥) in 🏠 House!`);
            }
            if (state.vouchers < 10 || busy) return;
            busy = true; state.vouchers -= 10; const res = Array.from({ length: 10 }, roll); saveState(); updateHud(); playSfx('squish'); openTen(res);
          };
          const knob = qs('.ch-knob', host), bar = qs('.ch-base .ch-meter i', host), outlet = qs('.ch-outlet', host);
          const loose = capsulePit(qs('.ch-globe', host), qs('.ch-eye i', host));
          let turned = 0;
          const pull = () => {
            if (d.pool === 'cats' && !adoptionPermit().ok) {
              const pm = adoptionPermit();
              turned = 0; bar.style.width = '0%';
              playSfx('bonk');
              return toast(`🔒 Bond with your cats first (${pm.have}/${pm.need} ♥) in 🏠 House!`);
            }
            busy = true; state.vouchers--; const res = roll(); saveState(); updateHud(); playSfx('squish'); buzz(40);
            // The capsule clunks into the tray before it opens.
            outlet.innerHTML = '<i class="ch-drop"></i>'; outlet.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            setTimeout(() => { playSfx('crate'); buzz(30); }, 320);
            setTimeout(() => { outlet.innerHTML = ''; openOne(res); }, 850);
          };
          const turn = deg => {
            spin += deg; knob.style.transform = `rotate(${spin}deg)`;
            const before = Math.floor(turned / 45); turned = Math.min(360, turned + Math.abs(deg));
            if (Math.floor(turned / 45) > before) { playSfx('crate'); buzz(8); }
            bar.style.width = turned / 3.6 + '%'; loose.churn(deg);
            if (turned >= 360 && !busy) pull();
          };
          knob.onpointerdown = e => {
            e.preventDefault(); if (busy) return;
            if (d.pool === 'cats' && !adoptionPermit().ok) {
              const pm = adoptionPermit();
              playSfx('bonk');
              return toast(`🔒 Adoption Permit locked (${pm.have}/${pm.need} ♥). Bond in 🏠 House first!`);
            }
            if (state.vouchers < 1) { playSfx('bonk'); return toast('No tickets. Claim a memo or buy one.'); }
            const r = knob.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
            let last = Math.atan2(e.clientY - cy, e.clientX - cx), moved = 0;
            drag(e, ev => { const a = Math.atan2(ev.clientY - cy, ev.clientX - cx); let x = a - last; if (x > Math.PI) x -= 2 * Math.PI; if (x < -Math.PI) x += 2 * Math.PI; last = a; x *= 180 / Math.PI; moved += Math.abs(x); if (!busy) turn(x); },
              () => {
                if (moved < 12 && !busy) { const iv = setInterval(() => { if (!knob.isConnected || busy) return clearInterval(iv); turn(18); }, 30); }
                else if (!busy) { turned = 0; bar.style.width = '0%'; }
              });
          };
        }
        function resultHtml(r) {
          const it = r.it;
          return `<b style="font-size:14px">${r.shiny ? '✨ SHINY ✨ ' : ''}${r.isNew ? 'New!' : 'Duplicate'} · ${RANK[it.g]}</b>
            <div class="ch-prize ${r.shiny ? 'ch-shiny' : ''}">${itemPic(it)}</div><h2 class="ch-h2">${it.name}</h2><div class="ch-stars">${stars(r.stars)}</div>
            <p class="ch-p">${r.isNew ? (it.kind === 'furn' ? 'Ready to place in your house.' : it.kind === 'cat' ? (state.catHouseMap[it.id] ? 'Moved into your house.' : 'Waiting in your Box.') : 'Added to your album.') : `Star up, +${r.stamps} ✦${r.chips ? ` and +${r.chips} 🐟` : ''}.`}</p>`;
        }
        // Shake it until it cracks, then swipe the lid off. Plain taps do both too.
        function openOne(res, then) {
          let hits = 0, opened = false; const g = res.it.g;
          // The shell starts plain and may turn mint or gold while you crack it.
          const shades = g === 'S' ? [COL.C, COL.A, COL.S] : g === 'A' ? [COL.C, COL.C, COL.A] : [COL.C, COL.C, COL.C];
          const v = el(`<div class="ch-veil"><div class="ch-sheet"><b class="ch-hint">Shake it! Drag the capsule side to side</b>
            <div class="ch-big" style="--c:${shades[0]}"><i class="ch-top"></i><i class="ch-bot"></i>
              <svg viewBox="0 0 100 100"><path class="k1" d="M50 3 L44 18 L55 27 L47 44"/><path class="k2" d="M97 56 L82 60 L78 72 L63 70 L58 82"/><path class="k3" d="M4 44 L18 48 L22 36 L35 42 L40 52 L52 48 L62 56 L74 46"/></svg></div>
            <div class="ch-noise">&nbsp;</div><div class="ch-pips">○○○</div><div class="ch-tip">Tapping works too</div></div></div>`);
          frame().appendChild(v);
          const big = qs('.ch-big', v), top = qs('.ch-top', v), noise = qs('.ch-noise', v);
          const open = () => {
            if (opened) return; opened = true;
            big.classList.add('open'); top.style.transform = '';
            playSfx(g === 'C' && !res.shiny ? 'flip' : 'fanfare'); buzz(g === 'S' ? [40, 40, 90] : 35);
            const bits = g === 'S' ? ['⭐', '✨', '👑', '📄'] : g === 'A' ? ['✨', '🐾', '📄'] : ['🐾', '📄'];
            const box = qs('.ch-sheet', v);
            for (let i = 0; i < (g === 'S' ? 18 : 10); i++) spark(box, big.offsetLeft + rnd(0, big.offsetWidth), big.offsetTop + rnd(0, big.offsetHeight), pick(bits));
            setTimeout(reveal, 420);
          };
          const reveal = () => {
            const box = qs('.ch-sheet', v);
            box.innerHTML = resultHtml(res) + `<div class="ch-noise">Poke ${res.it.kind === 'cat' ? 'your new comrade' : 'it'}.</div><button type="button" class="ch-approve">📠 STAMP: APPROVED</button>`;
            box.classList.add('ch-pop');
            const prize = qs('.ch-prize', box);
            prize.onclick = () => {
              prize.classList.remove('poked'); void prize.offsetWidth; prize.classList.add('poked');
              playSfx(res.it.kind === 'cat' ? pick(['meow', 'purr', 'squish']) : 'squish'); buzz(12);
              spark(prize, rnd(40, prize.clientWidth - 60), rnd(10, 80), pick(['♥', '!', '💢', '💤']));
              qs('.ch-noise', box).textContent = res.it.kind === 'cat' ? `${res.it.name} ${pick(PRIZE_GRIPES)}` : 'Smells like a government warehouse.';
            };
            const done = qs('.ch-approve', box);
            done.onclick = () => {
              done.disabled = true;
              box.appendChild(el('<div class="ch-stamp">APPROVED<small>PROPERTY OF THE MINISTRY</small></div>'));
              playSfx('crate'); buzz(60);
              setTimeout(() => { v.remove(); arrivals([res]); busy = false; renderScreen(); if (then) then(); }, 650);
            };
          };
          const crack = () => {
            if (hits >= 3) return;
            hits++;
            big.classList.add('c' + hits); big.classList.remove('hit'); void big.offsetWidth; big.classList.add('hit'); buzz(25);
            qs('.ch-pips', v).textContent = '●'.repeat(hits) + '○'.repeat(3 - hits);
            const changed = hits < 3 && shades[hits] !== shades[hits - 1];
            if (hits < 3) big.style.setProperty('--c', shades[hits]);
            noise.textContent = pick(['*mrrp*', '*paperwork noises*', '"let me out"', '*angry purring*', '*rattle*']);
            if (changed) { qs('.ch-hint', v).textContent = shades[hits] === COL.S ? '👁️ It turned GOLD. The Politburo is watching.' : 'The shell changed color!'; playSfx('ding'); }
            else playSfx('squish');
            if (hits === 3) { big.classList.add('loose'); qs('.ch-hint', v).textContent = 'Cracked! Swipe UP to pop the lid'; qs('.ch-tip', v).textContent = 'Or just tap'; }
          };
          let from = null, travel = 0;
          big.onpointerdown = e => {
            e.preventDefault(); if (opened) return;
            from = { x: e.clientX, y: e.clientY, last: e.clientX, moved: 0, cracked: hits };
            drag(e, ev => {
              if (opened) return;
              const dx = ev.clientX - from.x, dy = ev.clientY - from.y, step = Math.abs(ev.clientX - from.last);
              from.last = ev.clientX; from.moved = Math.max(from.moved, Math.hypot(dx, dy));
              if (hits < 3) {
                travel += step;
                big.style.transform = `translateX(${clamp(dx * 0.6, -60, 60)}px) rotate(${clamp(dx * 0.35, -35, 35)}deg)`;
                if (travel >= 110) { travel = 0; crack(); }
              } else if (from.cracked === 3) {
                top.style.transform = `translateY(${Math.min(0, dy)}px) rotate(${Math.min(0, dy) * 0.25}deg)`;
                if (dy < -55) open();
              }
            }, () => {
              big.style.transform = '';
              if (opened) return;
              top.style.transform = '';
              if (from.moved < 10) { if (hits < 3) crack(); else open(); }
            });
          };
          return v;
        }
        function starterRoll(then) {
          if (qs('.ch-starter')) return;
          const r = Math.random(), [s, a] = RATES.cats, g = r < s ? 'S' : r < a ? 'A' : 'C';
          const it = pick(poolItems('cats').filter(i => i.g === g && RIG_CATS[i.id]));
          const res = { it, isNew: true, shiny: Math.random() < 1 / 12, stars: 1, stamps: 0, chips: 0 };
          // Saved before the reveal, so closing the app cannot re-roll it.
          grant(it); data().stars[it.id] = 1; data().cur = it.id;
          if (res.shiny) data().shiny[it.id] = true;
          saveState();
          const v = openOne(res, then); v.classList.add('ch-starter');
          qs('.ch-hint', v).innerHTML = 'Associate #4092, meet your cat.<br><span style="opacity:.7">Shake!</span>';
        }
        function openTen(res) {
          const open = new Set();
          const v = el(`<div class="ch-veil"><div class="ch-sheet"><b class="ch-hint">Swipe across the capsules to pop them</b><div class="ch-ten">${res.map((r, i) => `<button type="button" class="ch-cell shut" data-i="${i}" style="--c:${COL[r.it.g]};animation-delay:${i * 0.07}s" aria-label="Capsule ${i + 1}"></button>`).join('')}</div><div class="ch-detail"></div><button type="button" class="ch-all" style="width:100%">Open all</button></div></div>`);
          frame().appendChild(v);
          const reveal = (i, quiet) => {
            const r = res[i], c = qs(`[data-i="${i}"]`, v);
            if (!open.has(i)) { open.add(i); c.className = 'ch-cell popped' + (r.shiny ? ' ch-shiny' : ''); buzz(12); c.style.background = r.it.g === 'S' ? '#FCE39D' : r.it.g === 'A' ? '#C8E6D5' : '#FFFDF9'; c.innerHTML = itemPic(r.it) + (r.isNew ? '<span class="tag">NEW</span>' : ''); if (!quiet) playSfx(r.it.g === 'C' ? 'flip' : 'fanfare'); }
            if (!quiet) qs('.ch-detail', v).innerHTML = `<p class="ch-p"><b>${r.it.name}</b> · ${RANK[r.it.g]}${r.shiny ? ' · ✨ shiny' : ''}<br><span class="ch-stars">${stars(r.stars)}</span></p>`;
            if (open.size === 10) { qs('.ch-hint', v).textContent = `${res.filter(r => r.isNew).length} new · +${res.reduce((a, r) => a + r.stamps, 0)} ✦ · +${res.reduce((a, r) => a + r.chips, 0)} 🐟`; qs('.ch-all', v).textContent = 'Done'; }
          };
          qa('[data-i]', v).forEach(c => c.onclick = () => reveal(+c.dataset.i));
          qs('.ch-ten', v).onpointerdown = e => {
            const pop = ev => { const c = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-i]'); if (c && v.contains(c) && !open.has(+c.dataset.i)) reveal(+c.dataset.i); };
            pop(e); drag(e, pop);
          };
          qs('.ch-all', v).onclick = () => { if (open.size === 10) { v.remove(); arrivals(res); busy = false; renderScreen(); return; } res.forEach((_, i) => reveal(i, true)); playSfx('fanfare'); };
        }
        function cell(it) {
          const o = owns(it);
          return `<button type="button" class="ch-cell${o ? (data().shiny[it.id] ? ' ch-shiny' : '') : ' no'}" data-look="${it.id}" style="background:${o ? (it.g === 'S' ? '#FCE39D' : it.g === 'A' ? '#C8E6D5' : '#FFFDF9') : '#EFE6D5'}">${itemPic(it)}${o ? `<span class="tag">${starsOf(it)}★</span>` : ''}</button>`;
        }
        function album(host) {
          const d = data(), all = allItems(), by = Object.fromEntries(all.map(i => [i.id, i])), have = all.filter(owns).length;
          host.innerHTML = `<div class="card"><b>Collected ${have} of ${all.length}</b><div class="ch-meter" style="margin-top:6px"><i style="width:${have / all.length * 100}%"></i></div></div>
            ${ALBUM.map(([id, n, need, pay]) => { const c = need.filter(x => owns(by[x])).length, cl = d.claimed.includes(id); return `<div class="card"><div class="ch-row"><b class="ch-grow">${n} · ${c}/${need.length}</b><button type="button" data-claim="${id}" ${c < need.length || cl ? 'disabled' : ''} style="min-height:36px;padding:4px 9px;background:var(--mint)">${cl ? 'Claimed ✓' : `Claim ${pay} 🎟️`}</button></div><div class="ch-grid">${need.map(x => cell(by[x])).join('')}</div></div>`; }).join('')}
            ${Object.entries(POOL_NAMES).map(([k, n]) => `<div class="card"><b>All ${n.toLowerCase()}</b><div class="ch-grid">${poolItems(k).map(cell).join('')}</div></div>`).join('')}`;
          qa('[data-claim]', host).forEach(b => b.onclick = () => { const s = ALBUM.find(x => x[0] === b.dataset.claim); if (d.claimed.includes(s[0])) return; d.claimed.push(s[0]); state.vouchers += s[3]; saveState(); updateHud(); playSfx('fanfare'); toast(`${s[1]} complete: +${s[3]} 🎟️`); renderScreen(); });
          qa('[data-look]', host).forEach(c => c.onclick = () => {
            const it = by[c.dataset.look], o = owns(it);
            sheet(`<b>${RANK[it.g]}</b><div class="ch-prize ${o && d.shiny[it.id] ? 'ch-shiny' : ''}" style="${o ? '' : 'filter:brightness(0);opacity:.25'}">${itemPic(it)}</div><h2 class="ch-h2">${o ? it.name : '???'}</h2>${o ? `<div class="ch-stars">${stars(starsOf(it))}</div>` : '<p class="ch-p">Not found yet. Pull for it or trade stamps.</p>'}<button type="button" data-close style="width:100%;margin-top:8px">Close</button>`);
          });
        }
        function trade(host) {
          const d = data(), missing = allItems().filter(i => !owns(i)).sort((a, b) => PRICE[a.g] - PRICE[b.g]);
          host.innerHTML = `<div class="card"><h2 class="ch-h2">${d.stamps} ✦ stamps</h2><p class="ch-p">Duplicates turn into stamps. Spend them on exactly the one you want.</p></div>
            ${missing.map(it => `<div class="card ch-row"><span class="ch-cell" style="width:56px;flex:none;background:#EFE6D5">${itemPic(it)}</span><div class="ch-grow"><b>${it.name}</b><div style="font-size:13px;opacity:.7">${RANK[it.g]}</div></div><button type="button" data-trade="${it.id}" ${d.stamps < PRICE[it.g] ? 'disabled' : ''}>${PRICE[it.g]} ✦</button></div>`).join('') || '<div class="card">You have everything.</div>'}`;
          qa('[data-trade]', host).forEach(b => b.onclick = () => {
            const it = allItems().find(i => i.id === b.dataset.trade);
            if (owns(it) || d.stamps < PRICE[it.g]) return;
            d.stamps -= PRICE[it.g]; grant(it); d.stars[it.id] = 1; saveState(); playSfx('fanfare'); toast(`Traded for ${it.name}`); arrivals([{ it, isNew: true }]); renderScreen();
          });
        }

        // ---------- Cat diaries ----------
        const toyArt = (key, fallbackSvg, size = 40) => (typeof BMW_ASSETS !== 'undefined' && BMW_ASSETS[key])
          ? `<img src="${BMW_ASSETS[key]}" alt="" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;pointer-events:none"/>`
          : fallbackSvg;
        const BRUSH_ICON = '<svg viewBox="0 0 28 28" aria-hidden="true" style="width:1.08em;height:1.08em;display:block;margin:1px auto;pointer-events:none"><g stroke="#4A3728" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M11 16 L4.5 22.5 Q3 24 4.5 25.5 Q6 27 7.5 25.5 L14 19Z" fill="#C89B6E"/><ellipse cx="16.5" cy="11.2" rx="7.8" ry="6" transform="rotate(-42 16.5 11.2)" fill="#D9A773"/><ellipse cx="17.6" cy="12.3" rx="5.2" ry="3.8" transform="rotate(-42 17.6 12.3)" fill="#FAF3E6"/></g><g fill="#7C6253"><circle cx="15.3" cy="11.2" r="1"/><circle cx="17.9" cy="9.9" r="1"/><circle cx="17.1" cy="13.2" r="1"/><circle cx="19.8" cy="11.9" r="1"/><circle cx="18.9" cy="14.7" r="1"/></g></svg>';
        const FEATHER_SVG = '<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" style="display:block;pointer-events:none"><g stroke="#4A3728" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M10 38 Q16 26 26 14 Q34 6 42 5 Q41 14 33 23 Q23 33 10 38Z" fill="#F6A896"/><path d="M15 33 Q22 25 32 16 Q37 11 40 7 Q38 14 31 22 Q24 29 15 33Z" fill="#FCE39D"/><path d="M16 32 Q12 22 18 14 Q23 8 30 9 Q26 17 22 25Z" fill="#8CCFC2"/><path d="M9 39 Q20 28 38 10" fill="none" stroke="#4A3728" stroke-width="2.2"/><circle cx="10" cy="39" r="3.2" fill="#F2C14E"/></g></svg>';
        const HANDLE_SVG = '<svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true" style="display:block;pointer-events:none"><g stroke="#4A3728" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"><circle cx="20" cy="20" r="11" fill="#C89B6E"/><circle cx="20" cy="20" r="6.5" fill="#E8C391"/><path d="M14.5 16.5 Q20 14 25.5 16.5 M14.5 23.5 Q20 26 25.5 23.5" fill="none" stroke="#8B5E3C" stroke-width="2"/><circle cx="20" cy="20" r="2.2" fill="#F2C14E"/></g></svg>';
        const YARN_SVG = '<svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true" style="display:block;pointer-events:none"><path d="M35 35 Q44 37 42 43 Q40 46 35 44" fill="none" stroke="#7A5BA8" stroke-width="2.6" stroke-linecap="round"/><circle cx="23" cy="23" r="17" fill="#B497D6" stroke="#4A3728" stroke-width="2.5"/><path d="M9 17 Q23 8 38 18" fill="none" stroke="#7CCFC2" stroke-width="4.4" stroke-linecap="round"/><path d="M8 25 Q23 15 39 27" fill="none" stroke="#7A5BA8" stroke-width="2.2" stroke-linecap="round"/><path d="M11 33 Q23 23 36 34" fill="none" stroke="#7CCFC2" stroke-width="3.6" stroke-linecap="round"/><path d="M16 9 Q10 23 18 38" fill="none" stroke="#7A5BA8" stroke-width="2.2" stroke-linecap="round"/><path d="M27 8 Q21 23 29 38" fill="none" stroke="#F0E9FA" stroke-width="2" stroke-linecap="round"/><path d="M33 12 Q28 24 34 35" fill="none" stroke="#3E9C8E" stroke-width="2.2" stroke-linecap="round"/><circle cx="23" cy="23" r="17" fill="none" stroke="#4A3728" stroke-width="2.5"/></svg>';
        const BRUSH_SVG = '<svg viewBox="0 0 52 52" width="46" height="46" aria-hidden="true" style="display:block;pointer-events:none"><g stroke="#4A3728" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M19 30 L6 42 Q4 44.5 6.5 47 Q9 49 11.5 46.5 L24 34Z" fill="#C89B6E"/><ellipse cx="30" cy="21" rx="15" ry="11.5" transform="rotate(-40 30 21)" fill="#D9A773"/><ellipse cx="31.5" cy="22.5" rx="11" ry="8" transform="rotate(-40 31.5 22.5)" fill="#FAF3E6"/></g><g fill="#8B5E3C"><circle cx="26" cy="20" r="1.4"/><circle cx="30" cy="17" r="1.4"/><circle cx="34.5" cy="15.5" r="1.4"/><circle cx="28.5" cy="23.5" r="1.4"/><circle cx="33" cy="21" r="1.4"/><circle cx="37" cy="19.5" r="1.4"/><circle cx="31.5" cy="27" r="1.4"/><circle cx="35.5" cy="24.5" r="1.4"/></g></svg>';
        const TOYS = { wand: ['🪶', 'Wand'], yarn: ['🧶', 'Yarn'], brush: [BRUSH_ICON, 'Brush'], treats: ['🍣', 'Sushi'], hide: ['📦', 'Hide'] };
        const TRAIT = { Glutton: 'Treats count double. Too many ends in a food coma.', Diva: 'Loves a good brushing. Refuses anything off the floor.', Sleepy: 'Tires fast and may nod off mid-game.', Cuddly: 'Brushing builds bond twice as fast.',
          Shy: 'Jerk the wand near them and they bolt. Go slow.', Proud: 'Stop brushing when they have had enough.', Chaotic: 'Hits yarn like it owes them money.', Curious: 'Extra bond from hide and seek.',
          Hunter: 'Earned by catching the feather 5 times. Pounces faster.', Velvet: 'Earned by 4 full brushings.', Acrobat: 'Earned by 4 mid-air treat catches.', Rallyer: 'Earned by a yarn rally of 6.', Detective: 'Earned by finding them 4 times.' };
        const EARN = { catches: ['Hunter', 5], groomed: ['Velvet', 4], air: ['Acrobat', 4], found: ['Detective', 4] };
        const LEVEL = ['', 'lets you sit nearby without comment.', 'has started waiting for you by the door.', 'told you a secret about the warm spot behind the server.', 'saves you the second-best cushion.', 'would follow you to any sector. Best friends.'];
        const BOX = '<svg viewBox="0 0 100 90"><g stroke="#4A3728" stroke-width="3" stroke-linejoin="round"><path d="M10 36 L0 22 L30 26 L34 36Z" fill="#E8C391"/><path d="M90 36 L100 22 L70 26 L66 36Z" fill="#E8C391"/><path d="M10 36 H90 V86 H10Z" fill="#D9A773"/><path d="M42 36 H58 V52 H42Z" fill="#F2CC8F"/></g><g fill="#4A3728"><circle cx="50" cy="72" r="6"/><circle cx="41" cy="64" r="3"/><circle cx="50" cy="61" r="3"/><circle cx="59" cy="64" r="3"/></g></svg>';
        let dTab = 'play', toy = 'wand', game = null, raf = 0, root = null;
        const traits = id => [...profile(id)[0], ...life(id).earned];
        const level = c => Math.min(5, Math.floor(c.xp / 20));
        const hearts = n => '♥'.repeat(n) + '♡'.repeat(5 - n);
        const peeveOf = id => { const t = profile(id)[0]; return t.includes('Shy') ? 'Sudden movements' : t.includes('Proud') ? 'Being brushed too long' : t.includes('Diva') ? 'Floor food' : t.includes('Sleepy') ? 'Being rushed' : 'Being ignored'; };
        // Birthdays, growing up and the odd present are noticed when you look in on a cat.
        function checkIn(id) {
          const c = life(id), age = ageOf(id), st = stageOf(age).n, year = Math.floor(age / 30);
          firstDay(id);
          if (c.stage && c.stage !== st) note(id, 'grew-' + st, `${nameOf(id)} grew up: ${st}`, st === 'Elder' ? 'Slower now. Sits closer than before.' : 'The old collar no longer fits. Refuses to discuss it.');
          else if (c.year !== undefined && c.year !== year) note(id, 'bday-' + year, 'Birthday', `${nameOf(id)} turned ${year * 30} days old and expects a fuss.`);
          c.stage = st; c.year = year;
          if (c.seenDay !== today()) {
            if (c.seenDay && level(c) >= 2 && Math.random() < .4) { state.chips += 10; updateHud(); note(id, 'gift-' + today(), 'A present', `Left ${pick(['a bottle cap', 'one sock', 'a paperclip', 'a very good leaf', 'a button'])} and 10 Fish-Chips by your chair.`); }
            c.seenDay = today();
          }
          saveState();
        }
        function openDiary(cid, tab) {
          const d = data();
          if (!state.unlocked.length) return;
          d.cur = cid && state.unlocked.includes(cid) ? cid : state.unlocked.includes(d.cur) ? d.cur : (getHouseCats()[0] || state.unlocked[0]);
          closeDiary(true);
          root = el('<div class="ch-full"><div class="ch-head"><button type="button" id="chBack" style="min-height:38px;padding:4px 11px">←</button><span class="ch-grow">Cat Diaries</span></div><div class="ch-who"></div><div class="ch-tabs"></div><div class="ch-body"></div></div>');
          frame().appendChild(root);
          qs('#chBack', root).onclick = () => { closeDiary(); renderScreen(); };
          dTab = tab || 'play'; checkIn(d.cur); drawDiary();
        }
        function stopGame() {
          for (const cancel of [...activeDrags]) cancel();
          activeDrags.clear();
          cancelAnimationFrame(raf);
          if (game && game.end) game.end();
          game = null;
        }
        function closeDiary(quiet) { stopGame(); if (root) { root.remove(); root = null; } if (!quiet) saveState(); }
        function drawWho() {
          const d = data(), who = qs('.ch-who', root), sl = who.scrollLeft;
          who.innerHTML = state.unlocked.map(id => `<button type="button" class="${d.cur === id ? 'ch-on' : ''}" data-who="${id}">${catPic(catById(id), null, 40)}<span>${unread(id) ? '🔴 ' : ''}${nameOf(id).split(' ').pop()}</span><span style="color:#D9534F">${hearts(level(life(id)))}</span></button>`).join('');
          who.scrollLeft = sl;
          qa('[data-who]', who).forEach(b => b.onclick = () => { d.cur = b.dataset.who; playSfx('meow'); checkIn(d.cur); drawDiary(); });
        }
        const memLabel = id => `Memories ${data().mem.filter(m => m.cat === id || m.partner === id).length}${unread(id) ? ' 🔴' : ''}`;
        function drawDiary() {
          if (!root) return;
          const d = data(); stopGame(); drawWho();
          const tabs = qs('.ch-full>.ch-tabs', root);
          tabs.innerHTML = [['play', 'Play'], ['about', 'Profile'], ['mem', memLabel(d.cur)]].map(([k, l]) => `<button type="button" class="${dTab === k ? 'ch-on' : ''}" data-dt="${k}">${l}</button>`).join('');
          qa('[data-dt]', tabs).forEach(b => b.onclick = () => { dTab = b.dataset.dt; playSfx('flip'); drawDiary(); });
          ({ play: playTab, about: aboutTab, mem: memTab })[dTab](qs('.ch-body', root));
        }
        function aboutTab(host) {
          const d = data(), id = d.cur, c = life(id), age = ageOf(id), st = stageOf(age), cat = catById(id);
          const lv = level(c), p = personalityOf(id), buffPct = lv * 12;
          const axesRows = [
            ['Cozy', 'Chaotic', p.axes.cc],
            ['Aloof', 'Affectionate', p.axes.aa],
            ['Order', 'Rebel', p.axes.or],
          ];
          const milestones = [
            [1, 'Lv.1', 'Nearby'],
            [2, 'Lv.2', 'Permit'],
            [3, 'Lv.3', c.bondRewards[3] ? '+1🎟️ ✓' : '+1🎟️'],
            [4, 'Lv.4', 'Gifts'],
            [5, 'Lv.5', c.bondRewards[5] ? '+1🎟️ & +60% ✓' : '+1🎟️ & +60%'],
          ];
          host.innerHTML = `<div class="ch-scroll"><div class="card" style="text-align:center"><div style="display:flex;justify-content:center">${catPic(cat, null, 130 * st.scale)}</div><h2 class="ch-h2">${nameOf(id)}</h2><p class="ch-p">${cat.title}<br>${st.n} · ${age} days old · next birthday in ${30 - (age % 30)} days</p></div>
            <div class="card"><div class="ch-row"><h2 class="ch-h2 ch-grow" style="text-align:left">Bond <span style="color:#D9534F">${hearts(lv)}</span></h2><span class="ch-quirk">Shift Boost +${buffPct}%</span></div><div class="ch-meter"><i style="width:${c.xp}%"></i></div><p class="ch-p">${lv ? `${nameOf(id)} ${LEVEL[lv]}` : 'Still sizing you up.'}</p><div class="ch-roadmap">${milestones.map(([m, label, sub]) => `<div class="ch-road-step${lv >= m ? ' done' : ''}"><b>${label}</b><span>${sub}</span></div>`).join('')}</div></div>
            <div class="card"><div class="ch-row" style="margin-bottom:6px"><h2 class="ch-h2 ch-grow" style="text-align:left;margin:0">Personality</h2><span class="ch-quirk">${p.badge} ${p.title}</span></div><p class="ch-p" style="margin-bottom:8px;opacity:.85">${p.summary}</p>
              ${axesRows.map(([l, r, val]) => `<div class="ch-axis"><div class="ch-axis-labels"><span>${l}</span><b>${val > 0 ? '+' : ''}${val}</b><span>${r}</span></div><div class="ch-axis-track"><span class="ch-axis-dot" style="left:${clamp((val + 10) * 5, 0, 100)}%"></span></div></div>`).join('')}
              <div style="margin-top:8px">${traits(id).map(t => `<p class="ch-p"><span class="ch-tag">${t}</span> ${TRAIT[t]}</p>`).join('')}</div><p class="ch-p" style="opacity:.7">Chats, snacks &amp; how you play shape who they become.</p></div>
            <div class="card"><h2 class="ch-h2">What you've learned</h2><p class="ch-p">Favorite: <b>${c.seen.fav ? TOYS[profile(id)[2]][1] : '??? (keep playing)'}</b></p><p class="ch-p">Pet peeve: <b>${c.seen.peeve ? peeveOf(id) : '??? (you will find out)'}</b></p><p class="ch-p">Perk at the sushi bar: ${cat.trait} <b style="color:#2E7D32">(x${bondBuffMult(id).toFixed(2)})</b></p></div></div>`;
        }
        function memTab(host) {
          const d = data(), id = d.cur, list = d.mem.filter(m => m.cat === id || m.partner === id);
          host.innerHTML = `<div class="ch-scroll"><p class="ch-p">Frame up to 3 for your wall.</p>${list.map(m => `<div class="card ch-mem">${catPage(m)}<button type="button" data-fr="${d.mem.indexOf(m)}" class="ch-frame${m.framed ? ' ch-on' : ''}">${m.framed ? 'Framed ✓' : 'Frame it'}</button></div>`).join('')}</div>`;
          // Read now: drop the dots, but leave the NEW tags on screen until you come back.
          list.forEach(m => delete m.fresh); saveState(); drawWho();
          const tabBtn = qs('[data-dt="mem"]', root); if (tabBtn) tabBtn.textContent = memLabel(id);
          qa('[data-fr]', host).forEach(b => b.onclick = () => {
            const m = d.mem[+b.dataset.fr];
            if (!m.framed && d.mem.filter(x => x.framed).length >= 3) return toast('The wall holds 3. Take one down first.');
            m.framed = !m.framed; saveState(); playSfx('flip'); b.classList.toggle('ch-on', m.framed); b.textContent = m.framed ? 'Framed ✓' : 'Frame it';
          });
        }
        function playTab(host) {
          const id = data().cur;
          host.innerHTML = `<div class="ch-facts"><span>${stageOf(ageOf(id)).n}, ${ageOf(id)}d</span>${traits(id).map(t => `<span class="ch-tag">${t}</span>`).join('')}</div>
            <div class="ch-toys">${Object.entries(TOYS).map(([k, [i, n]]) => `<button type="button" class="${toy === k ? 'ch-on' : ''}" data-toy="${k}"><span>${i}</span>${n}</button>`).join('')}</div>
            <div class="ch-play"><div class="ch-gauge"></div><div class="ch-say"></div></div>`;
          qa('[data-toy]', host).forEach(b => b.onclick = () => { toy = b.dataset.toy; playSfx('flip'); stopGame(); playTab(host); });
          startGame(qs('.ch-play', host));
        }
        function startGame(P) {
          const d = data(), id = d.cur, c = life(id), st = stageOf(ageOf(id)), name = nameOf(id), cat0 = catById(id);
          const W = P.clientWidth, H = P.clientHeight;
          const has = t => traits(id).includes(t);
          const say = t => { const e = qs('.ch-say', P); if (e) e.textContent = t; };
          const G = game = {};
          const drawGauge = () => { const g = qs('.ch-gauge', P); if (g) g.innerHTML = `<div>Energy<div class="ch-meter"><i style="width:${energy(id) / maxEnergy(id) * 100}%;background:#7FC4A0"></i></div></div>` + (G.gauge ? G.gauge() : ''); };
          const remember = (key, title, text, pose) => {
            const added = note(id, key, title, text, pose);
            if (added) { drawWho(); const tab = qs('[data-dt="mem"]', root); if (tab) tab.textContent = memLabel(id); }
            return added;
          };
          const need = (k, n) => { state.needs[k] = Math.min(100, state.needs[k] + n); };
          const gain = (xp, kind) => {
            if (st.n === 'Elder') xp *= 1.5;
            if (kind === profile(id)[2]) { xp *= 1.6; if (!c.seen.fav) { c.seen.fav = true; remember('fav', 'Found their favorite', `${name} could do ${TOYS[kind][1].toLowerCase()} all day. Now you know.`); } }
            addBondXp(id, Math.round(xp), { remember, noSave: true });
            need(kind === 'brush' ? 'cozy' : kind === 'treats' ? 'fed' : 'amused', 4);
            const page = `day-${today()}`;
            if (!d.mem.some(m => m.cat === id && m.day === today() && m.key !== 'arrival')) remember(page, { wand: 'Feather day', yarn: 'Yarn day', brush: 'Brushing day', treats: 'Sushi day', hide: 'Hide and seek' }[kind], `${name} ${DAYS[kind][today() % 3]}`);
            saveState(); drawWho();
          };
          const earn = t => { if (c.earned.includes(t)) return; c.earned.push(t); remember('tr' + t, `New trait: ${t}`, `How you play is changing who ${name} is. ${TRAIT[t]}`); };
          const count = k => { c.count[k] = (c.count[k] || 0) + 1; const e = EARN[k]; if (e && c.count[k] >= e[1]) earn(e[0]); saveState(); };
          const asleep = () => `${name} is worn out. Energy comes back a point a minute, or pick another cat.`;
          const spend = () => {
            const e = energy(id); if (e >= maxEnergy(id)) c.et = Date.now();
            c.energy = Math.max(0, e - (has('Sleepy') ? 1.5 : 1)); saveState(); drawGauge();
            if (c.energy < 1) { c.energy = 0; remember('nap', 'Out cold', `Played until the batteries ran out. ${name} is now furniture.`); say(asleep()); return false; }
            return true;
          };
          const tired = () => { if (energy(id) < 1) { say(asleep()); return true; } return false; };

          const size = Math.min(150, W * .38) * st.scale;
          const cat = { x: W * .5, y: H * .6, el: el(`<div class="ch-pcat" style="width:${size}px;height:${size}px">${catPic(cat0, null, size)}</div>`), pose: null };
          P.appendChild(cat.el);
          const put = () => { cat.el.style.transform = `translate(${cat.x - size / 2}px,${cat.y - size / 2}px)`; };
          const pose = n => { if (cat.pose === (n || null)) return; cat.pose = n || null; const flip = cat.el.firstElementChild.style.scale; cat.el.innerHTML = catPic(cat0, n, size); cat.el.firstElementChild.style.scale = flip; };
          const cls = k => { cat.el.className = 'ch-pcat ' + (k || ''); };
          const face = dx => { if (Math.abs(dx) > 2) cat.el.firstElementChild.style.scale = dx > 0 ? '-1 1' : '1 1'; };
          const toward = (tx, ty, speed, dt) => { const dx = tx - cat.x, dy = ty - cat.y, dist = Math.hypot(dx, dy); if (dist < 2) return dist; const s = Math.min(dist, speed * st.speed * dt); cat.x = clamp(cat.x + dx / dist * s, size / 2, W - size / 2); cat.y = clamp(cat.y + dy / dist * s, H * .3, H - size / 2 - 34); face(dx); return dist - s; };
          const xy = e => { const r = P.getBoundingClientRect(); return [clamp(e.clientX - r.left, 0, W), clamp(e.clientY - r.top, 0, H)]; };
          const toyEl = (ch, sz = 40) => { const t = el(`<div class="ch-toy" style="width:${sz}px;height:${sz}px;display:flex;align-items:center;justify-content:center">${ch}</div>`); t._sz = sz; P.appendChild(t); return t; };
          const move = (t, x, y, r = 0) => { const half = (t._sz || 40) / 2; t.style.transform = `translate(${x - half}px,${y - half}px) rotate(${r}deg)`; };
          const echo = d.mem.find(m => m.cat === id && m.key === 'first-' + toy);
          const hello = t => say(echo ? `${name} remembers your first ${TOYS[toy][1].toLowerCase()} game. ${t}` : t);
          const first = (title, text, p) => remember('first-' + toy, title, text, p);

          if (toy === 'wand') {
            const sv = el('<svg class="ch-string ch-wand"><path class="stick" fill="none" stroke="#8B5E3C" stroke-width="6" stroke-linecap="round"/><path class="grip" fill="none" stroke="#4A3728" stroke-width="11" stroke-linecap="round"/></svg>');
            P.appendChild(sv); const f = toyEl(FEATHER_SVG, 40), hand = toyEl(HANDLE_SVG, 36);
            // (hx,hy) is your finger on the handle. (fx,fy) is the feather on the far end, which the cat hunts.
            const REACH = Math.min(110, Math.max(64, H * 0.42));
            let hx = W * .8, hy = Math.max(REACH, H - 85), fx = 0, fy = 0, tx = 0, ty = 0, down = false, speed = 0, mode = 'watch', t = 0, scared = 0;
            const aim = () => {
              const lean = clamp((W / 2 - hx) / (W / 2), -1, 1);   // tip leans toward the middle of the floor
              tx = clamp(hx + lean * 75, 14, W - 14); ty = Math.max(8, hy - REACH);
              fx = tx; fy = ty;
            };
            const hold = e => { [hx, hy] = xy(e); hy = Math.max(REACH, hy); aim(); };
            const paint = () => {
              const swing = Math.sin(performance.now() / 90) * 12 + (fx - cat.x) / 8;
              move(f, fx, fy, swing); move(hand, hx, hy);
              const gx = hx + (tx - hx) * .24, gy = hy + (ty - hy) * .24;
              sv.querySelector('.stick').setAttribute('d', `M${hx} ${hy} L${tx} ${ty}`);
              sv.querySelector('.grip').setAttribute('d', `M${hx} ${hy} L${gx} ${gy}`);
            };
            aim(); let lx = fx, ly = fy; paint();
            hello('Wave the feather. Slow down near them.');
            P.onpointerdown = e => { down = true; hold(e); lx = fx; ly = fy; drag(e, hold, () => { down = false; }); };
            G.tick = dt => {
              const v = Math.hypot(fx - lx, fy - ly) / dt; speed = speed * .8 + v * .2; lx = fx; ly = fy;
              paint();
              if (tired()) return;
              const dist = Math.hypot(fx - cat.x, fy - cat.y);
              if (scared > 0) { scared -= dt; if (scared <= 0) cls(); return; }
              if (has('Shy') && down && speed > 900 && dist < size) { scared = 1.6; cls('air'); cat.x = clamp(cat.x + (cat.x < fx ? -120 : 120), size / 2, W - size / 2); put(); playSfx('meow'); c.seen.peeve = true; remember('scare', 'The big swoosh', `The feather came too fast. ${name} left, with dignity, at top speed.`); say('Too fast! Go gently with this one.'); mode = 'watch'; return; }
              if (mode === 'watch') { cls(down ? 'run' : ''); if (down) { const left = toward(fx, fy, 150, dt); if (left < size * .55 && speed < 260) { mode = 'crouch'; t = has('Hunter') ? .3 : .65; cls('crouch'); say('Wiggle wiggle...'); } } }
              else if (mode === 'crouch') { t -= dt; face(fx - cat.x); if (dist > size * 1.3) { mode = 'watch'; say('Lost interest. Keep it closer.'); } else if (t <= 0) { mode = 'air'; t = .22; cls('air'); playSfx('flip'); pose('zoom'); cat.tx = fx; cat.ty = fy; } }
              else if (mode === 'air') {
                t -= dt; toward(cat.tx, cat.ty, 900, dt);
                if (t <= 0) { mode = 'rest'; t = 1; cls();
                  if (Math.hypot(fx - cat.x, fy - cat.y) < size * .5) { playSfx('ding'); buzz(30); say('Got it! 🐾'); spark(P, fx, fy - 20, '💥'); count('catches'); first('First catch', `${name} caught the feather and looked very surprised about it.`, 'zoom'); gain(has('Proud') ? 9 : 6, 'wand'); spend(); }
                  else { say('Almost! Slow the feather down near them for a pounce.'); gain(1, 'wand'); } }
              } else { t -= dt; if (t <= 0) { mode = 'watch'; pose(); } }
              put();
            };
          } else if (toy === 'yarn') {
            const y = toyEl(toyArt('mini_yarn', YARN_SVG, 42), 42); let bx = W * .2, by = H * .7, vx = 0, vy = 0, held = false, rally = 0, batsInRally = 0, waiting = false, idle = 0, cool = 0, nod = 0;
            move(y, bx, by); hello('Flick the yarn. Grab it again after they bat it back.');
            G.gauge = () => `<div>Rally ${rally}<br>Best ${c.rally}</div>`;
            P.onpointerdown = e => {
              const [px, py] = xy(e); if (Math.hypot(px - bx, py - by) > 60 || tired()) return; held = true; vx = vy = 0; const hist = [[px, py, e.timeStamp]];
              drag(e, ev => { const [x2, y2] = xy(ev); bx = x2; by = y2; hist.push([x2, y2, ev.timeStamp]); if (hist.length > 5) hist.shift(); }, ev => {
                held = false;
                if (ev && Number.isFinite(ev.clientX)) { const [xr, yr] = xy(ev); hist.push([xr, yr, ev.timeStamp]); if (hist.length > 5) hist.shift(); }
                const a = hist[0], b = hist[hist.length - 1], dt = Math.max(16, b[2] - a[2]) / 1000;
                vx = clamp((b[0] - a[0]) / dt, -1100, 1100); vy = clamp((b[1] - a[1]) / dt, -1100, 1100);
                if (Math.hypot(vx, vy) > 120) { waiting = true; idle = 0; playSfx('flip'); if (has('Sleepy') && Math.random() < .2) { nod = 2.5; say(`${name} watched it go and closed their eyes.`); remember('nod', 'Slept through it', 'You threw the yarn beautifully. Nobody saw.'); } }
              });
            };
            G.tick = dt => {
              if (!held) { bx += vx * dt; by += vy * dt; vx *= Math.pow(.25, dt); vy *= Math.pow(.25, dt);
                if (bx < 22) { bx = 22; vx = Math.abs(vx) * .8; } if (bx > W - 22) { bx = W - 22; vx = -Math.abs(vx) * .8; } if (by < H * .34) { by = H * .34; vy = Math.abs(vy) * .8; } if (by > H - 72) { by = H - 72; vy = -Math.abs(vy) * .8; } }
              move(y, bx, by, (bx + by) * 2);
              if (tired()) return;
              cool -= dt; if (nod > 0) { nod -= dt; put(); return; }
              if (waiting && !held) {
                cls('run'); toward(bx, by, has('Chaotic') ? 330 : 230, dt);
                if (Math.hypot(bx - cat.x, by - cat.y) < size * .42 && cool <= 0) {
                  waiting = false; cool = .6; rally++; batsInRally++; idle = 0; cls('air');
                  const p = has('Chaotic') ? rnd(520, 900) : rnd(260, 430), cx = W / 2, cy = (H * .34 + H - 72) / 2, a = Math.atan2(cy - by, cx - bx) + rnd(-1.1, 1.1); vx = Math.cos(a) * p; vy = Math.sin(a) * p; playSfx('squish'); buzz(15); spark(P, bx, by - 20, '💥'); say(rally > 1 ? `Rally ${rally}!` : 'Batted back! Grab it and flick again.');
                  if (rally > c.rally) { c.rally = rally; if (rally >= 3) first('First rally', `You and ${name} kept it going ${rally} times.`); }
                  if (rally >= 6) { earn('Rallyer'); remember('rally6', 'The long rally', 'Six in a row. The whole office stopped to watch.'); }
                  gain(2, 'yarn');
                  if (batsInRally >= 4) { batsInRally = 0; if (!spend()) rally = 0; }
                  drawGauge();
                }
              } else { cls(); if (rally > 0 && !held) { idle += dt; if (idle > 3.5) { rally = 0; batsInRally = 0; idle = 0; if (spend()) say('Rally over. Flick to start another.'); drawGauge(); } } }
              put();
            };
          } else if (toy === 'brush') {
            const b = toyEl(toyArt('mini_brush', BRUSH_SVG, 46), 46); b.style.display = 'none'; let happy = 0, cross = 0, down = false, lx = 0, ly = 0, lt = 0, vSmooth = 0, done = false, off = 0;
            const big = size * 1.4, mx = W / 2, my = H * .56;
            cat.el.style.width = cat.el.style.height = big + 'px'; cat.el.innerHTML = catPic(cat0, null, big); cat.el.style.transform = `translate(${mx - big / 2}px,${my - big / 2}px)`;
            hello('Stroke them slowly. Scrubbing fast annoys them.');
            G.gauge = () => `<div>Purr<div class="ch-meter"><i style="width:${happy}%"></i></div></div><div>Grumpy<div class="ch-meter"><i style="width:${cross}%;background:#E07A5F"></i></div></div>`;
            const look = n => { cat.el.innerHTML = catPic(cat0, n, big); };
            P.onpointerdown = e => {
              if (tired()) return; down = true; [lx, ly] = xy(e); lt = e.timeStamp; vSmooth = 0; b.style.display = 'flex'; move(b, lx, ly - 26, -18);
              drag(e, ev => {
                const [x, y] = xy(ev), dt = Math.max(8, ev.timeStamp - lt) / 1000, dist = Math.hypot(x - lx, y - ly), v = dist / dt; vSmooth = vSmooth * 0.72 + v * 0.28; lx = x; ly = y; lt = ev.timeStamp; move(b, x, y - 26, -18);
                if (Math.hypot(x - mx, y - my) > big * .55 || off > 0 || energy(id) < 1) return;
                if (vSmooth > 750) { cross = Math.min(100, cross + dist * .22); if (has('Sleepy')) c.seen.peeve = true; say('Easy! That is not a scrubbing brush.'); }
                else {
                  happy = Math.min(100, happy + dist * (has('Cuddly') || has('Diva') ? .11 : .075));
                  if (Math.random() < .12) { spark(P, x, y - 20, pick(['♥', '·', '˖'])); playSfx('purr'); }
                  if (done && has('Proud')) { cross = Math.min(100, cross + dist * .16); c.seen.peeve = true; }
                  else if (done) say('Purrfect! Lift finger to let them glow.');
                  else say('Purrrr...');
                }
                if (happy >= 100 && !done) { done = true; playSfx('fanfare'); buzz([40, 30, 40]); count('groomed'); look('love'); first('First brushing', `${name} pretended to hate it, then rolled over for the other side.`, 'love'); gain(has('Cuddly') ? 16 : has('Diva') ? 11 : 8, 'brush'); if (spend()) say(has('Proud') ? 'Perfect. Stop now, before they change their mind.' : 'Purrfect! Lift finger to let them glow.'); }
                if (cross >= 100) { off = 2.5; cross = 40; happy = 0; done = false; cat.el.classList.add('air'); playSfx('meow'); look('angry'); remember('huff', 'The huff', `${name} filed a formal complaint about your technique.`, 'angry'); say('Swat! Give them a moment.'); }
                drawGauge();
              }, () => { down = false; b.style.display = 'none'; });
            };
            G.tick = dt => {
              if (off > 0) { off -= dt; if (off <= 0) { cat.el.classList.remove('air'); look(); } }
              if (!down && cross > 0) { cross = Math.max(0, cross - 18 * dt); drawGauge(); }
              if (!down && done && off <= 0) { happy = Math.max(0, happy - 25 * dt); if (happy === 0) { done = false; look(); } drawGauge(); }
            };
          } else if (toy === 'treats') {
            const home = [W * .5, H - 70], t = toyEl(toyArt('dish_' + cat0.fav, toyArt('dish_salmon', '🍣', 38), 38), 38);
            const ring = el('<div class="ch-drop-ring" style="position:absolute;left:0;top:0;width:36px;height:36px;border:2px dashed rgba(74,55,40,0.45);border-radius:50%;background:rgba(250,243,230,0.22);pointer-events:none;z-index:3;display:none"></div>');
            P.appendChild(ring);
            const catchR = st.n === 'Elder' ? size * .54 : size * .45;
            let tx = home[0], ty = home[1], fly = null, held = false, eaten = 0, busyT = 0, ground = false;
            cat.y = H * .5; put(); move(t, tx, ty); hello('Flick the sushi toward them. Catch it in the air for style.');
            G.gauge = () => `<div>Snacks ${eaten}<br>${eaten >= 4 ? 'Getting full' : 'Still hungry'}</div>`;
            P.onpointerdown = e => {
              const [px, py] = xy(e); if (fly || ground || busyT > 0 || Math.hypot(px - tx, py - ty) > 70 || tired()) return; held = true; const hist = [[px, py, e.timeStamp]];
              drag(e, ev => { [tx, ty] = xy(ev); move(t, tx, ty); hist.push([tx, ty, ev.timeStamp]); if (hist.length > 5) hist.shift(); }, ev => {
                held = false;
                if (ev && Number.isFinite(ev.clientX)) { const [xr, yr] = xy(ev); hist.push([xr, yr, ev.timeStamp]); if (hist.length > 5) hist.shift(); }
                const a = hist[0], b = hist[hist.length - 1], dt = Math.max(16, b[2] - a[2]) / 1000, vx = (b[0] - a[0]) / dt, vy = (b[1] - a[1]) / dt;
                if (Math.hypot(vx, vy) < 150) { tx = home[0]; ty = home[1]; move(t, tx, ty); return say('Give it a proper flick.'); }
                fly = { x0: tx, y0: ty, x1: clamp(tx + vx * .28, 30, W - 30), y1: clamp(ty + vy * .28, H * .36, H - 80), p: 0 };
                ring.style.transform = `translate(${fly.x1 - 18}px,${fly.y1 - 18}px) scale(1.15)`; ring.style.display = 'block';
                playSfx('flip');
              });
            };
            const eat = air => {
              ring.style.display = 'none';
              eaten++; busyT = 1.1; playSfx('flip'); buzz(20); cls(); pose('eat'); spark(P, cat.x, cat.y - 30, air ? '⭐' : '♥');
              if (air) { count('air'); say('Mid-air catch!'); first('Mid-air snack', `${name} left the ground for a fish. Witnesses confirm it.`, 'eat'); } else say('Nom.');
              gain((air ? 6 : 3) * (has('Glutton') ? 2 : 1), 'treats'); if (eaten % 2 === 0) spend(); drawGauge();
              if (eaten === 5 && energy(id) >= 1) say('Last bite before food coma! (5/6)');
              if (eaten >= 6) { c.energy = 0; c.et = Date.now(); saveState(); remember('coma', 'Food coma', `Six fish. ${name} has become perfectly round and cannot be reached.`, 'eat'); say('Food coma. No further questions.'); drawGauge(); }
              tx = home[0]; ty = home[1]; move(t, tx, ty);
            };
            G.tick = dt => {
              if (busyT > 0) { busyT -= dt; if (busyT <= 0) pose(); put(); return; }
              if (tired()) { ring.style.display = 'none'; if (!held) move(t, home[0], home[1]); return; }
              if (fly) {
                fly.p = Math.min(1, fly.p + dt / .7); const p = fly.p, x = fly.x0 + (fly.x1 - fly.x0) * p, y = fly.y0 + (fly.y1 - fly.y0) * p - Math.sin(Math.PI * p) * H * .22; move(t, x, y, p * 540);
                ring.style.transform = `translate(${fly.x1 - 18}px,${fly.y1 - 18}px) scale(${(1.15 - p * 0.35).toFixed(2)})`;
                cls('run'); toward(fly.x1, fly.y1, has('Glutton') ? 330 : 210, dt);
                if (p > .55 && Math.hypot(x - cat.x, y - cat.y) < catchR) { fly = null; ring.style.display = 'none'; eat(true); }
                else if (p >= 1) { tx = fly.x1; ty = fly.y1; fly = null; ring.style.display = 'none'; ground = true; }
              } else if (ground) {
                if (has('Diva')) { ground = false; cls(); c.seen.peeve = true; pose('angry'); busyT = 1.3; say('Floor food? How dare you.'); remember('floor', 'Floor food', `You offered a fish that had touched the floor. ${name} has not forgotten.`, 'angry'); tx = home[0]; ty = home[1]; move(t, tx, ty); }
                else { cls('run'); if (toward(tx, ty, 180, dt) < 40) { ground = false; eat(false); } }
              } else cls();
              put();
            };
          } else {
            cat.el.style.display = 'none'; const boxes = [], slots = [3, 35, 67]; let where = 0, phase = 'idle', lastPair = ''; const timers = [];
            for (let i = 0; i < 3; i++) { const bx = el(`<div class="ch-cbox" role="button" aria-label="Box ${i + 1}" style="left:${slots[i]}%;transition:left .42s ease-in-out,transform .28s ease-out">${BOX}</div>`); P.appendChild(bx); boxes.push({ el: bx, slot: i }); }
            const later = (ms, fn) => timers.push(setTimeout(() => { if (game === G) fn(); }, ms));
            const peek = (box, show) => { let p = box.el.querySelector(':scope>img,:scope>svg.rg'); if (show && !p) box.el.appendChild(el(catPic(cat0, null, 70))); else if (!show && p) p.remove(); };
            const round = () => {
              if (tired()) return; boxes.forEach(b => peek(b, false)); phase = 'show'; where = Math.floor(Math.random() * 3); peek(boxes[where], true); playSfx('meow'); say(`Watch where ${name} goes...`);
              const n = st.n === 'Kitten' ? 8 : st.n === 'Elder' ? 4 : 6, gap = st.n === 'Elder' ? 620 : 470;
              later(1100, () => {
                peek(boxes[where], false); say('Shuffling...');
                for (let k = 0; k < n; k++) later(k * gap, () => {
                  let a, b, pk;
                  do { a = Math.floor(Math.random() * 3); b = (a + 1 + Math.floor(Math.random() * 2)) % 3; pk = a < b ? `${a}-${b}` : `${b}-${a}`; } while (pk === lastPair);
                  lastPair = pk;
                  const A = boxes[a], B = boxes[b]; [A.slot, B.slot] = [B.slot, A.slot];
                  A.el.style.zIndex = '12'; B.el.style.zIndex = '6';
                  A.el.style.transform = 'translateY(-14px)'; B.el.style.transform = 'translateY(8px)';
                  A.el.style.left = slots[A.slot] + '%'; B.el.style.left = slots[B.slot] + '%';
                  later(300, () => { A.el.style.transform = 'translateY(0px)'; B.el.style.transform = 'translateY(0px)'; A.el.style.zIndex = '8'; B.el.style.zIndex = '8'; });
                  playSfx('crate');
                });
                later(n * gap + 250, () => { phase = 'guess'; say(`Which box is ${name} in? Tap it.`); });
              });
            };
            boxes.forEach((b, i) => b.el.onclick = () => {
              if (phase !== 'guess') return; phase = 'done'; peek(boxes[where], true);
              if (i === where) { playSfx('ding'); buzz(30); say('Found them!'); count('found'); first('First find', `${name} was in a box, and is shocked you thought to look there.`); gain(has('Curious') ? 10 : 7, 'hide'); }
              else { playSfx('bonk'); say('Empty box. A smug meow comes from next door.'); gain(1, 'hide'); }
              if (spend()) later(1800, round);
            });
            hello('Keep your eyes on the right box.'); later(1100, round); G.end = () => timers.forEach(clearTimeout); G.tick = () => {};
          }
          if (toy !== 'hide' && toy !== 'brush') put();
          if (energy(id) < 1) say(asleep());
          drawGauge();
          let last = performance.now();
          const loop = now => { if (game !== G || !P.isConnected) return; const dt = Math.min(.05, (now - last) / 1000) || .016; last = now; G.tick(dt); raf = requestAnimationFrame(loop); };
          raf = requestAnimationFrame(loop);
        }

        // ---------- Hooks used by the rest of the game ----------
        function rosterLine(id) {
          const c = life(id), d = data();
          return `<div class="ch-row" style="margin-top:5px"><div class="ch-grow" style="font-size:12.5px;font-weight:700">${stageOf(ageOf(id)).n} · ${ageOf(id)}d · <span style="color:#D9534F">${hearts(level(c))}</span>${d.stars[id] > 1 ? ` · <span style="color:#D49A2A">${d.stars[id]}★</span>` : ''}<br>${traits(id).join(', ')}</div><button type="button" style="min-height:36px;padding:4px 9px;font-size:13px;background:var(--mustard)" onclick="CH.openDiary('${id}'${unread(id) ? `,'mem'` : ''})">📔 Diary${unread(id) ? ' 🔴' : ''}</button></div>`;
        }
        // Personality nudges how a cat reacts to a tap in the house.
        function tapRoll(id) {
          const t = traits(id), r = Math.random();
          if (t.includes('Cuddly') && r < .5) return .1;
          if (t.includes('Shy') && r < .4) return .5;
          if (t.includes('Proud') && r < .3) return .7;
          if (t.includes('Chaotic') && r < .25) return .9;
          return Math.random();
        }
        function served(id, quality) {
          const xp = quality === 'Perfect' ? 3 : quality === 'Good' ? 2 : quality === 'Fair' ? 1 : 1;
          addBondXp(id, xp);
          note(id, 'sushi', 'First sushi', `${nameOf(id)} took a plate off your belt and nodded, once.`, 'eat');
        }
        const lastPetXpAt = {};
        function onStagePet(id) {
          if (!id || !state.unlocked.includes(id)) return false;
          const now = Date.now();
          if (now - (lastPetXpAt[id] || 0) < 20000) return false;
          lastPetXpAt[id] = now;
          shiftAxes(id, { aa: 1 });
          addBondXp(id, 1);
          refreshBondBar();
          return true;
        }
        function onMinigameReward(source, res) {
          const d = data(), here = getHouseCats();
          const id = (d.cur && state.unlocked.includes(d.cur)) ? d.cur : (here[0] || state.unlocked[0]);
          if (!id) return false;
          const xp = res && typeof res.xp === 'number' ? res.xp : 3;
          if (source === 'desk') {
            if (res && res.mercy > 0) shiftAxes(id, { or: 1 });
            else if (res && Array.isArray(res.wrong) && res.wrong.length === 0) shiftAxes(id, { or: -1 });
          } else if (source === 'eye' && res && res.fed > 0) {
            shiftAxes(id, { or: 1, aa: 1 });
          }
          addBondXp(id, xp);
          refreshBondBar();
          return true;
        }
        function yeeted(id, dist, kaboom, record) {
          if (record) note(id, 'yeet', 'Frequent flyer', `${nameOf(id)} set a yeet record of ${dist}m and pretends it was on purpose.`, 'zoom', true);
          if (kaboom) note(id, 'kaboom', 'KABOOM', `${nameOf(id)} went supersonic. The paperwork is enormous.`, 'zoom');
        }
        return { goToToy, unread, bondHearts: id => hearts(level(life(id))), starterRoll, extraDecor, data, renderHouse, roam, needsBonus, renderCapsule, openDiary, closeDiary, rosterLine, tapRoll, served, yeeted, shinyFilter, note, noteDuo, triggerDuo, PAIRS, energy, drainEnergy, bondLevel, bondBuffMult, personalityOf, adoptionPermit, focusCat, openChat, giveSnack, onStagePet, onMinigameReward, leaveHouse: () => { arranging = false; sel = null; } };
      })();
