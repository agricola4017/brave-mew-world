      // === THE FACTORY FLOOR ===
      // Belt ingredients into Sushi Makers, send finished sushi to OUT, and choose how hard each
      // Maker runs. Whatever reaches OUT rides the Factory Belt on the Sushi Shift.
      window.FAC = (() => {
        const COLS = 6, ROWS = 7, HATCH = ROWS - 1;
        const DOCKS = ['rice', 'salmon', 'tuna', 'egg', 'nori'];
        const DOUBLE_OK = new Set(['salmon', 'tuna', 'egg']);
        const COLOR = {
          rice: '#C9B48F', salmon: '#F58A5B', tuna: '#C2283F', egg: '#F2C94C', nori: '#4E8B57', tamago: '#D9A520',
          salmon_double: '#E76F51', tamago_double: '#E9B42C', tuna_double: '#A4162A', politburo_deluxe: '#D4A017',
        };
        const DIDS = ['salmon', 'tamago', 'tuna'];
        const SHORT = { salmon: 'Salmon', tamago: 'Tamago', tuna: 'Tuna' };
        // All 7 recipes: 3 Starters + 4 Luxury (Double-Belt & Politburo Deluxe).
        const FAC_RECIPES = [
          { key: 'salmon',           combo: ['rice', 'salmon'],           dishId: 'salmon', artKey: null,               label: 'Salmon',    quality: 'Fair', payMult: 1.0,  wildcard: false },
          { key: 'tamago',           combo: ['rice', 'egg', 'nori'],      dishId: 'tamago', artKey: null,               label: 'Tamago',    quality: 'Fair', payMult: 1.0,  wildcard: false },
          { key: 'tuna',             combo: ['rice', 'tuna', 'nori'],     dishId: 'tuna',   artKey: null,               label: 'Tuna',      quality: 'Fair', payMult: 1.0,  wildcard: false },
          { key: 'salmon_double',    combo: ['rice', 'salmon', 'salmon'], dishId: 'salmon', artKey: 'salmon_double',    label: '2× Salmon', quality: 'Good', payMult: 1.45, wildcard: false },
          { key: 'tamago_double',    combo: ['rice', 'egg', 'egg'],       dishId: 'tamago', artKey: 'tamago_double',    label: '2× Tamago', quality: 'Good', payMult: 1.45, wildcard: false },
          { key: 'tuna_double',      combo: ['rice', 'tuna', 'tuna'],     dishId: 'tuna',   artKey: 'tuna_double',      label: '2× Tuna',   quality: 'Good', payMult: 1.5,  wildcard: false },
          { key: 'politburo_deluxe', combo: ['rice', 'salmon', 'tuna'],   dishId: 'tuna',   artKey: 'politburo_deluxe', label: 'Deluxe',    quality: 'Good', payMult: 1.8,  wildcard: true  },
        ];
        const STAFF_ROLES = {
          speed: { key: 'speed', icon: '⚡', label: 'Speed', desc: '+25% Maker cap', bg: '#FCE39D', cats: ['soot', 'matcha', 'nori'] },
          eco:   { key: 'eco',   icon: '🔋', label: 'Eco',   desc: '-2⚡ power (min 1)', bg: '#C8E6D5', cats: ['albus', 'biscuit', 'mochi9'] },
          chef:  { key: 'chef',  icon: '👨‍🍳', label: 'Chef',  desc: '+1 quality tier', bg: '#F6A896', cats: ['ramsay', 'overlord', 'empress'] },
          guard: { key: 'guard', icon: '🛡️', label: 'Guard', desc: '0% nap chance', bg: '#DCEBF7', cats: ['yuzu', 'pip', 'ghost'] },
          charm: { key: 'charm', icon: '✨', label: 'Charm', desc: '+20% chip payMult', bg: '#F3DFC1', cats: [] },
        };
        function staffRole(cid) {
          if (STAFF_ROLES.speed.cats.includes(cid)) return STAFF_ROLES.speed;
          if (STAFF_ROLES.eco.cats.includes(cid)) return STAFF_ROLES.eco;
          if (STAFF_ROLES.chef.cats.includes(cid)) return STAFF_ROLES.chef;
          if (STAFF_ROLES.guard.cats.includes(cid)) return STAFF_ROLES.guard;
          return STAFF_ROLES.charm;
        }
        const MAKER = { cap: 4, cost: 60 };             // dishes a minute at normal speed
        const GADGETS = { petter: { cost: 70, e: '🦾', name: 'Pet arm', does: 'Keeps your house cats cozy and fed.', tag: '+Cozy' },
                          laser:  { cost: 75, e: '🔴', name: 'Laser',   does: 'Keeps your house cats playing.',      tag: '+Play' } };
        // Running a Maker twice as fast costs much more than twice the power.
        const SPEEDS = [{ label: 'Off', x: 0, pow: 0 }, { label: '0.5×', x: .5, pow: 1 }, { label: '1×', x: 1, pow: 3 }, { label: '2×', x: 2, pow: 8 }];
        const MODS = { prod: ['🌀', 'Yield: 30% more out, +2 power'], eco: ['🔋', 'Eco: half power'] };
        const CARDS = {
          prod:  ['🌀', 'Yield module', 'A Maker makes 30% more from the same food.', F => F.mods.prod++],
          eco:   ['🔋', 'Eco module', 'A Maker uses half the power.', F => F.mods.eco++],
          power: ['🔌', 'Bigger power ration', '+5 power.', F => F.power += 5],
          belt:  ['➿', 'Fast belts', 'Every belt carries 4 more a minute.', F => F.belt += 4],
          fish:  ['🐟', 'Fish quota', 'Salmon and tuna docks +4 a minute.', F => { F.supply.salmon += 4; F.supply.tuna += 4; }],
          farm:  ['🌾', 'Farm quota', 'Rice +6, egg and nori +4 a minute.', F => { F.supply.rice += 6; F.supply.egg += 4; F.supply.nori += 4; }],
          grant: ['💰', 'Ministry grant', '120 chips to build with.', () => { state.chips += 120; }],
        };
        // What the old grid factory's parts cost, used once to pay them back.
        const OLD_COST = { belt: 10, dispenser_rice: 25, dispenser_salmon: 40, dispenser_egg: 35, dispenser_tuna: 50, dispenser_nori: 25, assembler: 60, chute: 45 };
        const OLD_STARTER = 220, OLD_ROWS = { 5: 120, 6: 200, 7: 300, 8: 450 };
        const MEMO_SUB = 'Belt ingredients into a Maker, then to OUT (or wake a napping cat).';

        const same = (a, b) => a[0] === b[0] && a[1] === b[1];
        const adj = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) === 1;
        const countMap = arr => { const m = {}; for (const x of arr) m[x] = (m[x] || 0) + 1; return m; };
        const sameBag = (a, b) => a.length === b.length && [...a].sort().join() === [...b].sort().join();
        const isSubBag = (sub, sup) => {
          const sm = countMap(sub), pm = countMap(sup);
          return Object.keys(sm).every(k => (pm[k] || 0) >= sm[k]);
        };
        const nameOf = i => ING_NAMES[i].toLowerCase();
        const icon = k => `<span class="ing">${ING_ICONS[k]}</span>`;
        const sfx = k => playSfx({ pop: 'flip', ding: 'ding', bonk: 'bonk' }[k] || k);
        const unlockedList = () => (typeof state !== 'undefined' && Array.isArray(state.unlocked)) ? state.unlocked : [];
        const catObj = cid => (typeof CATS !== 'undefined' && CATS.find(x => x.id === cid)) || null;
        const catLabel = cid => { const c = catObj(cid); return c ? (typeof getCatName === 'function' ? getCatName(c) : c.name) : 'Cat'; };
        const catAvatar = (cid, sz = 16, cls = 'staff-badge') => {
          const src = window.BMW_ASSETS && BMW_ASSETS['cat_' + cid];
          if (src) return `<img class="${cls}" src="${src}" alt="" style="width:${sz}px;height:${sz}px" />`;
          const c = catObj(cid);
          if (typeof catSVG === 'function' && c) return `<span class="${cls}" style="width:${sz}px;height:${sz}px">${catSVG(c, 'happy', Math.max(12, sz - 2))}</span>`;
          return `<span class="${cls}" style="width:${sz}px;height:${sz}px">🐾</span>`;
        };
        const dishSvgSafe = (dishId, sz, artKey) => {
          if (typeof pixelDishSVG === 'function') return pixelDishSVG(dishId, sz, artKey || undefined);
          return (typeof DISHES !== 'undefined' && DISHES[dishId]?.emoji) || '🍣';
        };
        const fmtDur = sec => {
          const s = Math.max(0, Math.round(sec));
          const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60);
          return h > 0 ? `${h}h ${m}m` : `${Math.max(1, m)}m`;
        };
        const econModifier = () => (window.ECON && typeof ECON.modifier === 'function') ? (ECON.modifier() || {}) : {};
        const econBonuses = () => (window.ECON && typeof ECON.bonuses === 'function') ? (ECON.bonuses() || {}) : {};

        // ---------- the saved factory ----------
        function starter() {
          const F = { v: 1, nodes: DOCKS.map((item, c) => ({ id: 'd_' + item, type: 'dock', item, c, r: 0 })), edges: [], uid: 10,
            power: 12, belt: 8, supply: { rice: 12, salmon: 6, tuna: 6, egg: 6, nori: 6 }, mods: { prod: 0, eco: 0 },
            paused: false, sent: 0, picks: 0, offer: null, seenIntro: false, refund: 0, lastActiveAt: Date.now() };
          F.nodes.push({ id: 'm1', type: 'maker', c: 1, r: 3, speed: 2, prog: .6 });
          const e = (from, to, item, cells, end) => F.edges.push({ id: 'e' + F.uid++, from, to, item, cells, end });
          e('d_rice', 'm1', 'rice', [[0, 1], [0, 2], [0, 3]], [1, 3]);
          e('d_salmon', 'm1', 'salmon', [[1, 1], [1, 2]], [1, 3]);
          e('m1', 'hatch', 'salmon', [[1, 4], [1, 5]], [1, HATCH]);
          return F;
        }
        const valid = F => F && F.v === 1 && Array.isArray(F.nodes) && Array.isArray(F.edges) && F.supply && F.mods
          && F.nodes.every(n => n && n.c >= 0 && n.c < COLS && n.r >= 0 && n.r < HATCH)
          && F.edges.every(e => e && Array.isArray(e.cells) && F.nodes.some(n => n.id === e.from) && (e.to === 'hatch' || F.nodes.some(n => n.id === e.to)));
        // A save from the old grid factory: pay back what was bought and keep the pet arms and lasers.
        function migrate(F, grid) {
          let value = 0; const gadgets = [];
          grid.forEach(t => {
            if (!t || !t.machine) return;
            if (t.machine === 'sanctuary_petter') gadgets.push('petter');
            else if (t.machine === 'sanctuary_laser') gadgets.push('laser');
            else value += OLD_COST[t.machine] || 0;
          });
          for (let r = 5; r <= Math.min(8, Math.round(grid.length / 7)); r++) value += OLD_ROWS[r];
          let refund = Math.max(0, value - OLD_STARTER);
          const spots = [];
          [5, 4, 3, 2, 1].forEach(r => [5, 0, 4, 3, 2].forEach(c => spots.push([c, r])));   // corners first
          const busy = (c, r) => F.nodes.some(n => n.c === c && n.r === r) || F.edges.some(e => e.cells.some(p => same(p, [c, r])));
          gadgets.forEach(type => {
            const s = spots.find(p => !busy(p[0], p[1]));
            if (s) F.nodes.push({ id: type + F.uid++, type, c: s[0], r: s[1] });
            else refund += GADGETS[type].cost;
          });
          F.refund = refund;
          state.chips += refund;
        }
        function get() {
          if (valid(state.fac)) {
            if (!state.fac.lastActiveAt) state.fac.lastActiveAt = Date.now();
            return state.fac;
          }
          const F = starter();
          if (Array.isArray(state.factory) && state.factory.length) migrate(F, state.factory);
          (state.memos || []).forEach(m => { if (m.id === 'memo_factory') m.sub = MEMO_SUB; });
          state.fac = F;
          queue.length = 0;
          return F;
        }

        // ---------- staff helpers ----------
        function workingCats() {
          const F = get(), own = unlockedList(), seen = new Set();
          F.nodes.forEach(n => {
            if (n.type === 'maker' && n.staffCat && own.includes(n.staffCat)) seen.add(n.staffCat);
          });
          return [...seen];
        }
        const staffCount = () => workingCats().length;

        // ---------- throughput ----------
        const F_ = () => get();
        const node = id => F_().nodes.find(n => n.id === id);
        const nodeAt = (c, r) => F_().nodes.find(n => n.c === c && n.r === r);
        // Preserve duplicate input belts so double-belt luxury recipes match accurately.
        const inputs = n => F_().edges.filter(e => e.to === n.id).map(e => e.item);
        const recipeOf = n => (n && n.type === 'maker') ? (FAC_RECIPES.find(r => sameBag(inputs(n), r.combo)) || null) : null;
        const dishOf = n => { const r = recipeOf(n); return r ? r.dishId : null; };
        const outItem = n => n.type === 'dock' ? n.item : dishOf(n);
        const through = (c, r) => F_().edges.filter(e => e.cells.some(p => same(p, [c, r])));
        const speedOf = n => F_().paused || n.napCat ? SPEEDS[0] : SPEEDS[n.speed];
        const powerOf = n => {
          const s = speedOf(n);
          if (!s.x) return 0;
          let p = (s.pow + (n.mod === 'prod' ? 2 : 0)) * (n.mod === 'eco' ? .5 : 1);
          if (n.staffCat && unlockedList().includes(n.staffCat) && staffRole(n.staffCat).key === 'eco') {
            p = Math.max(1, p - 2);
          }
          return p;
        };
        function share(total, wants) { // fair split, leftovers go to whoever still wants more
          const got = wants.map(() => 0); let left = total, open = wants.map((w, i) => w > 0 ? i : -1).filter(i => i >= 0);
          while (open.length && left > 1e-6) {
            const each = left / open.length, next = [];
            for (const i of open) { const take = Math.min(each, wants[i] - got[i]); got[i] += take; left -= take; if (wants[i] - got[i] > 1e-6) next.push(i); }
            if (next.length === open.length) break;
            open = next;
          }
          return got;
        }
        function compute() {
          const F = get(), own = unlockedList(), makers = F.nodes.filter(n => n.type === 'maker');
          const mod = econModifier(), bon = econBonuses();
          const totalPower = Math.max(1, F.power + (mod.powerDelta || 0) + (bon.powerBonus || 0));
          const modSpeed = typeof mod.speedMult === 'number' ? mod.speedMult : 1;
          const used = makers.reduce((a, n) => a + powerOf(n), 0);
          const brown = used > totalPower ? totalPower / used : 1;
          const staffSpeedMult = n => (n.staffCat && own.includes(n.staffCat) && staffRole(n.staffCat).key === 'speed') ? 1.25 : 1;
          const cap = n => MAKER.cap * speedOf(n).x * brown * modSpeed * staffSpeedMult(n);
          const f = { used, totalPower, modSpeed, brown, edge: {}, node: {}, made: { salmon: 0, tamago: 0, tuna: 0 }, madeRecipes: {}, dockUtil: {} };
          const want = e => {
            const t = node(e.to);
            if (!t || !speedOf(t).x) return 0;
            const rec = recipeOf(t);
            if (!rec) return 0;
            const need = countMap(rec.combo)[e.item] || 0;
            if (!need) return 0;
            const belts = F.edges.filter(x => x.to === t.id && x.item === e.item).length;
            return (cap(t) * need) / Math.max(1, belts);
          };
          F.nodes.filter(n => n.type === 'dock').forEach(n => {
            const out = F.edges.filter(e => e.from === n.id), got = share(F.supply[n.item], out.map(e => Math.min(F.belt, want(e))));
            out.forEach((e, i) => f.edge[e.id] = got[i]);
            const sent = got.reduce((a, b) => a + b, 0);
            const util = F.supply[n.item] > 0 ? sent / F.supply[n.item] : 0;
            f.dockUtil[n.id] = util;
            f.node[n.id] = { rate: sent, max: F.supply[n.item], util, why: `${out.length} belt${out.length === 1 ? '' : 's'} out, sending ${+sent.toFixed(1)} of ${F.supply[n.item]} a minute.` };
          });
          makers.forEach(n => {
            const c = cap(n), rec = recipeOf(n), d = rec ? rec.dishId : null;
            const out = F.edges.filter(e => e.from === n.id);
            let r = 0, why, status = 'OFF', starvedIng = null;
            const inflow = i => F.edges.filter(e => e.to === n.id && e.item === i).reduce((a, e) => a + (f.edge[e.id] || 0), 0);
            if (n.napCat) {
              why = 'A cat is asleep on it. Tap the Maker to wake it.';
              status = 'NAP';
            } else if (!speedOf(n).x) {
              why = 'Switched off. Uses no food or power.';
              status = 'OFF';
            } else if (!rec) {
              const ins = inputs(n);
              why = ins.length ? `Has ${ins.map(nameOf).join(' + ')}. Not a recipe yet.` : 'Belt ingredients into it.';
              status = 'OFF';
            } else {
              const needs = countMap(rec.combo);
              const low = Object.keys(needs).map(ing => [ing, inflow(ing) / needs[ing], inflow(ing), needs[ing]]).reduce((a, b) => b[1] < a[1] ? b : a);
              r = out.length ? Math.min(c, low[1]) * (n.mod === 'prod' ? 1.3 : 1) : 0;
              if (!out.length) {
                why = 'No belt to OUT.';
                status = 'NO OUT';
              } else if (brown < 0.999) {
                why = `Low power (${+used.toFixed(1)}/${totalPower}). Running at ${Math.round(brown * 100)}%.`;
                status = 'PWR!';
                if (low[1] < c - .05) starvedIng = low[0];
              } else if (low[1] < c - .05) {
                why = `Short of ${nameOf(low[0])}: ${+low[2].toFixed(1)} of ${+(c * low[3]).toFixed(1)} a minute.`;
                status = `LOW ${low[0].toUpperCase()}`;
                starvedIng = low[0];
              } else {
                why = 'Running well.';
                status = 'OK';
              }
            }
            const sent = share(r, out.map(() => F.belt));
            out.forEach((e, i) => f.edge[e.id] = sent[i]);
            r = Math.min(r, sent.reduce((a, b) => a + b, 0));
            if (rec) {
              f.made[rec.dishId] += r;
              if (!f.madeRecipes[rec.key]) f.madeRecipes[rec.key] = { rec, rate: 0 };
              f.madeRecipes[rec.key].rate += r;
            }
            f.node[n.id] = { rate: r, max: c, why, dish: d, recipe: rec, status, starvedIng };
          });
          return f;
        }

        // ---------- production: finished sushi onto the Factory Belt ----------
        const queue = [];
        const staffTicks = {};
        function tick() {
          if (typeof state === 'undefined' || state.cookingOpen || document.hidden || state.mode !== 'landscape') return;
          const F = get(), own = unlockedList();
          F.lastActiveAt = Date.now();
          let changed = false;
          if (F.seenIntro && !F.nodes.some(n => n.napCat) && own.length && Math.random() < .015) {
            // Guard staff cats give 0% nap chance on their Maker.
            const busy = F.nodes.filter(n => n.type === 'maker' && speedOf(n).x && recipeOf(n) && !(n.staffCat && own.includes(n.staffCat) && staffRole(n.staffCat).key === 'guard'));
            if (busy.length) {
              const n = busy[Math.floor(Math.random() * busy.length)];
              n.napCat = own[Math.floor(Math.random() * own.length)];
              showToast(`😴 ${catLabel(n.napCat)} fell asleep on a warm Sushi Maker!`);
              changed = true;
            }
          }
          const f = compute();
          F.nodes.filter(n => n.type === 'maker').forEach(n => {
            const s = f.node[n.id];
            if (n.staffCat && !own.includes(n.staffCat)) { delete n.staffCat; delete staffTicks[n.id]; changed = true; }
            if (!s.rate) return;
            // Gentle energy drain on actively running staffed Makers.
            if (n.staffCat) {
              staffTicks[n.id] = (staffTicks[n.id] || 0) + 1;
              if (staffTicks[n.id] >= 45) {
                staffTicks[n.id] = 0;
                if (window.CH && typeof CH.drainEnergy === 'function') CH.drainEnergy(n.staffCat, 1);
              }
              if (window.CH && typeof CH.energy === 'function' && CH.energy(n.staffCat) <= 0) {
                const name = catLabel(n.staffCat);
                delete n.staffCat;
                delete staffTicks[n.id];
                showToast(`😴 ${name} finished their shift and went home to nap!`);
                changed = true;
              }
            }
            n.prog = (n.prog || 0) + s.rate / 60;
            if (n.prog >= 1) {
              n.prog -= 1;
              if (queue.length < 3) queue.push({ recipe: s.recipe, staffCat: n.staffCat || null });
            }
          });
          if (queue.length && !(state.plates || []).some(p => p.auto && p.x < 9)) {
            const item = queue.shift();
            const rec = item.recipe || FAC_RECIPES[0];
            const role = item.staffCat ? staffRole(item.staffCat) : null;
            let finalQuality = rec.quality || 'Fair';
            if (role && role.key === 'chef') {
              finalQuality = finalQuality === 'Fair' ? 'Good' : finalQuality === 'Good' ? 'Perfect' : finalQuality;
            }
            const finalPayMult = +((rec.payMult || 1.0) * (role && role.key === 'charm' ? 1.2 : 1.0)).toFixed(2);
            const plate = {
              dishId: rec.dishId,
              ...(rec.artKey ? { artKey: rec.artKey } : {}),
              quality: finalQuality,
              payMult: finalPayMult,
              wildcard: !!rec.wildcard,
              x: 2,
              auto: true,
              lane: 0,
            };
            state.plates.push(plate);
            F.sent++;
            state.factoryProduced = (state.factoryProduced || 0) + 1;
            window._chuteLastDrop = Date.now();
            bumpMemo('memo_factory', 1);
            if (window.ECON && typeof ECON.recordEvent === 'function') ECON.recordEvent('factorySent', 1);
            changed = true;
          }
          if (changed) saveState();
          paint();
        }

        // ---------- away-time fast-forward ----------
        function applyAwayProgress(overrideSecs) {
          const F = get(), own = unlockedList(), now = Date.now();
          const rawElapsed = typeof overrideSecs === 'number'
            ? overrideSecs
            : (now - (F.lastActiveAt || now)) / 1000;
          if (!Number.isFinite(rawElapsed) || rawElapsed < 120) {
            F.lastActiveAt = now;
            return null;
          }
          const elapsedSec = Math.min(7200, Math.max(120, rawElapsed));
          const f = compute();
          let totalRate = 0, weightedValue = 0;
          F.nodes.filter(n => n.type === 'maker').forEach(n => {
            const s = f.node[n.id];
            if (!s || !s.rate || !s.recipe) return;
            const role = n.staffCat && own.includes(n.staffCat) ? staffRole(n.staffCat) : null;
            const basePrice = (typeof DISHES !== 'undefined' && DISHES[s.recipe.dishId]?.price) || 18;
            const tipMult = role && role.key === 'charm' ? 1.2 : role && role.key === 'chef' ? 1.15 : 1.0;
            totalRate += s.rate;
            weightedValue += s.rate * basePrice * (s.recipe.payMult || 1.0) * tipMult;
          });
          const plates = Math.min(60, Math.floor(totalRate * (elapsedSec / 60) * 0.5));
          F.lastActiveAt = now;
          if (plates <= 0 || totalRate <= 0) {
            if (typeof saveState === 'function') saveState();
            return null;
          }
          const avgValue = weightedValue / totalRate;
          const chips = Math.max(1, Math.round(plates * avgValue));
          const quotaGain = Math.min(80, plates * 4);
          state.chips = (state.chips || 0) + chips;
          state.quota = (state.quota || 0) + quotaGain;
          let vouchersGained = 0;
          if (state.quota >= 100) {
            state.quota -= 100;
            state.vouchers = (state.vouchers || 0) + 1;
            vouchersGained = 1;
          }
          state.factoryProduced = (state.factoryProduced || 0) + plates;
          if (typeof saveState === 'function') saveState();
          if (typeof updateHud === 'function') updateHud();
          if (!state.cookingOpen && document.getElementById('modalBg') && document.getElementById('modalContent')) {
            gameModal(`<div class="mama-banner"><strong>⚙️ AWAY REPORT</strong></div>
              <div class="board" style="min-height:0;gap:8px;font-size:13px;font-weight:700;text-align:center">
                <div>Your factory kept humming for <b>${fmtDur(elapsedSec)}</b> (50% offline efficiency).</div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
                  <div style="background:#FFFDF9;border:2px solid var(--ink);border-radius:10px;padding:6px">🍱<br><b>+${plates}</b><br><small>Plates</small></div>
                  <div style="background:#FFFDF9;border:2px solid var(--ink);border-radius:10px;padding:6px">🐟<br><b>+${chips}</b><br><small>Chips</small></div>
                  <div style="background:#FFFDF9;border:2px solid var(--ink);border-radius:10px;padding:6px">📊<br><b>+${quotaGain}%</b><br><small>Quota</small></div>
                </div>
                ${vouchersGained ? `<div style="background:#FCE39D;border:2px solid var(--ink);border-radius:10px;padding:5px">🎟️ Purr Quota filled! +1 capsule pull.</div>` : ''}
              </div>
              <button type="button" style="width:100%;margin-top:10px;background:var(--mint)" onclick="closeCooking()">COLLECT</button>`);
          }
          return { elapsedSec, plates, chips, quotaGain, vouchersGained };
        }

        // ---------- upgrades at each demand change ----------
        const goal = F => 8 + 3 * F.picks;
        function demandShift() {
          const F = get();
          if (F.sent >= goal(F) && !F.offer) {
            F.offer = Object.keys(CARDS).sort(() => Math.random() - .5).slice(0, 3);
            F.picks++;
          }
          F.sent = 0;
          saveState();
        }
        function offerHtml() {
          const F = get();
          if (!F.offer) return '';
          return `<div style="font-size:12px;font-weight:900">🎁 Your factory hit its target. Pick one upgrade:</div>` +
            F.offer.map(k => `<button type="button" style="display:flex;gap:10px;align-items:center;text-align:left;width:100%;background:#FFFDF9;font-size:12px;line-height:1.25" onclick="FAC.pick('${k}')"><span style="font-size:22px">${CARDS[k][0]}</span><span><b>${CARDS[k][1]}</b><br>${CARDS[k][2]}</span></button>`).join('');
        }
        function gameModal(html) {
          state.cookingOpen = true;
          document.getElementById('modalBg').classList.add('open');
          document.getElementById('modalContent').innerHTML = html;
        }
        const showOffer = () => gameModal(`<div class="mama-banner"><strong>FACTORY UPGRADE</strong></div>
          <div class="board" style="min-height:0;gap:6px">${offerHtml()}</div>
          <button type="button" style="width:100%;margin-top:10px" onclick="closeCooking()">LATER</button>`);
        function pick(k) {
          const F = get();
          if (!F.offer || !F.offer.includes(k)) return;
          CARDS[k][3](F);
          F.offer = null;
          sfx('ding');
          saveState(); updateHud(); closeCooking();
          showToast(`${CARDS[k][0]} ${CARDS[k][1]} installed.`);
          paint();
        }

        // ---------- building ----------
        let root = null, view = null, board = null, cell = 40, sel = null, draft = null, tool = 'belt', flowOverlay = false;
        // "salmon" names both the fish and the dish, so what a belt carries depends on where it starts.
        function accepts(to, item, from) {
          const src = node(from);
          if (!src) return 'Invalid belt start.';
          const made = src.type === 'maker';
          if (to === 'hatch') return made ? null : 'OUT only takes finished sushi.';
          if (!to || to.type === 'dock') return 'Docks only send things out.';
          if (to.type !== 'maker') return 'That takes no belts.';
          if (made) return 'A Maker only takes ingredients.';
          const cur = inputs(to);
          if (cur.length >= 3) return 'A Maker takes at most 3 input belts.';
          const sameFrom = F_().edges.filter(e => e.from === from && e.to === to.id).length;
          const maxFrom = DOUBLE_OK.has(item) ? 2 : 1;
          if (sameFrom >= maxFrom) {
            return DOUBLE_OK.has(item) ? `Max 2 ${nameOf(item)} belts per Maker.` : `Only 1 ${nameOf(item)} belt per Maker.`;
          }
          const bag = [...cur, item];
          return FAC_RECIPES.some(r => isSubBag(bag, r.combo)) ? null : `No recipe uses ${bag.map(nameOf).join(' + ')}.`;
        }
        const origin = d => [node(d.from).c, node(d.from).r];
        const tip = d => d.cells.length ? d.cells[d.cells.length - 1] : origin(d);
        // Cheapest way from the end of the belt to a square. It goes around machines and prefers empty squares.
        function route(from, to, taken) {
          const key = p => p[1] * COLS + p[0], best = new Map([[key(from), 0]]), open = [{ p: from, cost: 0, path: [] }];
          while (open.length) {
            open.sort((a, b) => a.cost - b.cost); const cur = open.shift();
            if (same(cur.p, to)) return cur.path;
            for (const [dc, dr] of [[0, 1], [1, 0], [-1, 0], [0, -1]]) {
              const p = [cur.p[0] + dc, cur.p[1] + dr];
              if (p[0] < 0 || p[0] >= COLS || p[1] < 1 || p[1] > HATCH) continue;
              const end = same(p, to);
              if (!end && (p[1] === HATCH || nodeAt(p[0], p[1]) || taken.some(q => same(q, p)))) continue;
              const cost = cur.cost + 1 + through(p[0], p[1]).length * 2;
              if (best.has(key(p)) && best.get(key(p)) <= cost) continue;
              best.set(key(p), cost); open.push({ p, cost, path: [...cur.path, p] });
            }
          }
          return null;
        }
        const targetAt = (c, r) => r === HATCH ? 'hatch' : nodeAt(c, r);
        function drop(e) {
          const F = get(), k = F.edges.indexOf(e); if (k < 0) return;
          const t = node(e.to), beforeRec = t ? recipeOf(t) : null;
          F.edges.splice(k, 1);
          if (t) retype(t, beforeRec ? beforeRec.key : null);
        }
        // Keep OUT belts when upgrading into another valid recipe; clear them only when the Maker has no recipe.
        function retype(n, beforeKey) {
          const nextRec = recipeOf(n);
          const nextKey = nextRec ? nextRec.key : null;
          if (nextKey === beforeKey) return;
          n.prog = 0;
          if (nextRec) {
            get().edges.filter(e => e.from === n.id).forEach(e => { e.item = nextRec.dishId; });
          } else {
            get().edges.filter(e => e.from === n.id).forEach(drop);
          }
        }
        function finish(c, r) {
          const F = get(), d = draft, t = targetAt(c, r), no = accepts(t, d.item, d.from);
          if (no) { showToast(no); return false; }
          if (t === 'hatch' && F.edges.some(e => e.from === d.from && e.to === 'hatch')) { showToast('That belt is already there.'); return false; }
          const beforeRec = t !== 'hatch' ? recipeOf(t) : null;
          F.edges.push({ id: 'e' + F.uid++, from: d.from, to: t === 'hatch' ? 'hatch' : t.id, item: d.item, cells: d.cells, end: [c, r] });
          draft = null; sfx('ding');
          if (t !== 'hatch') {
            sel = t.id;
            retype(t, beforeRec ? beforeRec.key : null);
            const nowRec = recipeOf(t);
            if (nowRec && (!beforeRec || nowRec.key !== beforeRec.key)) {
              const hasOut = F.edges.some(e => e.from === t.id);
              const tail = hasOut ? '' : ' Now belt it to OUT.';
              showToast(nowRec.artKey ? `✨ ${nowRec.label} (${nowRec.payMult}×)!${tail}` : `That is ${DISHES[nowRec.dishId].name}.${tail}`);
            }
          } else sel = d.from;
          saveState();
          return true;
        }
        // Auto-lay the rest of the belt to a machine or OUT.
        function connectTo(c, r) {
          const d = draft, no = accepts(targetAt(c, r), d.item, d.from);
          if (no) { showToast(no); return false; }
          const path = route(tip(d), [c, r], d.cells);
          if (!path) { showToast('No way through. Move a machine.'); return false; }
          path.pop(); d.cells.push(...path);
          return finish(c, r);
        }
        function step(c, r) { // one square of a belt drawn by finger
          const d = draft; if (!d) return false;
          if (d.cells.length > 1 && same(d.cells[d.cells.length - 2], [c, r])) { d.cells.pop(); paint(); return true; }
          if (!adj(tip(d), [c, r])) return false;
          if (r === HATCH || nodeAt(c, r)) { const ok = finish(c, r); paint(); return ok; }
          if (r === 0 || d.cells.some(p => same(p, [c, r]))) return false;
          d.cells.push([c, r]); sfx('pop'); paint(); return true;
        }
        function build_(c, r, cost, make) {
          const F = get();
          if (nodeAt(c, r) || r === 0 || r === HATCH) return showToast('Build on an empty square.');
          if (state.chips < cost) return showToast(`That costs ${cost} chips.`);
          F.edges.filter(e => e.cells.some(p => same(p, [c, r]))).forEach(drop);
          state.chips -= cost;
          const n = { ...make, id: make.type[0] + F.uid++, c, r }; F.nodes.push(n);
          sel = n.id; tool = 'belt'; draft = null; sfx('ding'); saveState(); updateHud(); paint();
        }
        function tapCell(c, r) {
          const F = get(), n = nodeAt(c, r), d = draft;
          if (n && n.napCat) {
            const name = catLabel(n.napCat);
            delete n.napCat; state.chips += 3; state.needs.cozy = Math.min(100, state.needs.cozy + 6);
            bumpMemo('memo_factory', 1); sel = n.id; draft = null;
            showToast(`😻 Gently petted ${name} awake! +3 🐟`);
            saveState(); updateHud(); return paint();
          }
          if (tool === 'erase') {
            if (n && n.type !== 'dock') {
              F.edges.filter(x => x.from === n.id || x.to === n.id).forEach(drop);
              delete staffTicks[n.id];
              F.nodes.splice(F.nodes.indexOf(n), 1);
              state.chips += n.type === 'maker' ? MAKER.cost : GADGETS[n.type].cost;
              if (n.mod) F.mods[n.mod]++;
              sfx('pop');
            } else if (n) { F.edges.filter(x => x.from === n.id).forEach(drop); showToast(`All ${nameOf(n.item)} belts removed.`); }
            else {
              const on = r === HATCH ? F.edges.filter(e => same(e.end, [c, r])) : through(c, r);
              if (on.length) { drop(on[on.length - 1]); sfx('pop'); }
            }
            sel = null; saveState(); updateHud(); return paint();
          }
          if (tool === 'maker') return build_(c, r, MAKER.cost, { type: 'maker', speed: 2, prog: 0 });
          if (GADGETS[tool]) return build_(c, r, GADGETS[tool].cost, { type: tool });
          if (n) {
            // Second tap: belt the chosen ingredient or dish into this machine (allows double fish/egg belts).
            if (d && d.from !== n.id && n.type !== 'dock') {
              const no = accepts(n, d.item, d.from);
              if (!no) { connectTo(c, r); return paint(); }
              showToast(no);   // it cannot take this belt, so the tap just picks the machine
            }
            sel = n.id; const item = outItem(n); draft = item ? { from: n.id, item, cells: [] } : null; sfx('pop'); return paint();
          }
          if (!d) { sel = null; if (r === HATCH) showToast('Tap a Maker first, then OUT.'); return paint(); }
          if (r === HATCH) { connectTo(c, r); return paint(); }
          const k = d.cells.findIndex(p => same(p, [c, r]));
          if (k >= 0) { d.cells.length = k + 1; return paint(); }
          const path = route(tip(d), [c, r], d.cells); // an empty square is a waypoint
          if (!path) return showToast('No way through.');
          d.cells.push(...path); sfx('pop'); paint();
        }
        const at = (x, y, tight) => {
          const R = board.getBoundingClientRect(), k = R.width / (board.offsetWidth || R.width), px = (x - R.left) / k, py = (y - R.top) / k;
          const c = Math.floor(px / cell), r = Math.floor(py / cell);
          if (c < 0 || r < 0 || c >= COLS || r >= ROWS) return null;
          if (tight && Math.hypot(px - c * cell - cell / 2, py - r * cell - cell / 2) > cell * .48) return null;
          return [c, r];
        };
        function down(ev) {
          const p = at(ev.clientX, ev.clientY); if (!p) return;
          ev.preventDefault(); tapCell(p[0], p[1]);
          let px = ev.clientX, py = ev.clientY, moved = 0, last = p;
          const pid = ev.pointerId;
          const move = m => {
            if (m.pointerId !== pid || tool !== 'belt') return;
            const dist = Math.hypot(m.clientX - px, m.clientY - py);
            moved += dist;
            const k = Math.max(1, Math.ceil(dist / 8));
            for (let i = 1; i <= k && moved > 10; i++) {
              const q = at(px + (m.clientX - px) * i / k, py + (m.clientY - py) * i / k, true);
              if (q && draft && !same(q, last)) { last = q; step(q[0], q[1]); }
            }
            px = m.clientX; py = m.clientY;
          };
          const end = m => { if (m.pointerId !== pid) return; removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); };
          addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end);
        }

        // ---------- staff picker sheet ----------
        function closeStaffPicker() {
          const old = view && view.querySelector('.staff-veil');
          if (old) old.remove();
        }
        function openStaffPicker(makerId) {
          if (!visible()) return;
          closeStaffPicker();
          const F = get(), maker = node(makerId);
          if (!maker || maker.type !== 'maker') return;
          const rec = recipeOf(maker);
          const own = unlockedList();
          const veil = document.createElement('div');
          veil.className = 'veil staff-veil';
          const rows = own.map(cid => {
            const role = staffRole(cid);
            const en = (window.CH && typeof CH.energy === 'function') ? CH.energy(cid) : null;
            const tired = en !== null && en <= 0;
            const owner = F.nodes.find(n => n.type === 'maker' && n.staffCat === cid);
            const here = owner && owner.id === maker.id;
            const elsewhere = owner && owner.id !== maker.id;
            const btn = here
              ? `<button type="button" class="warn" data-unassign="${cid}">Unassign</button>`
              : tired
                ? `<button type="button" disabled>Resting</button>`
                : `<button type="button" class="go" data-assign="${cid}">${elsewhere ? 'Move' : 'Assign'}</button>`;
            return `<div class="staff-row">
              ${catAvatar(cid, 34, 'staff-av')}
              <div class="grow">
                <div style="font-size:12px;font-weight:900;line-height:1.15">${catLabel(cid)}<span class="staff-role" style="background:${role.bg}">${role.icon} ${role.label}</span></div>
                <div style="font-size:10px;opacity:.85;margin-top:2px">${role.desc}${en !== null ? ` · ⚡${en}` : ''}${elsewhere ? ' · On another Maker' : ''}</div>
              </div>
              ${btn}
            </div>`;
          }).join('');
          veil.innerHTML = `<div class="sheet staff-sheet">
            <h2 style="text-align:center">🐾 Assign Cat Staff</h2>
            <p style="font-size:12px;text-align:center;margin:2px 0 6px">${rec ? `${DISHES[rec.dishId].emoji} ${rec.label}` : 'Maker'} · Working cats boost Makers; resting cats stay in the House.</p>
            <div class="staff-list">${rows || '<p class="hint">Unlock cats in the Capsule to staff Makers.</p>'}</div>
            <button type="button" data-close-staff>Done</button>
          </div>`;
          veil.addEventListener('click', ev => {
            if (ev.target === veil || ev.target.closest('[data-close-staff]')) { closeStaffPicker(); return; }
            const ub = ev.target.closest('[data-unassign]');
            if (ub) {
              delete maker.staffCat;
              delete staffTicks[maker.id];
              sfx('pop'); saveState(); paint(); openStaffPicker(maker.id);
              return;
            }
            const ab = ev.target.closest('[data-assign]');
            if (ab) {
              const cid = ab.dataset.assign;
              F.nodes.forEach(n => { if (n.type === 'maker' && n.staffCat === cid) { delete n.staffCat; delete staffTicks[n.id]; } });
              maker.staffCat = cid;
              staffTicks[maker.id] = 0;
              sfx('ding'); saveState(); paint(); openStaffPicker(maker.id);
            }
          });
          view.appendChild(veil);
        }

        // ---------- drawing ----------
        const $ = s => view.querySelector(s), $$ = s => [...view.querySelectorAll(s)];
        const visible = () => !!(view && view.isConnected && root.host.isConnected);
        function build() {
          const wrap = $('.fwrap');
          cell = Math.max(24, Math.floor(Math.min((wrap.clientWidth - 2) / COLS, (wrap.clientHeight - 2) / ROWS, 64)));
          let html = '';
          for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) html += `<div class="fc ${r === 0 ? 'top' : ''} ${r === HATCH ? 'out' : ''}" data-k="${c},${r}"><div class="fn"></div></div>`;
          wrap.innerHTML = `<div class="fboard" style="grid-template-columns:repeat(${COLS},${cell}px);grid-auto-rows:${cell}px">${html}<svg class="overlay" width="100%" height="100%"></svg></div>`;
          board = $('.fboard');
          board.addEventListener('pointerdown', down);
          board.addEventListener('contextmenu', e => e.preventDefault());
          ['touchstart', 'touchmove'].forEach(t => board.addEventListener(t, e => e.preventDefault(), { passive: false }));
        }
        const mid = ([c, r]) => [c * cell + cell / 2, r * cell + cell / 2];
        // Belts sharing squares sit side by side; parallel belts between the same dock & Maker offset cleanly across every point.
        function points(e, i) {
          const F = get(), cells = [origin(e), ...e.cells, ...(e.end ? [e.end] : [])];
          const par = F.edges.filter(x => x.from === e.from && x.to === e.to);
          if (par.length > 1) {
            const parIdx = par.indexOf(e);
            const srcN = node(e.from), dstN = e.to === 'hatch' ? null : node(e.to);
            const endPt = e.end || (dstN ? [dstN.c, dstN.r] : null);
            const dx = endPt && srcN ? endPt[0] - srcN.c : 0;
            const dy = endPt && srcN ? endPt[1] - srcN.r : 1;
            const [nx, ny] = Math.abs(dx) >= Math.abs(dy) ? [0, 1] : [1, 0];
            const shift = (parIdx - (par.length - 1) / 2) * Math.max(7, Math.min(10, cell * 0.18));
            return cells.map(p => { const [x, y] = mid(p); return [x + nx * shift, y + ny * shift]; });
          }
          const off = ((i % 5) - 2) * 3.5;
          return cells.map((p, k) => { const [x, y] = mid(p); return k === 0 || (e.end && k === cells.length - 1) ? [x, y] : [x + off, y + off]; });
        }
        const PILL_BG = status => status === 'OK' ? '#BFE3CF'
          : status === 'PWR!' ? '#F6A896'
          : status === 'NO OUT' ? '#FCE39D'
          : status === 'NAP' ? '#DCEBF7'
          : status.startsWith('LOW ') ? '#F2A65A'
          : '#D5CEC2';
        // Only write when something changed, so a button under a finger is not replaced for nothing.
        const set = (el, html) => { if (el._h !== html) { el._h = html; el.innerHTML = html; return true; } return false; };
        function paint() {
          if (!visible() || !board) return;
          const F = get(), own = unlockedList(), flow = compute();
          const makerSprite = window.BMW_ASSETS && BMW_ASSETS.fac_maker;
          for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
            const el = board.querySelector(`[data-k="${c},${r}"]`), n = nodeAt(c, r);
            let h = '', off = false, lux = false, bgStyle = '';
            if (n && n.type === 'dock') {
              const s = flow.node[n.id];
              const utilPct = Math.round((s ? s.util : 0) * 100);
              h = flowOverlay
                ? `${icon(n.item)}<small class="dock-flow" style="background:${utilPct >= 95 ? '#F2A65A' : utilPct > 0 ? '#BFE3CF' : '#EFE6D5'}">${F.supply[n.item]}/m ${utilPct}%</small>`
                : `${icon(n.item)}<small>${F.supply[n.item]}/m</small>`;
            } else if (n && GADGETS[n.type]) {
              h = `<span>${GADGETS[n.type].e}</span><small>${GADGETS[n.type].tag}</small>`;
            } else if (n) {
              const s = flow.node[n.id], v = speedOf(n), pct = s.max ? s.rate / s.max : 0, rec = s.recipe;
              off = !v.x;
              lux = !!(rec && rec.artKey);
              if (makerSprite) {
                bgStyle = `background-image:linear-gradient(rgba(255,253,249,.6),rgba(255,253,249,.6)),url('${makerSprite}');background-size:contain;background-position:center;background-repeat:no-repeat;`;
              }
              const badge = (n.staffCat && own.includes(n.staffCat)) ? catAvatar(n.staffCat, 16, 'staff-badge') : '';
              const pill = flowOverlay
                ? `<small class="flow-pill" style="background:${PILL_BG(s.status)}">${s.status}</small>`
                : `<small style="background:${off ? '#D5CEC2' : pct >= .95 ? '#BFE3CF' : pct > 0 ? '#FCE39D' : '#F6A896'}">${off ? 'OFF' : +s.rate.toFixed(1) + '/m'}</small>`;
              const dishSpan = rec
                ? `${DISHES[rec.dishId].emoji}${rec.artKey ? `<i class="lux-tag">${rec.wildcard ? '★' : '2×'}</i>` : ''}`
                : '❔';
              h = n.napCat
                ? `${badge}<span>😴</span><small class="${flowOverlay ? 'flow-pill' : ''}" style="background:${flowOverlay ? '#DCEBF7' : '#F6A896'}">${flowOverlay ? 'NAP' : 'WAKE'}</small>`
                : `${badge}<span>${dishSpan}${n.mod ? `<sup>${MODS[n.mod][0]}</sup>` : ''}</span>${pill}${!off && v.x !== 1 ? `<em>${v.label}</em>` : ''}`;
            } else if (r === HATCH) {
              h = '<small>OUT</small>';
            }
            set(el.firstChild, h);
            if (el.firstChild._bg !== bgStyle) { el.firstChild._bg = bgStyle; el.firstChild.style.cssText = bgStyle; }
            el.classList.toggle('node', !!n);
            el.classList.toggle('off', off);
            el.classList.toggle('lux', lux);
            el.classList.toggle('sel', !!n && sel === n.id);
          }
          const line = (e, i, isDraft) => {
            const s = points(e, i).map(p => p.join(',')).join(' '), v = isDraft ? 1 : flow.edge[e.id] || 0;
            const srcNode = !isDraft && node(e.from);
            const srcRec = srcNode && srcNode.type === 'maker' ? recipeOf(srcNode) : null;
            const color = isDraft ? '#FCE39D' : ((srcRec && COLOR[srcRec.key]) || COLOR[e.item]);
            const isStarved = !isDraft && flowOverlay && e.to !== 'hatch' && flow.node[e.to] && flow.node[e.to].starvedIng === e.item;
            return `<polyline points="${s}" fill="none" stroke="#4A3728" stroke-width="8" stroke-linejoin="round" stroke-linecap="round" opacity=".55"/>
              <polyline points="${s}" fill="none" stroke="${color}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" opacity="${isDraft || v > .05 || isStarved ? 1 : .45}"/>
              ${isStarved ? `<polyline class="starve" points="${s}" fill="none" stroke="#F2A65A" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="6 5"/>`
                : (v > .05 && !isDraft ? `<polyline class="move" points="${s}" fill="none" stroke="#4A3728" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="1 15" style="animation-duration:${Math.max(.25, Math.min(2, 4 / v))}s"/>` : '')}`;
          };
          const d = draft, t = d && mid(tip(d));
          set(view.querySelector('svg.overlay'), F.edges.map((e, i) => line(e, i)).join('') + (d && d.cells.length ? line(d, 2, true) : '') +
            (d ? `<circle cx="${t[0]}" cy="${t[1]}" r="${d.cells.length ? 8 : cell / 2 - 2}" fill="none" stroke="#C84B31" stroke-width="3" stroke-dasharray="5 4"/>` : ''));
          const dm = getDemandMeta();
          set($('#dem'), `${dm.label} · ⏱ ${fmtClock(Math.max(0, demandSecsLeft))}`);
          set($('#goal'), F.offer ? '<button type="button" class="mini go" data-offer>🎁 Pick upgrade</button>' : `Upgrade: ${Math.min(F.sent, goal(F))}/${goal(F)} sent`);
          set($('.fdish'), DIDS.map(k => `<div class="${dm.weights[k] >= 50 ? 'hot' : ''}">${DISHES[k].emoji} <b>${+flow.made[k].toFixed(1)}</b>/m<br>${SHORT[k]} ${dm.weights[k]}%</div>`).join('')
            + `<div class="${flow.brown < 0.999 ? 'brown' : ''}">🔌 <b>${+flow.used.toFixed(1)}</b> / ${flow.totalPower}<br>Power</div>`);
          $$('[data-t]').forEach(b => b.classList.toggle('on', b.dataset.t === tool));
          const flowBtn = root.querySelector('[data-flow]');
          if (flowBtn) flowBtn.classList.toggle('on', flowOverlay);
          const all = $('#all');
          set(all, F.paused ? '▶️<small>Start all</small>' : '⏸️<small>Stop all</small>');
          all.classList.toggle('on', F.paused);
          inspect(F, flow);
        }
        function inspect(F, flow) {
          const box = $('.info'), n = sel && node(sel);
          if (!n) {
            set(box, `<p class="hint">${F.paused ? '<b>Everything is stopped.</b> Press Start all to run.' : flow.brown < 0.999 ? '<b>Brownout:</b> not enough power. Slow or switch off a Maker.' : tool === 'erase' ? 'Tap a belt or machine to remove it. A dock removes all its belts.' : tool !== 'belt' ? 'Tap an empty square to build.' : 'Tap an ingredient, then tap a Maker. Double fish/egg belts make luxury sushi!'}</p>`);
            return;
          }
          if (GADGETS[n.type]) { set(box, `<p class="hint"><b>${GADGETS[n.type].e} ${GADGETS[n.type].name}</b><br>${GADGETS[n.type].does}</p>`); return; }
          const s = flow.node[n.id];
          if (n.type === 'dock') {
            set(box, `<div class="row"><div class="grow"><b>${icon(n.item)} ${ING_NAMES[n.item]} dock</b><br><span>${s.why} Tap a Maker to add one.</span></div><button type="button" data-up>+3/m<small>🐟40</small></button></div>`);
            return;
          }
          const rec = s.recipe;
          const title = rec ? (rec.artKey ? `${DISHES[rec.dishId].emoji} ${rec.label} (${rec.payMult}×)` : `${DISHES[rec.dishId].emoji} ${SHORT[rec.dishId]} Maker`) : '❔ Maker';
          const own = unlockedList();
          const hasStaff = n.staffCat && own.includes(n.staffCat);
          const staffInfo = hasStaff ? staffRole(n.staffCat) : null;
          const staffNote = hasStaff ? ` · ${staffInfo.icon} ${catLabel(n.staffCat)}` : '';
          const staffBtn = `<button type="button" data-staff class="${hasStaff ? 'on' : ''}" title="${hasStaff ? `${catLabel(n.staffCat)} (${staffInfo.label}: ${staffInfo.desc})` : 'Assign a cat to staff this Maker'}">${hasStaff ? staffInfo.icon : '🐾'}<small>Staff</small></button>`;
          const mods = Object.keys(MODS).filter(k => F.mods[k] || n.mod === k).map(k => `<button type="button" data-mod="${k}" class="${n.mod === k ? 'on' : ''}" title="${MODS[k][1]}">${MODS[k][0]}<small>${n.mod === k ? 'on' : F.mods[k]}</small></button>`).join('');
          set(box, `<div class="grow"><div class="why"><b>${title}</b> ${s.why}${staffNote}</div><div class="row">
            <div class="dial">${SPEEDS.map((v, i) => `<button type="button" data-sp="${i}" class="${n.speed === i ? 'on' : ''}">${v.label}<small>⚡${v.pow}</small></button>`).join('')}</div>${mods}${staffBtn}</div></div>`);
        }
        function onInfo(ev) {
          const b = ev.target.closest('button'); if (!b) return;
          const F = get(), n = sel && node(sel); if (!n) return;
          if ('staff' in b.dataset) { openStaffPicker(n.id); return; }
          if ('up' in b.dataset) {
            if (state.chips < 40) return showToast('Upgrades cost 40 chips.');
            state.chips -= 40; F.supply[n.item] += 3; sfx('ding');
          } else if ('sp' in b.dataset) { n.speed = +b.dataset.sp; draft = null; sfx('pop'); }
          else if ('mod' in b.dataset) {
            const k = b.dataset.mod;
            if (n.mod === k) { F.mods[k]++; n.mod = null; }
            else { if (!F.mods[k]) return; if (n.mod) F.mods[n.mod]++; F.mods[k]--; n.mod = k; }
            sfx('pop');
          }
          saveState(); updateHud(); paint();
        }
        function intro() {
          const F = get();
          const refund = F.refund ? `<div style="background:#FCE39D;border:2px solid var(--ink);border-radius:10px;padding:6px 8px">The Ministry rebuilt your factory and paid you back <b>🐟 ${F.refund}</b> for the old parts.</div>` : '';
          gameModal(`<div class="mama-banner"><strong>⚙️ FACTORY FLOOR</strong></div>
            <div class="board" style="min-height:0;gap:8px;font-size:13px;font-weight:700;text-align:left">${refund}
              <div>Tap an ingredient, then tap a Maker, and the belt lays itself. You can also draw it with your finger.</div>
              <div>Try <b>2 belts</b> of salmon, egg, or tuna — or salmon + tuna — for luxury high-value sushi!</div>
              <div>Tap a Maker to set speed, install modules, or assign <b>🐾 Cat Staff</b> with unique shift roles.</div>
              <div>Toggle <b>📊</b> at top to spot starved belts and dock utilization at a glance.</div>
            </div>
            <button type="button" style="width:100%;margin-top:10px;background:var(--mint)" onclick="closeCooking()">GOT IT</button>`);
          F.seenIntro = true; saveState(); updateHud();
        }
        const FAC_EXTRA_CSS = `
          .strip-btns{display:inline-flex;gap:4px;align-items:center}
          .mini.on{background:var(--mustard)}
          .staff-badge{position:absolute;top:-3px;left:-3px;border-radius:50%;border:1.5px solid var(--ink);background:var(--paper);object-fit:cover;z-index:4;box-shadow:0 1px 0 rgba(74,55,40,.45);display:flex;align-items:center;justify-content:center;overflow:hidden;font-size:9px;line-height:1}
          .fc.lux .fn{border-color:#B8860B;box-shadow:inset 0 0 0 1px rgba(242,204,143,.75)}
          .lux-tag{font-style:normal;font-size:8.5px;font-weight:900;color:#B8860B;margin-left:1px}
          .fn small.flow-pill{font-size:7.5px;letter-spacing:-0.2px;max-width:96%;overflow:hidden;text-overflow:ellipsis;padding:0 2px;border:1px solid rgba(74,55,40,.35)}
          .fn small.dock-flow{font-size:7.5px;letter-spacing:-0.2px;padding:0 2px;border-radius:4px}
          .starve{animation:starvePulse .85s ease-in-out infinite}
          @keyframes starvePulse{0%,100%{opacity:1;stroke-dashoffset:0}50%{opacity:.35;stroke-dashoffset:-10}}
          .info .dial button,.info button[data-mod],.info button[data-staff]{padding:2px 4px;font-size:11px;min-width:30px}
          .info .dial button small,.info button[data-mod] small,.info button[data-staff] small{font-size:9px}
          .info .why{font-size:11px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
          .staff-sheet{text-align:left;max-width:420px}
          .staff-list{display:flex;flex-direction:column;gap:6px;margin:8px 0;max-height:55vh;overflow-y:auto}
          .staff-row{display:flex;align-items:center;gap:8px;padding:6px 8px;border:2px solid var(--ink);border-radius:12px;background:var(--paper)}
          .staff-av{border-radius:50%;border:2px solid var(--ink);object-fit:cover;background:var(--cream);flex:none;display:flex;align-items:center;justify-content:center;overflow:hidden}
          .staff-role{display:inline-block;font-size:10px;font-weight:800;padding:1px 5px;border-radius:6px;border:1.5px solid var(--ink);margin-left:4px}
          .staff-row button{width:auto;margin-top:0;min-height:34px;padding:4px 8px;font-size:11px;flex:none}
        `;
        function render(main) {
          const F = get();
          sel = null; draft = null; tool = 'belt';
          main.innerHTML = '';
          const host = document.createElement('div');
          host.id = 'facHost';
          host.style.cssText = 'position:relative;flex:1;min-height:0';
          main.appendChild(host);
          root = host.attachShadow({ mode: 'open' });
          root.innerHTML = `<style>${MEW_CSS}${FAC_EXTRA_CSS}</style><div class="app">
            <div class="strip"><div class="line"><span id="dem"></span><span id="goal"></span><span class="strip-btns"><button type="button" class="mini" data-flow aria-label="Flow overlay">📊</button><button type="button" class="mini" data-book aria-label="Recipes">📖</button></span></div></div>
            <div class="play fplay"><div class="fdish"></div><div class="fwrap"></div><div class="info"></div>
              <div class="tools">
                <button type="button" data-t="belt">➰<small>Belt</small></button>
                <button type="button" data-t="maker">🍱<small>Maker ${MAKER.cost}</small></button>
                <button type="button" data-t="petter">🦾<small>Arm ${GADGETS.petter.cost}</small></button>
                <button type="button" data-t="laser">🔴<small>Laser ${GADGETS.laser.cost}</small></button>
                <button type="button" data-t="erase">🧹<small>Erase</small></button>
                <button type="button" id="all"></button>
              </div></div></div>`;
          view = root.querySelector('.app');
          root.querySelector('[data-flow]').onclick = () => { flowOverlay = !flowOverlay; sfx('pop'); paint(); };
          root.querySelector('[data-book]').onclick = () => { openCookbook(); state.cookingOpen = true; };
          $('#goal').addEventListener('click', e => { if (e.target.closest('[data-offer]')) showOffer(); });
          $('.info').addEventListener('click', onInfo);
          $('#all').onclick = () => { const G = get(); G.paused = !G.paused; draft = null; sfx('pop'); saveState(); paint(); };
          $$('[data-t]').forEach(b => b.onclick = () => { tool = b.dataset.t; draft = null; sel = null; sfx('pop'); paint(); });
          build(); paint(); build(); paint();
          if (!F.seenIntro) intro();
        }

        // ---------- what the Sushi Shift and the house need to know ----------
        function chuteHtml() {
          const F = get(), f = compute();
          const running = Object.values(f.madeRecipes).filter(x => x.rate > 0);
          if (F.paused) return '⚙️ FACTORY ▸ <span class="cf-warn">⚠ stopped: open ⚙️ Factory</span>';
          if (F.nodes.some(n => n.napCat)) return '⚙️ FACTORY ▸ <span class="cf-warn">😴 cat napping on a Maker: tap to wake</span>';
          if (!running.length) return '⚙️ FACTORY ▸ <span class="cf-warn">⚠ nothing reaching OUT: open ⚙️ Factory</span>';
          return `⚙️ FACTORY ▸ <span class="cf-items">${running.map(({ rec, rate }) => {
            const tag = rec.wildcard ? '<b style="font-size:9px;color:#B8860B">★</b>' : rec.artKey ? '<b style="font-size:9px;color:#C84B31">2×</b>' : '';
            return `<span style="display:inline-flex;align-items:center;gap:2px;color:#4A3728">${dishSvgSafe(rec.dishId, 16, rec.artKey)}${tag}${+rate.toFixed(1)}/m</span>`;
          }).join('')}</span>`;
        }
        const gadgets = () => { const F = get(); return { petters: F.nodes.filter(n => n.type === 'petter').length, lasers: F.nodes.filter(n => n.type === 'laser').length }; };
        if (typeof document !== 'undefined' && document.addEventListener) {
          document.addEventListener('visibilitychange', () => {
            if (document.hidden && typeof state !== 'undefined' && state && state.fac) {
              state.fac.lastActiveAt = Date.now();
              if (typeof saveState === 'function') saveState();
            }
          });
        }
        setInterval(tick, 1000);
        return {
          get, render, paint, pick, demandShift, offerHtml, chuteHtml, gadgets, compute,
          MEMO_SUB, staffCount, workingCats, applyAwayProgress, staffRole,
          debug: () => ({
            tapCell, root, cell,
            get sel() { return sel; },
            get flowOverlay() { return flowOverlay; },
            setFlowOverlay(v) { flowOverlay = !!v; paint(); },
            recipeOf, dishOf, accepts, FAC_RECIPES, openStaffPicker,
          }),
        };
      })();
