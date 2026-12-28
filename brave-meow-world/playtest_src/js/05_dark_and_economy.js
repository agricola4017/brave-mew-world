      // === THE HOUSE AFTER DARK ===
      // Three small games behind the house screen: the Ration Desk (memory), the Eye (watch and feed)
      // and the Knock (find and hide). They share a suspicion meter and the keepsakes cats leave you.
      window.DARK = (() => {
        const $ = (s, r) => (r || root).querySelector(s), $$ = (s, r) => [...(r || root).querySelectorAll(s)];
        const rnd = (a, b) => a + Math.random() * (b - a), pick = a => a[Math.floor(Math.random() * a.length)];
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
        const h = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstChild; };
        const DIDS = ['salmon', 'tamago', 'tuna'];
        const SHORT = { salmon: 'Salmon', tamago: 'Tamago', tuna: 'Tuna' };
        const GAMES = {};
        const KNOCK_PAY = 40;
        let root = null, host = null, current = null, paused = false, toastT;

        function toast(msg) { const el = $('.toast'); if (!el) return; el.textContent = msg; el.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2300); }
        const sfx = k => playSfx({ pop: 'flip', fan: 'fanfare', knock: 'bonk' }[k] || k);
        const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
        // A card over the game pauses it until it is closed.
        function modal(html, onClose) {
          paused = true;
          const v = h(`<div class="veil"><div class="sheet">${html}</div></div>`); $('.app').appendChild(v);
          v.addEventListener('click', e => { const b = e.target.closest('[data-close]'); if (b) { v.remove(); paused = false; onClose && onClose(b.dataset.close); } });
          return v;
        }
        function header(title, right = '') { return `<div class="bar"><button type="button" data-home aria-label="Back to the house">←</button><h1>${title}</h1>${right}</div>`; }
        function intro(title, lines, cb) { modal(`<h2>${title}</h2>${lines.map(l => `<p>${l}</p>`).join('')}<button type="button" class="go" data-close>Play</button>`, cb); }
        // Game loop that stops ticking while a card is open or the app is in the background.
        function loop(fn) {
          let last = performance.now(), id;
          const step = now => { const dt = Math.min(.1, (now - last) / 1000); last = now; if (!paused) fn(dt); id = requestAnimationFrame(step); };
          id = requestAnimationFrame(step);
          return () => cancelAnimationFrame(id);
        }

        function applyBg(view, assetKey) {
          view.classList.add('dys');
          const url = window.BMW_ASSETS && window.BMW_ASSETS[assetKey];
          if (url) {
            view.classList.add('dys-bg');
            view.style.backgroundImage = `url('${url}')`;
          } else {
            view.classList.remove('dys-bg');
            view.style.backgroundImage = '';
          }
        }
        function clearBg(view) {
          if (!view) return;
          view.classList.remove('dys', 'dys-bg');
          view.style.backgroundImage = '';
        }
        function ensureAuditStyle() {
          if (typeof document === 'undefined' || document.getElementById('bmwAuditStyle')) return;
          const st = document.createElement('style');
          st.id = 'bmwAuditStyle';
          st.textContent = '@keyframes bmwAuditPulse{0%,100%{opacity:1;box-shadow:0 0 0 0 rgba(200,75,49,.55)}50%{opacity:.78;box-shadow:0 0 6px 1px rgba(200,75,49,.5)}}';
          document.head.appendChild(st);
        }

        // Ration Desk 2.0: true Papers, Please permit inspection with directives, red-herring disguises,
        // interrogation clues, mercy dilemmas, and a live Stamped Log + Ministry Directory ledger.
        GAMES.desk = (() => {
          const WHO = {
            nori:     ['Nori', 'Belt Watcher', 'Sector 2'],
            yuzu:     ['Yuzu', 'Sunbeam Inspector', 'Sector 1'],
            ink:      ['Ink', 'Minister of Purr', 'Sector 4'],
            mochi:    ['Mochi', 'Chairman', 'Sector 1'],
            biscuit:  ['Biscuit', 'Chip Comptroller', 'Sector 3'],
            toner:    ['Toner', 'Shredder Intern', 'Sector 2'],
            soot:     ['Soot', 'Boiler Stoker', 'Sector 5'],
            disco:    ['Disco', 'Groove Commissar', 'Sector 4'],
            matcha:   ['Matcha', 'Wellness Director', 'Sector 3'],
            albus:    ['Big Whisker', 'Watching Sovereign', 'Sector 1'],
            wizard:   ['Wizard Bean', 'Rice Mage', 'Sector 6'],
            ramsay:   ['Ramsay-Paws', 'Head Chef', 'Sector 3'],
            ghost:    ['Phantom', 'Box Dweller', 'Sector 5'],
            bloop:    ['Bloop', 'Hydration Officer', 'Sector 6'],
            mochi9:   ['Mochi-9', 'Loaf Auditor', 'Sector 4'],
            overlord: ['Overlord', 'Director of Naps', 'Sector 1'],
          };
          const TYPOS = {
            nori: 'Nory', yuzu: 'Yuzoo', ink: 'Comissar Ynk', mochi: 'Chiarman Mochi',
            biscuit: 'Biskuit', toner: 'Tonar', soot: 'Sott', disco: 'Disko',
            matcha: 'Matca', albus: 'Big Wisker', wizard: 'Wizrad Bean', ramsay: 'Ramsey-Paws',
            ghost: 'Fantom', bloop: 'Blop', mochi9: 'Mochi-6', overlord: 'Overlurd',
          };
          const PROP_META = {
            glasses:  { label: 'glasses',   rule: 'No glasses or sunglasses at the window today.' },
            mustache: { label: 'mustache',  rule: 'No fake mustaches at the window today.' },
            cap:      { label: 'cap',       rule: 'No caps or hats at the window today.' },
            scarf:    { label: 'scarf',     rule: 'No scarves at the window today.' },
          };
          const PROP_KEYS = Object.keys(PROP_META);
          const FIRST = [
            '"Rations, please."',
            '"I walked a very long way. From that chair."',
            '"Hello, ration person. Stamp fast."',
            '"One portion, thank you."',
            '"Papers are right here. Mostly flat."',
          ];
          const AGAIN = [
            '"First time here. Definitely."',
            '"I am a brand-new cat. Ignore the whiskers."',
            '"My twin was just here. Not me."',
            '"Never stood in this queue in my life."',
          ];
          const PLEAS = {
            repeat:   '"My kitten missed dinner. I gave her my first bowl."',
            seal:     '"The ink smudged in the rain... I tried to fix it."',
            expired:  '"I waited since dusk and midnight slipped right past me."',
            dish:     '"My doctor said I need the other fish or I get dramatic."',
            identity: '"Toner laminated the wrong card. I am starving anyway."',
            duplicate:'"My neighbor loaned me his slip so we could split supper."',
            directive:'"The poster blew off the wall before I got here. Honest."',
            generic:  '"Please... my kitten missed dinner and the bowls are empty."',
          };
          const pickN = (a, n) => [...a].sort(() => Math.random() - 0.5).slice(0, n);
          const shuffle = a => [...a].sort(() => Math.random() - 0.5);
          const fmtSerial = n => '#' + String(n).padStart(3, '0');
          const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
          let S, view, opts;

          // Subtle comedic SVG disguise props — worn by BOTH valid red-herrings AND sneaky violators.
          function disguiseSvg(prop) {
            if (!prop) return '';
            if (prop === 'glasses') {
              return `<svg class="disguise disguise-glasses" viewBox="0 0 80 30" aria-hidden="true">
                <rect x="6" y="6" width="27" height="18" rx="6" fill="#2B2420" fill-opacity=".86" stroke="#1E1814" stroke-width="2.5"/>
                <rect x="47" y="6" width="27" height="18" rx="6" fill="#2B2420" fill-opacity=".86" stroke="#1E1814" stroke-width="2.5"/>
                <path d="M33 13Q40 8 47 13M2 12L6 13M74 13L78 12" stroke="#1E1814" stroke-width="2.5" fill="none" stroke-linecap="round"/>
                <path d="M12 10L18 19M53 10L59 19" stroke="#F4EFE6" stroke-width="2" stroke-opacity=".45" stroke-linecap="round"/>
              </svg>`;
            }
            if (prop === 'mustache') {
              return `<svg class="disguise disguise-mustache" viewBox="0 0 76 28" aria-hidden="true">
                <path d="M38 11C31 2 16 2 8 11C3 16 5 23 11 21C16 19 20 14 27 16C33 18 36 16 38 13C40 16 43 18 49 16C56 14 60 19 65 21C71 23 73 16 68 11C60 2 45 2 38 11Z" fill="#3D2B1F" stroke="#1E1814" stroke-width="2" stroke-linejoin="round"/>
              </svg>`;
            }
            if (prop === 'cap') {
              return `<svg class="disguise disguise-cap" viewBox="0 0 84 36" aria-hidden="true">
                <path d="M14 24C14 10 30 4 46 5C60 6 70 13 70 23Z" fill="#6F7D5C" stroke="#2B2420" stroke-width="2.5" stroke-linejoin="round"/>
                <path d="M10 24Q42 20 79 26Q64 32 10 28Z" fill="#4E5840" stroke="#2B2420" stroke-width="2.2" stroke-linejoin="round"/>
                <circle cx="44" cy="5" r="3" fill="#4E5840" stroke="#2B2420" stroke-width="1.8"/>
              </svg>`;
            }
            if (prop === 'scarf') {
              return `<svg class="disguise disguise-scarf" viewBox="0 0 86 30" aria-hidden="true">
                <path d="M8 7Q43 16 78 7L75 18Q43 27 11 18Z" fill="#C84B31" stroke="#3D231B" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M22 10L20 20M36 12L35 22M52 12L53 22M66 10L68 20" stroke="#F4D37B" stroke-width="3"/>
                <path d="M56 17L65 18L63 29L54 28Z" fill="#C84B31" stroke="#3D231B" stroke-width="2"/>
                <path d="M55 24L64 25" stroke="#F4D37B" stroke-width="2.5"/>
              </svg>`;
            }
            return '';
          }

          // Evaluate every rule and discrepancy from ground truth so citations never drift.
          function evaluateQueue(queue, rules, curDay) {
            const seenCats = {};
            const seenSerials = {};
            for (const v of queue) {
              seenCats[v.cat] = (seenCats[v.cat] || 0) + 1;
              v.visit = seenCats[v.cat];
              const [realName, realRole, realSector] = WHO[v.cat];
              const p = v.permit;
              const errs = [];
              if (v.visit > 1) errs.push(`Repeat visitor (${realName} visit #${v.visit}).`);
              if (p.name !== realName) errs.push(`Wrong name on permit ("${p.name}" vs ${realName}).`);
              if (p.role !== realRole) errs.push(`Wrong role (${p.role} vs ${realRole}).`);
              if (p.sector !== realSector) errs.push(`Wrong sector (${p.sector} vs ${realSector}).`);
              if (p.dish !== v.dish) errs.push(`Dish mismatch (permit: ${SHORT[p.dish]}, asked: ${SHORT[v.dish]}).`);
              if (p.validDay < curDay) errs.push(`Expired permit (D${p.validDay}, today is D${curDay}).`);
              if (p.sealOk === false) errs.push('Forged Ministry seal.');
              if (seenSerials[p.serial]) errs.push(`Duplicate permit ${p.serial} (already used by ${seenSerials[p.serial]}).`);
              for (const r of rules) {
                if (r.kind !== 'repeat' && r.hit(v)) errs.push(`Directive: ${r.text}`);
              }
              v.violations = errs;
              if (!seenSerials[p.serial]) seenSerials[p.serial] = realName;
            }
          }

          function buildClue(v, curDay) {
            const [realName, realRole, realSector] = WHO[v.cat];
            const p = v.permit;
            const kind = v.fault;
            let text;
            if (kind === 'repeat') {
              text = v.prop
                ? `"Me? Never been here. My cousin also owns this exact ${PROP_META[v.prop].label}."`
                : `"I haven't eaten today! Well... not since twenty minutes ago."`;
            } else if (kind === 'dish') {
              text = `"Slip says ${SHORT[p.dish]}? Ugh, I distinctly asked for ${SHORT[v.dish]}."`;
            } else if (kind === 'identity') {
              if (p.name !== realName) {
                text = `"Name's ${realName}. Ignore whatever the printer typed on that slip."`;
              } else if (p.sector !== realSector) {
                text = `"I definitely work in ${realSector}... wait, does the slip say ${p.sector}?"`;
              } else {
                text = `"Officially I'm the ${realRole}, though the form always gets it wrong."`;
              }
            } else if (kind === 'expired') {
              text = `"Day ${p.validDay}? Could've sworn it was still good today (Day ${curDay})..."`;
            } else if (kind === 'seal') {
              text = `"Drew that seal with a soup ladle. Looks totally official, right?"`;
            } else if (kind === 'duplicate') {
              text = `"Serial ${p.serial}? Yeah, a guy outside said we could share it."`;
            } else if (kind === 'directive') {
              text = v.prop && v.violations.some(x => x.includes('No glasses') || x.includes('No fake') || x.includes('No caps') || x.includes('No scarves'))
                ? `"This ${PROP_META[v.prop].label}? It's prescription! Probably!"`
                : `"Didn't read the wall poster. Nobody reads the wall poster."`;
            } else {
              text = pick([
                `"${realName}, ${realRole}, ${realSector}. All by the book!"`,
                `"Just clocked out from ${realSector}. One ${SHORT[v.dish]}, please."`,
                v.prop ? `"Nice ${PROP_META[v.prop].label}, right? Purely fashion. Permit's clean."` : `"Valid stamp, fresh ink, empty stomach."`,
              ]);
            }
            return text;
          }

          function deal(day) {
            const curDay = day + 1;
            const total = day === 0 ? 6 : 7;
            const validCount = day === 0 ? 3 : 4; // 50% on Day 1, 57% on Day 2+
            const violatorCount = total - validCount;
            const allIds = Object.keys(WHO);
            const cast = pickN(allIds, Math.min(allIds.length, total));

            // Pick Directives
            const bannedRoleCat = cast[0];
            const rules = [
              { text: 'One ration per cat each day.', kind: 'repeat', hit: v => v.visit > 1 },
              { text: `No rations for the ${WHO[bannedRoleCat][1]}.`, kind: 'role', hit: v => v.cat === bannedRoleCat },
            ];
            let bannedProp = null;
            let bannedNameCat = null;
            let bannedDish = null;
            let bannedDishCat = null;
            if (day >= 1) {
              if (Math.random() < 0.7) {
                bannedProp = pick(PROP_KEYS);
                rules.push({ text: PROP_META[bannedProp].rule, kind: 'prop', hit: v => v.prop === bannedProp });
              } else {
                bannedNameCat = cast[1];
                rules.push({ text: `Deny anyone named ${WHO[bannedNameCat][0]}.`, kind: 'name', hit: v => v.cat === bannedNameCat });
              }
            }
            if (day >= 2) {
              bannedDishCat = cast.find(id => id !== bannedRoleCat && id !== bannedNameCat) || cast[2];
              bannedDish = pick(DIDS);
              rules.push({
                text: `No ${SHORT[bannedDish]} for the ${WHO[bannedDishCat][1]}.`,
                kind: 'roleDish',
                hit: v => v.cat === bannedDishCat && v.dish === bannedDish,
              });
            }

            const usedSerials = new Set();
            const makeSerial = () => {
              let n;
              do { n = 11 + Math.floor(Math.random() * 978); } while (usedSerials.has(fmtSerial(n)));
              const s = fmtSerial(n);
              usedSerials.add(s);
              return s;
            };
            const redHerringProps = PROP_KEYS.filter(p => p !== bannedProp);
            const allowedCats = shuffle(cast.filter(id => id !== bannedRoleCat && id !== bannedNameCat));

            // Build valid visitors (distinct cats, clean permits, frequent red-herring disguises!)
            const valids = [];
            for (let i = 0; i < validCount; i++) {
              const cat = allowedCats[i];
              const dishChoices = DIDS.filter(d => !(cat === bannedDishCat && d === bannedDish));
              const dish = pick(dishChoices.length ? dishChoices : DIDS);
              const prop = Math.random() < 0.45 ? pick(redHerringProps) : null;
              const [name, role, sector] = WHO[cat];
              valids.push({
                cat,
                dish,
                prop,
                fault: null,
                line: pick(FIRST),
                mercyPlea: null,
                permit: {
                  name, role, sector, dish,
                  serial: makeSerial(),
                  validDay: curDay + (Math.random() < 0.5 ? 0 : 1),
                  sealOk: true,
                },
              });
            }

            // Pick distinct violator discrepancy types for rich variety every shift.
            const faultPool = ['repeat', 'dish', 'identity', 'expired', 'seal', 'duplicate', 'directive'];
            const chosenFaults = shuffle(faultPool).slice(0, violatorCount);
            if (!chosenFaults.includes('repeat')) chosenFaults[0] = 'repeat';
            if (bannedProp && !chosenFaults.includes('directive')) chosenFaults[1] = 'directive';

            const usedValidSet = new Set(valids.map(v => v.cat));
            const usedNonRepeat = new Set(valids.map(v => v.cat));
            const spareCats = shuffle(cast.filter(id => !usedValidSet.has(id) && id !== bannedRoleCat && id !== bannedNameCat));
            const pullSpare = () => {
              let id = spareCats.find(x => !usedNonRepeat.has(x));
              if (!id) {
                const pool = allIds.filter(x => !usedNonRepeat.has(x) && x !== bannedRoleCat && x !== bannedNameCat);
                id = pick(pool.length ? pool : allIds.filter(x => !usedNonRepeat.has(x)));
              }
              usedNonRepeat.add(id);
              return id;
            };

            const makeViolator = fault => {
              let cat, dish, prop = null, permit, line = pick(FIRST), after = null;
              if (fault === 'repeat') {
                const src = pick(valids);
                cat = src.cat;
                after = src;
                line = pick(AGAIN);
                const dishChoices = DIDS.filter(d => !(cat === bannedDishCat && d === bannedDish));
                dish = pick(dishChoices.length ? dishChoices : DIDS);
                prop = Math.random() < 0.72 ? pick(redHerringProps) : null;
                if (Math.random() < 0.35) {
                  const other = pick(cast.filter(id => id !== cat));
                  const [on, or, os] = WHO[other];
                  permit = { name: on, role: or, sector: os, dish, serial: makeSerial(), validDay: curDay, sealOk: true };
                } else {
                  const [name, role, sector] = WHO[cat];
                  permit = { name, role, sector, dish, serial: makeSerial(), validDay: curDay + (Math.random() < 0.5 ? 0 : 1), sealOk: true };
                }
              } else if (fault === 'duplicate') {
                const src = pick(valids);
                after = src;
                cat = pullSpare();
                if (!cast.includes(cat)) cast.push(cat);
                dish = pick(DIDS.filter(d => !(cat === bannedDishCat && d === bannedDish)));
                prop = Math.random() < 0.35 ? pick(redHerringProps) : null;
                const [name, role, sector] = WHO[cat];
                permit = { name, role, sector, dish, serial: src.permit.serial, validDay: curDay, sealOk: true };
              } else if (fault === 'directive') {
                if (bannedProp && Math.random() < 0.65) {
                  cat = pullSpare();
                  if (!cast.includes(cat)) cast.push(cat);
                  dish = pick(DIDS.filter(d => !(cat === bannedDishCat && d === bannedDish)));
                  prop = bannedProp;
                } else if (bannedDishCat && Math.random() < 0.5) {
                  cat = bannedDishCat;
                  dish = bannedDish;
                  prop = Math.random() < 0.3 ? pick(redHerringProps) : null;
                } else {
                  cat = Math.random() < 0.6 || !bannedNameCat ? bannedRoleCat : bannedNameCat;
                  dish = pick(DIDS);
                  prop = Math.random() < 0.35 ? pick(redHerringProps) : null;
                }
                const [name, role, sector] = WHO[cat];
                permit = { name, role, sector, dish, serial: makeSerial(), validDay: curDay + (Math.random() < 0.5 ? 0 : 1), sealOk: true };
              } else {
                cat = pullSpare();
                if (!cast.includes(cat)) cast.push(cat);
                dish = pick(DIDS.filter(d => !(cat === bannedDishCat && d === bannedDish)));
                prop = Math.random() < 0.4 ? pick(redHerringProps) : null;
                const [name, role, sector] = WHO[cat];
                permit = { name, role, sector, dish, serial: makeSerial(), validDay: curDay + (Math.random() < 0.5 ? 0 : 1), sealOk: true };
                if (fault === 'dish') {
                  permit.dish = pick(DIDS.filter(d => d !== dish));
                } else if (fault === 'expired') {
                  permit.validDay = Math.max(0, curDay - (curDay > 1 && Math.random() < 0.35 ? 2 : 1));
                } else if (fault === 'seal') {
                  permit.sealOk = false;
                } else if (fault === 'identity') {
                  const sub = Math.random();
                  if (sub < 0.36) {
                    permit.name = TYPOS[cat];
                  } else if (sub < 0.68) {
                    const other = pick(cast.filter(id => id !== cat));
                    const [on, or, os] = WHO[other];
                    permit.name = on;
                    permit.role = or;
                    permit.sector = os;
                  } else {
                    const other = pick(allIds.filter(id => id !== cat && WHO[id][2] !== sector));
                    permit.sector = WHO[other][2];
                    if (Math.random() < 0.5) permit.role = WHO[other][1];
                  }
                }
              }
              return { cat, dish, prop, fault, line, mercyPlea: null, permit, _after: after };
            };

            const violators = chosenFaults.map(makeViolator);

            // Start queue with shuffled valid visitors, then insert violators respecting _after constraints.
            const queue = shuffle(valids);
            for (const vv of shuffle(violators)) {
              const afterIdx = vv._after ? queue.indexOf(vv._after) : -1;
              const minIdx = afterIdx >= 0 ? afterIdx + 1 : 0;
              const idx = minIdx + Math.floor(Math.random() * (queue.length - minIdx + 1));
              delete vv._after;
              queue.splice(idx, 0, vv);
            }

            evaluateQueue(queue, rules, curDay);

            // Give 1-2 violators per shift a sympathetic mercy plea shown on interrogation.
            const realViolators = queue.filter(v => v.violations.length > 0);
            const pleaCount = Math.min(realViolators.length, day === 0 ? 1 : (Math.random() < 0.55 ? 2 : 1));
            for (const pv of pickN(realViolators, pleaCount)) {
              pv.mercyPlea = PLEAS[pv.fault] || PLEAS.generic;
            }
            for (const v of queue) {
              v.interrogated = false;
              v.clue = buildClue(v, curDay);
            }

            return { rules, queue, cast: cast.sort((a, b) => WHO[a][0].localeCompare(WHO[b][0])), curDay };
          }

          // opts: {day, done(result)}
          function start(v, o) {
            opts = o;
            view = v;
            applyBg(view, 'bg_ration_desk');
            S = { ...deal(o.day), log: [], i: 0, pay: 0, wrong: [], mercy: 0, asked: false, busy: false, ledgerOpen: false };
            render();
            intro('Ration Desk', [
              'Inspect each visitor’s Ministry Permit against the Directives, their spoken food order, and today’s Directory.',
              'Disguises (glasses, caps, mustaches, scarves) can be worn by innocent visitors too — check the actual papers!',
              'Use ❓ Interrogate for a clue and 📖 Ledger to cross-check today’s Stamped Log and the official Directory.',
            ]);
          }

          function renderPermit(v) {
            const p = v.permit;
            const sealText = p.sealOk ? 'SEAL ✓' : 'SEAL ✖';
            const sealCls = p.sealOk ? 'permit-seal' : 'permit-seal permit-bad';
            return `<div class="permit">
              <div class="permit-hd"><span>MINISTRY PERMIT</span><span>${esc(p.serial)}</span></div>
              <div class="permit-row"><span>NAME</span><b>${esc(p.name)}</b></div>
              <div class="permit-row"><span>ROLE</span><span>${esc(p.role)}</span></div>
              <div class="permit-row"><span>SECT</span><span>${esc(p.sector)}</span></div>
              <div class="permit-row"><span>FOOD</span><span>${DISHES[p.dish].emoji} ${esc(SHORT[p.dish])}</span></div>
              <div class="permit-foot"><span>EXP D${p.validDay}</span><span class="${sealCls}">${sealText}</span></div>
            </div>`;
          }

          function render() {
            closeLedger();
            const v = S.queue[S.i];
            const dots = S.queue.map((_, idx) => `<span class="desk-dot${idx < S.i ? ' done' : idx === S.i ? ' cur' : ''}"></span>`).join('');
            view.innerHTML = header('Ration Desk', `<span class="pill marks">${S.wrong.length ? '✖'.repeat(S.wrong.length) : 'no marks'}</span>`) +
              `<div class="play desk">
                <div class="paper">
                  <h3>DIRECTIVES · DAY ${S.curDay}</h3>
                  <ol>${S.rules.map(r => `<li>${esc(r.text)}</li>`).join('')}</ol>
                </div>
                <div class="idcard">
                  <div class="desk-top">
                    <div class="face">
                      <img src="${CAT_IMG_MAP[v.cat]}" alt="${esc(WHO[v.cat][0])}">
                      ${disguiseSvg(v.prop)}
                    </div>
                    ${renderPermit(v)}
                  </div>
                  <p class="desk-say">${esc(v.line)}<br>Asks for ${DISHES[v.dish].emoji} <b>${esc(DISHES[v.dish].name)}</b></p>
                  <p class="answer" id="answer">&nbsp;</p>
                  <div id="mark"></div>
                </div>
                <div class="row desk-actions">
                  <button type="button" class="grow" data-ask="1">❓ Interrogate</button>
                  <button type="button" class="grow" data-ledger="1">📖 Ledger (${S.log.length})</button>
                </div>
                <p class="hint desk-prog">${dots} <span>${S.i + 1} of ${S.queue.length} in queue</span></p>
                <div class="stamps">
                  <button type="button" class="go" data-s="1">APPROVE</button>
                  <button type="button" class="warn" data-s="0">DENY</button>
                </div>
              </div>`;
            S.asked = false;
            $$('[data-ask]', view).forEach(b => { b.onclick = () => interrogate(); });
            $$('[data-ledger]', view).forEach(b => { b.onclick = () => openLedger(); });
            $$('[data-s]', view).forEach(b => { b.onclick = () => stamp(b.dataset.s === '1'); });
          }

          function interrogate() {
            if (S.asked || S.busy) return;
            const v = S.queue[S.i];
            S.asked = true;
            v.interrogated = true;
            sfx('pop');
            const ans = $('#answer', view);
            if (ans) {
              ans.innerHTML = esc(v.clue) + (v.mercyPlea ? `<span class="plea">🥺 ${esc(v.mercyPlea)}</span>` : '');
            }
            $$('[data-ask]', view).forEach(b => { b.disabled = true; });
          }

          function closeLedger() {
            if (!view) return;
            const old = $('.desk-drawer', view);
            if (old) old.remove();
            if (S) S.ledgerOpen = false;
          }

          function openLedger() {
            if (S.busy) return;
            closeLedger();
            S.ledgerOpen = true;
            sfx('flip');
            const logHtml = S.log.length
              ? S.log.map(entry => `<div class="ledger-row">
                  <img src="${CAT_IMG_MAP[entry.cat]}" alt="">
                  <div class="ledger-main"><b>${esc(entry.name)}</b><span>${esc(entry.serial)} · ${DISHES[entry.dish].emoji} ${esc(SHORT[entry.dish])} · D${entry.validDay}</span></div>
                </div>`).join('')
              : `<p class="ledger-empty">No citizens stamped APPROVED yet today.</p>`;
            const dirHtml = S.cast.map(id => {
              const [name, role, sector] = WHO[id];
              return `<div class="ledger-row">
                <img src="${CAT_IMG_MAP[id]}" alt="">
                <div class="ledger-main"><b>${esc(name)}</b><span>${esc(role)} · ${esc(sector)}</span></div>
              </div>`;
            }).join('');
            const drawer = h(`<div class="desk-drawer" role="dialog" aria-label="Ration Ledger">
              <div class="desk-drawer-card">
                <div class="desk-drawer-hd">
                  <b>📖 Ministry Ledger · Day ${S.curDay}</b>
                  <button type="button" class="mini" data-close-ledger>✕</button>
                </div>
                <div class="desk-drawer-body">
                  <h4>Today's Stamped Log (${S.log.length})</h4>
                  <div class="ledger-list">${logHtml}</div>
                  <h4>Ministry Directory (${S.cast.length})</h4>
                  <div class="ledger-list">${dirHtml}</div>
                </div>
                <button type="button" class="go" data-close-ledger>Close Ledger</button>
              </div>
            </div>`);
            drawer.addEventListener('click', e => {
              if (e.target === drawer || e.target.closest('[data-close-ledger]')) {
                sfx('pop');
                closeLedger();
              }
            });
            view.appendChild(drawer);
          }

          function stamp(ok) {
            if (S.busy) return;
            closeLedger();
            S.busy = true;
            const v = S.queue[S.i];
            const broken = v.violations;
            const right = ok === (broken.length === 0);
            const [name] = WHO[v.cat];
            if (ok) {
              S.log.push({
                cat: v.cat,
                name: v.permit.name,
                realName: name,
                serial: v.permit.serial,
                dish: v.permit.dish,
                validDay: v.permit.validDay,
              });
            }
            let why = '';
            if (!right) {
              if (ok) {
                why = broken.join(' · ');
                S.wrong.push(v.mercyPlea
                  ? `Mercy bent rules for ${name}: ${broken[0]}`
                  : `Approved ${name}: ${broken[0]}`);
                S.mercy++;
              } else {
                why = `Valid permit — ${name} was entitled to eat.`;
                S.wrong.push(`Denied valid citizen ${name} (${v.permit.serial}).`);
              }
              sfx('knock');
              buzz([90, 60, 90]);
              view.insertAdjacentHTML('beforeend', `<div class="oops"><b>✖</b><span>${esc(why)}</span></div>`);
            } else {
              S.pay += 12;
              sfx('ding');
            }
            const mk = $('#mark', view);
            if (mk) {
              mk.innerHTML = `<div class="stamp" style="color:${ok ? '#2E7D57' : '#C84B31'}">${ok ? 'APPROVED' : 'DENIED'}${right ? ' ✓' : ''}</div>`;
            }
            setTimeout(() => {
              $$('.oops', view).forEach(x => x.remove());
              S.busy = false;
              if (!view.isConnected || !view.querySelector('#mark')) return;
              S.i++;
              if (S.i >= S.queue.length) gazette();
              else render();
            }, right ? 700 : 1850);
          }

          function gazette() {
            const perfectBonus = S.wrong.length === 0 ? 15 : 0;
            const caught = S.wrong.length && Math.random() < 0.4 ? 1 : 0;
            const pay = Math.max(0, S.pay + perfectBonus - caught * 20);
            const bonusLine = perfectBonus ? `<p><b>Perfect queue bonus: +🐟 ${perfectBonus}</b></p>` : '';
            const penaltyLine = caught ? `<p><b>Ministry audit fine: -🐟 20</b></p>` : '';
            modal(`<div class="paper" style="text-align:left"><h3>THE DAILY PURR · DAY ${S.curDay}</h3><p><b>${caught ? 'IRREGULARITIES AT THE RATION DESK' : 'RATIONS PLENTIFUL, ALL CONTENT'}</b></p>${S.wrong.map(l => `<p>✖ ${esc(l)}</p>`).join('') || '<p>A flawless inspection. The stamps gleam with compliance.</p>'}${bonusLine}${penaltyLine}<p>${opts.paid ? 'Already paid today. This shift was for the love of the queue.' : `Pay today: 🐟 ${pay}`}</p></div><button type="button" class="go" data-close>Back to the house</button>`,
              () => opts.done({ mercy: S.mercy, caught, pay }));
          }

          return { start, stop: () => { closeLedger(); clearBg(view); }, debug: () => ({ get S() { return S; } }) };
        })();
        // The Eye: serve your shift while Big Whisker watches. Feed the stray only when the eye is shut.
        GAMES.eye=(()=>{
          let S,stop,view;
          const CITIZENS=['nori','mochi','yuzu','ink','biscuit','toner','soot'];
          const NOTES=['"I had a name once. Then they gave me a number. I ate the number."','"The fish quota is 100%. It has never been 100%. I have been in the fish."','"Your Chairman and I shared a box once. He did not fit. He still says he did."'];
          const seat=()=>({cat:pick(CITIZENS),dish:pick(DIDS),pat:rnd(9,14)});
          let opts;
          function start(v,o){
            opts=o;view=v;S={phase:'closed',t:3.5,loyal:60,under:0,caught:0,chips:0,seats:[seat(),seat(),seat()],hold:false,feed:0,left:30,over:false};
            applyBg(view,'bg_the_eye');
            view.innerHTML=header('The Eye','<span class="pill" id="chips">🐟 0</span>')+
              `<div class="strip" style="color:var(--ink)"><div class="line"><span id="lab"></span><span id="clock"></span></div><div class="meter"><i id="bar"></i></div></div>
               <div class="play"><div class="wall" id="wall"><div class="poster" id="poster"></div>
                 <svg class="eye" viewBox="0 0 150 74"><path d="M5 37Q75 -18 145 37Q75 92 5 37Z" fill="#FAF3E6" stroke="#4A3728" stroke-width="4"/><circle cx="75" cy="37" r="21" fill="#C84B31"/><ellipse cx="75" cy="37" rx="5" ry="17" fill="#2B2420"/><path id="lid" fill="#8A817A" stroke="#4A3728" stroke-width="4"/></svg>
                 <b id="state"></b></div>
                 <div class="seats" id="seats"></div>
                 <p class="hint">Feed each cat what it asks for before its bar runs out.</p>
                 <div class="row" style="flex:none">${DIDS.map(d=>`<button class="grow" data-d="${d}" style="padding:6px 2px">${DISHES[d].emoji} ${SHORT[d]}</button>`).join('')}</div>
                 <div class="stray"><img src="${CAT_IMG_MAP.ghost}" alt="stray"><div class="grow"><b>Unregistered stray</b><br><span style="font-size:12px">At the back door · <span id="under"></span></span><div class="meter"><i id="feed" style="background:#F2CC8F"></i></div></div></div>
                 <button id="slip" style="flex:none;min-height:58px"></button></div>`;
            $$('[data-d]',view).forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();serve(b.dataset.d);}));
            $('#slip',view).onclick=()=>{if(S.over)return;if(S.under>=3)return toast('It has told you everything.');S.hold=!S.hold;sfx('pop');};
            paintSeats();
            intro('The Eye',['Keep your cats fed.','Tap to sneak the stray a fish. Tap again before the eye opens.'],()=>{stop=loop(tick);});
          }
          function serve(d){
            if(S.over)return;
            const s=S.seats.find(x=>x.dish===d);
            if(!s){S.loyal=clamp(S.loyal-3,0,100);sfx('bonk');return toast('No one asked for that. Waste is noted.');}
            S.loyal=clamp(S.loyal+4,0,100);S.chips=Math.min(100,S.chips+8);Object.assign(s,seat());sfx('ding');paintSeats();
          }
          function paintSeats(){$('#seats',view).innerHTML=S.seats.map((s,i)=>`<div><img src="${CAT_IMG_MAP[s.cat]}" alt="">${DISHES[s.dish].emoji}<div class="meter"><i id="p${i}"></i></div></div>`).join('');}
          function caught(){
            S.hold=false;S.feed=0;S.caught++;S.loyal=clamp(S.loyal-25,0,100);S.chips=Math.max(0,S.chips-30);sfx('knock');buzz([80,50,80]);
            $('#wall',view).style.background='#C84B31';setTimeout(()=>{const w=$('#wall',view);if(w)w.style.background='';},700);
            toast('CITIZEN, WE SAW. Fine: 30 chips.');S.phase='open';S.t=2;
          }
          function finish(title,text){
            S.over=true;S.hold=false;
            modal(`<h2>${title}</h2><div class="paper" style="text-align:left"><h3>THE DAILY PURR</h3>${text}</div><button class="go" data-close>Back to the house</button>`,()=>opts.done({caught:S.caught,fed:S.under,chips:S.chips,loyal:S.loyal}));
          }
          function tick(dt){
            if(S.over)return;
            S.t-=dt;S.left-=dt;
            if(S.t<=0){
              if(S.phase==='closed'){S.phase='waking';S.t=.9;sfx('pop');buzz(30);}
              else if(S.phase==='waking'){S.phase='open';S.t=rnd(1.4,3);}
              else{S.phase='closed';S.t=rnd(2.2,4.5);}
            }
            if(S.hold&&S.phase==='open')caught();
            if(S.hold&&S.under<3){S.feed+=dt/1.7;if(S.feed>=1){S.feed=0;S.under++;S.hold=false;sfx('ding');modal(`<h2>🐾 The stray whispers</h2><p><i>${NOTES[S.under-1]}</i></p><p style="font-size:12px">This goes in a memory book, and the stray leaves you something.</p><button data-close>Hide the note</button>`);}}
            S.seats.forEach((s,i)=>{s.pat-=dt;if(s.pat<=0){S.loyal=clamp(S.loyal-6,0,100);toast('A cat filed a complaint.');Object.assign(s,seat());paintSeats();}
              const p=$(`#p${i}`,view);if(p)p.style.width=clamp(s.pat/14*100,0,100)+'%';});
            const shut=S.phase==='closed'?1:S.phase==='waking'?.55:0;
            $('#lid',view).setAttribute('d',shut?`M5 37Q75 -18 145 37Q75 ${-18+110*shut} 5 37Z`:'M5 37Q75 -18 145 37Q75 -18 5 37Z');
            $('#state',view).textContent=S.phase==='closed'?'The eye is shut':S.phase==='waking'?'⚠️ It is opening':'👁️ WATCHING';
            $('#poster',view).textContent=S.under>=2?'THE FISH BELONGS TO ALL':S.loyal<30?'WE ARE WORRIED ABOUT YOU':S.loyal>80?'MODEL CITIZEN. SMILE.':'BIG WHISKER IS WATCHING';
            $('#lab',view).textContent=`Compliance ${Math.round(S.loyal)}% · under 40 looks suspicious`;
            $('#bar',view).style.width=S.loyal+'%';$('#bar',view).style.background=S.loyal<30?'#C84B31':'#7FC4A0';
            $('#clock',view).textContent=`shift ends ${Math.ceil(Math.max(0,S.left))}s`;
            $('#chips',view).textContent=`🐟 ${S.chips}`;
            $('#under',view).textContent=`trust ${S.under}/3`;
            $('#feed',view).style.width=S.feed*100+'%';
            $('#slip',view).classList.toggle('warn',S.hold);$('#slip',view).textContent=S.hold?'🖐️ TAP to pull your paw back':'✋ TAP to slip it a fish';
            if(S.loyal<=0)finish('Mandatory Nap Camp',`<p>You have volunteered for a restful week in a very small box. A replacement owner, who looks exactly the same, arrives Monday.</p>`);
            else if(S.left<=0)finish('The eye moves on',`<p>Compliance ${Math.round(S.loyal)}%. ${opts.paid?'Ration credit is once a day.':`Ration credit 🐟 ${S.chips}.`}</p><p>${S.under>=3?'Officials report that there are no strays, and there never were. A paw print has appeared on your door.':S.under?'A faint smell of fish was reported at a back door in Sector 9. Inquiries continue.':S.loyal>80?'Exemplary household awarded a certificate. The certificate is also watching.':'Nothing happened today. You will remember it that way.'}</p>`);
          }
          return {start,stop:()=>{stop&&stop();clearBg(view);},NOTES,debug:()=>({S})};
        })();
        // The Knock: nothing is labelled. Find what the notice bans and tap it under the floor.
        GAMES.knock=(()=>{
          const I='#4A3728';
          const g=(d,f,extra='')=>`<path d="${d}" fill="${f}" stroke="${I}" stroke-width="2" stroke-linejoin="round" ${extra}/>`;
          const c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${I}" stroke-width="2"/>`;
          const ln=(d,col=I,w=1.6)=>`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
          const yarn=f=>c(0,0,13,f)+ln('M-10 -6Q0 2 10 -8M-12 2Q0 8 12 0M-4 -12Q-8 0 2 12M8 10Q16 16 20 10');
          const mug=f=>g('M-9 -10H9V9Q0 13 -9 9Z',f)+ln('M9 -5Q17 -2 9 4',I,2.4)+ln('M-3 -14q4 -4 0 -8','#fff');
          const book=(f,t)=>g('M-9 -17H9V17H-9Z',f)+ln('M-5 -10H5M-5 -5H5M-5 0H2',t)+ln('M-9 11H9');
          const sock=f=>g('M-7 -14H5V2L13 8Q14 15 5 14L-7 5Z',f)+ln('M-7 -9H5','#fff',2);
          // [art, tags, x, y, hidden under]
          const ITEMS={
            radio:[g('M-18 -11H18V13H-18Z','#9AA9B5')+c(-7,1,7,'#4A3728')+ln('M4 -4H13M4 1H13M4 6H13')+ln('M10 -11L18 -23',I,2),['sound'],42,77],
            greenbook:[book('#6FA27A','#F4ECD0'),['words'],90,72],
            clock:[c(0,0,15,'#FFFDF9')+ln('M0 -9V0L7 4'),[],132,75],
            bowl:[c(0,1,16,'#CFE8F4')+g('M-7 2Q0 -6 7 2Q0 9 -7 2Z','#F2994A')+g('M7 2L12 -3V7Z','#F2994A')+ln('M-10 -14H10',I,3),['fish'],180,73],
            redbook:[book('#C2383B','#FBE3DC'),['red','words'],34,143],
            mugwhite:[mug('#F4F1EA'),[],72,150],
            bell:[g('M-12 8Q-11 -12 0 -12Q11 -12 12 8Z','#E8B93C')+c(0,11,4,'#8A6A1F')+c(0,-14,3,'#E8B93C'),['sound'],116,149],
            calendar:[g('M-14 -15H14V15H-14Z','#FFFDF9')+g('M-14 -15H14V-7H-14Z','#8D99AE')+ln('M-9 -1h3m3 0h3m3 0h3M-9 5h3m3 0h3m3 0h3M-9 10h3m3 0h3'),['words'],162,130],
            fishframe:[g('M-24 -18H24V18H-24Z','#C89B6E')+g('M-18 -12H18V12H-18Z','#DCEBF7')+g('M-11 0Q0 -10 9 0Q0 10 -11 0Z','#8AA7C2')+g('M9 0L15 -6V6Z','#8AA7C2'),['fish'],226,58],
            harmonica:[g('M-17 -6H17V6H-17Z','#C9CED3')+ln('M-11 -3v6M-5 -3v6M1 -3v6M7 -3v6M13 -3v6'),['sound'],306,158,'curtain'],
            mugred:[mug('#C2383B'),['red'],246,221],
            apple:[g('M0 -8Q14 -16 14 2Q12 16 0 12Q-12 16 -14 2Q-14 -16 0 -8Z','#D2363B')+ln('M0 -8Q0 -15 5 -18'),['red'],282,219],
            candle:[g('M-5 -8H5V13H-5Z','#F4ECD0')+g('M0 -20Q7 -12 0 -9Q-7 -12 0 -20Z','#F2B84B'),[],315,219],
            lamp:[g('M-13 -6L-7 -20H7L13 -6Z','#F2CC8F')+ln('M0 -6V16M-9 16H9',I,3),[],216,184],
            yarnblue:[yarn('#7FA8D9'),[],38,252],
            mouse:[g('M-15 6Q-14 -9 3 -8Q14 -6 17 6Z','#B9B4AE')+c(3,-8,5,'#E7B8B8')+c(10,1,1.5,I)+ln('M-15 6Q-24 4 -22 -6'),[],52,300],
            paper:[g('M-20 -14H20V14H-20Z','#E9E4D6')+ln('M-15 -8H15',I,3)+ln('M-15 -1H-2M2 -1H15M-15 4H-2M2 4H15M-15 9H-2M2 9H15'),['words'],146,255],
            letter:[g('M-17 -11H17V11H-17Z','#FFFDF9')+ln('M-17 -11L0 3L17 -11')+ln('M-11 6h9'),['words'],232,268],
            yarnred:[yarn('#CF3F45'),['red'],298,296],
            plush:[g('M-17 0Q-3 -16 11 0Q-3 16 -17 0Z','#9FD0C4')+g('M11 0L21 -9V9Z','#9FD0C4')+c(-9,-2,2,I)+ln('M-2 -6q5 6 0 12'),['fish'],138,328,'rug'],
            record:[c(0,0,18,'#2E2A2A')+c(0,0,6,'#E8B93C')+c(0,0,1.5,I),['sound'],208,322,'rug'],
            tin:[g('M-16 -5Q0 -12 16 -5V7Q0 14 -16 7Z','#B8BEC4')+g('M-7 1Q0 -5 6 1Q0 6 -7 1Z','#F58A5B')+g('M6 1L10 -3V5Z','#F58A5B'),['fish'],40,372,'cushion'],
            sockred:[sock('#C2383B'),['red'],82,370,'cushion'],
            sockgrey:[sock('#9B958F'),[],292,370],
            ball:[c(0,0,11,'#8E7CC3')+ln('M-10 -3Q0 4 10 -3','#fff',2),[],248,378]};
          const GIFTS={leaf:['🍂 dried leaf',g('M0 -15Q16 -4 0 15Q-16 -4 0 -15Z','#A87B45')+ln('M0 -12V19')],feather:['🪶 grey feather',g('M-12 14Q-10 -14 14 -16Q10 8 -8 12Z','#B7B9C4')+ln('M-15 17L9 -11')],
            button:['🔘 bent button',c(0,0,11,'#6E8B74')+c(-3,-2,1.8,I)+c(4,2,1.8,I)],drawing:['✏️ paw drawing',g('M-13 -15H13V15H-13Z','#F1E9D2')+c(0,4,5,'#4A3728')+c(-6,-4,2.4,'#4A3728')+c(0,-7,2.4,'#4A3728')+c(6,-4,2.4,'#4A3728')]};
          const GIFT_SPOTS=[[190,146],[318,384],[118,214],[280,262],[66,212],[196,232]];
          const RULES={sound:'Anything that makes a sound',red:'Anything red',words:'Anything with writing on it',fish:'Anything to do with fish'};
          let S,view,stop,opts;
          function start(v,o){
            opts=o;view=v;applyBg(view,'bg_the_knock');
            const rules=Object.keys(RULES).sort(()=>Math.random()-.5).slice(0,o.suspicion>=50?3:2);
            const time=Math.round(30-o.suspicion/8);
            S={rules,left:time,total:time,phase:'read',hidden:[],wrong:0};
            const gifts=o.gifts.filter((k,i,a)=>a.indexOf(k)===i);
            const banned=id=>ITEMS[id][1].some(t=>rules.includes(t));
            S.targets=[...Object.keys(ITEMS).filter(banned),...gifts];
            view.innerHTML=header('The Knock','<span class="pill" id="count"></span>')+
              `<div class="strip" style="color:var(--ink)"><div class="line"><span id="lab">Find and tap</span><span id="clock"></span></div><div class="meter"><i id="bar"></i></div></div>
               <div class="play"><div class="kroom">${room(gifts)}</div><p class="hint" id="hint">Tap banned things. Check under everything.</p><div class="row" style="flex:none"><button class="grow" id="peek">📄 Peek (costs 3s)</button><button class="grow go" id="done">✔ I am done</button></div></div>`;
            const notice=()=>S.rules.map(r=>RULES[r]).join('<br>')+(gifts.length?'<br>Anything you were given today':'');
            $$('.kroom [data-id]',view).forEach(el=>el.addEventListener('pointerdown',e=>{e.preventDefault();tap(el);}));
            $$('.kroom [data-cover]',view).forEach(el=>el.addEventListener('pointerdown',e=>{e.preventDefault();if(S.phase!=='hide')return;el.classList.add('open');sfx('pop');}));
            $('#peek',view).onclick=()=>{if(S.phase!=='hide')return;S.left-=3;toast(notice().replace(/<br>/g,' · '));};
            $('#done',view).onclick=()=>{if(S.phase==='hide')inspect();};
            count();
            modal(`<p><b>MINISTRY NOTICE</b></p><div class="cast">NOW BANNED</div><p style="font-size:17px">${notice()}</p><p>Junior Inspector Toner is on the stairs, mostly. You have ${time} seconds.</p><button class="warn" data-close>Start hiding</button>`,()=>{S.phase='hide';stop=loop(tick);});
          }
          function room(gifts){
            const item=(id,art,x,y)=>`<g transform="translate(${x} ${y})"><g data-id="${id}" class="kit"><circle r="21" fill="transparent"/>${art}</g></g>`;
            const under=name=>Object.entries(ITEMS).filter(([,v])=>(v[4]||null)===name).map(([id,v])=>item(id,v[0],v[2],v[3])).join('');
            return `<svg viewBox="0 0 340 404" preserveAspectRatio="xMidYMid meet">
              <rect width="340" height="204" fill="#B9AB9B"/><rect y="204" width="340" height="200" fill="#8C6E55"/>${ln('M0 248H340M0 298H340M0 352H340','#7A5E48',1.5)}
              <rect x="14" y="92" width="186" height="8" rx="3" fill="#6E5340"/><rect x="14" y="164" width="140" height="8" rx="3" fill="#6E5340"/>
              <rect x="264" y="40" width="68" height="136" fill="#54606B" stroke="${I}" stroke-width="4"/>${ln('M298 40V176M264 108H332',I,3)}
              <rect x="232" y="234" width="104" height="9" rx="3" fill="#6E5340"/>${ln('M244 243V272M324 243V272','#6E5340',6)}
              ${g('M166 192H194L190 214H170Z','#B5654A')}${ln('M180 192Q166 168 158 172M180 192Q184 160 196 162M180 192Q196 180 204 186','#4E7A4B',6)}
      
              <rect x="128" y="380" width="84" height="20" rx="3" fill="#5A4233" stroke="#F2CC8F" stroke-width="2" stroke-dasharray="6 4"/>
              ${under(null)}${gifts.map((k,i)=>item(k,GIFTS[k][1],...GIFT_SPOTS[i])).join('')}
              ${under('curtain')}<g data-cover class="cover curtain">${g('M278 34H336Q326 110 338 182H280Q290 110 278 34Z','#7E8F6A')}${ln('M296 40Q290 110 298 178M316 40Q310 110 318 178')}</g>
              ${under('rug')}<g data-cover class="cover flap"><ellipse cx="170" cy="322" rx="86" ry="40" fill="#A9605A" stroke="${I}" stroke-width="2"/><ellipse cx="170" cy="322" rx="66" ry="28" fill="none" stroke="#F2CC8F" stroke-width="3" stroke-dasharray="7 6"/></g>
              ${under('cushion')}<g data-cover class="cover cush">${g('M14 356Q62 336 108 356Q120 374 106 392Q62 402 16 392Q4 374 14 356Z','#D98B7C')}${c(62,374,4,'#8E4E49')}</g>
            </svg>`;
          }
          const count=()=>{const n=S.hidden.length;$('#count',view).textContent=`🫳 ${n} hidden`;};
          function tap(el){
            if(S.phase!=='hide')return;const id=el.dataset.id;if(S.hidden.includes(id))return;
            if(!S.targets.includes(id)){S.left-=2;S.wrong++;sfx('bonk');el.classList.add('shake');setTimeout(()=>el.classList.remove('shake'),400);return toast('That is allowed. Lost 2 seconds.');}
            S.hidden.push(id);sfx('pop');buzz(12);
            const m=el.parentNode.transform.baseVal[0].matrix;
            el.style.transform=`translate(${170-m.e}px,${390-m.f}px) scale(.2)`;el.style.opacity=0;el.style.pointerEvents='none';count();
          }
          function inspect(){
            S.phase='inspect';sfx('knock');buzz([100,120,100]);$('#hint',view).textContent='KNOCK. KNOCK. *sniff sniff*';$('.kroom',view).insertAdjacentHTML('beforeend','<div class="inspector"><img src="'+CAT_IMG_MAP.toner+'" alt="Inspector"><b>sniff sniff</b></div>');$('#clock',view).textContent='inside';
            const left=S.targets.filter(k=>!S.hidden.includes(k));
            setTimeout(()=>{
              if(!view.isConnected)return;$$('.cover',view).forEach(x=>x.classList.add('open'));left.forEach(k=>view.querySelector(`[data-id="${k}"]`).classList.add('found'));
              setTimeout(()=>{if(view.isConnected)verdict(left);},left.length?1800:600);
            },1100);
          }
          function verdict(left){
            const name=k=>GIFTS[k]?GIFTS[k][0]:'';const lost=left.filter(k=>GIFTS[k]);
            modal(left.length?`<h2>Contraband found</h2><p>The inspector sat on, then took, ${left.length} thing${left.length>1?'s':''}.</p>${lost.length?`<p>Including your ${lost.map(name).join(', ')}.</p>`:''}<p>A note is added to your file.</p><button class="go" data-close>Go to sleep</button>`
              :`<h2>All is compliant</h2><p>The inspector sniffs, falls asleep, and leaves. Under the floor, something is still yours.</p>${opts.paid?'':'<p><b>Model household bonus: 🐟 40</b></p>'}<button class="go" data-close>Go to sleep</button>`,()=>opts.done({left:left.length,lost}));
          }
          function tick(dt){
            if(S.phase!=='hide')return;S.left-=dt;
            $('#clock',view).textContent=`knock in ${Math.ceil(Math.max(0,S.left))}s`;$('#bar',view).style.width=clamp(S.left/S.total*100,0,100)+'%';$('#bar',view).style.background=S.left<7?'#C84B31':'#F2CC8F';
            if(S.targets.every(k=>S.hidden.includes(k))){S.left=Math.min(S.left,.6);}
            if(S.left<=0)inspect();
          }
          return {start,stop:()=>{stop&&stop();if(S)S.phase='gone';clearBg(view);},GIFTS,debug:()=>({S,ITEMS})};
        })();

        // ---------- what carries over between days ----------
        const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
        function data() {
          const D = state.dark && typeof state.dark === 'object' ? state.dark : (state.dark = {});
          if (typeof D.day !== 'number') D.day = 0;
          if (typeof D.suspicion !== 'number') D.suspicion = 10;
          if (!Array.isArray(D.gifts)) D.gifts = [];
          if (!D.paid) D.paid = {};
          return D;
        }
        const paidToday = game => data().paid[game] === today();
        // Each game pays once a real day; playing again is just for fun.
        function pay(game, chips) {
          if (chips <= 0 || paidToday(game)) return 0;
          data().paid[game] = today(); state.chips += chips;
          return chips;
        }
        const sus = n => {
          const D = data();
          let delta = Number(n) || 0;
          if (delta > 0 && window.ECON) {
            const m = ECON.modifier().susMult;
            const b = ECON.bonuses().susMult;
            const mult = (Number.isFinite(m) ? m : 1) * (Number.isFinite(b) ? b : 1);
            delta = Math.round(delta * Math.max(0, mult));
          }
          D.suspicion = clamp(Math.round(D.suspicion + delta), 0, 100);
          return D.suspicion;
        };
        function setSuspicion(v) {
          const D = data();
          D.suspicion = clamp(Math.round(Number(v) || 0), 0, 100);
          return D.suspicion;
        }
        const give = k => { const D = data(); if (!D.gifts.includes(k)) D.gifts.push(k); };
        const giftName = k => GAMES.knock.GIFTS[k][0];
        // What the stray says goes into a house cat's memory book.
        function remember(fed) {
          const home = getHouseCats().filter(id => state.unlocked.includes(id));
          const cats = home.length ? home : state.unlocked;
          if (!cats.length) return;
          for (let i = 0; i < fed; i++) CH.note(cats[i % cats.length], 'stray-' + i, 'The stray’s whisper', `A stray at the back door said: ${GAMES.eye.NOTES[i]}`, null);
        }
        const RESULT = {
          desk(r) {
            const got = pay('desk', Math.max(0, r.pay));
            sus(r.mercy * 10 + r.caught * 10);
            if (r.mercy) give('leaf');
            if (window.ECON && typeof ECON.onDarkResult === 'function') ECON.onDarkResult('desk', r);
            if (window.CH && typeof CH.onMinigameReward === 'function') CH.onMinigameReward('desk', r);
            return (r.mercy ? `A grateful cat left you a ${giftName('leaf')}.` : 'You followed every rule. Nobody thanked you.') + (got ? ` +${got} 🐟` : '');
          },
          eye(r) {
            const got = pay('eye', r.chips);
            sus((r.caught ? r.caught * 20 : -5) + (r.loyal < 40 ? 15 : 0));
            const gifts = ['feather', 'button', 'drawing'].slice(0, r.fed);
            gifts.forEach(give);
            remember(r.fed);
            if (window.ECON && typeof ECON.onDarkResult === 'function') ECON.onDarkResult('eye', r);
            if (window.CH && typeof CH.onMinigameReward === 'function') CH.onMinigameReward('eye', r);
            return (gifts.length ? `The stray left you: ${gifts.map(giftName).join(', ')}.` : 'The stray went hungry.') + (got ? ` +${got} 🐟` : '');
          },
          knock(r) {
            const D = data();
            let got = 0;
            if (r.left) { sus(r.left * 6); D.gifts = D.gifts.filter(k => !r.lost.includes(k)); }
            else { sus(-30); got = pay('knock', KNOCK_PAY); }
            D.day++;
            if (window.ECON && typeof ECON.onDarkResult === 'function') ECON.onDarkResult('knock', r);
            if (window.CH && typeof CH.onMinigameReward === 'function') CH.onMinigameReward('knock', r);
            return (r.left ? `The inspector found ${r.left} thing${r.left > 1 ? 's' : ''}.` : 'The inspector found nothing.') + (got ? ` +${got} 🐟` : '');
          },
        };

        // ---------- opening and leaving ----------
        function close() {
          if (current) { current.stop(); current = null; }
          if (host) { host.remove(); host = null; root = null; }
          paused = false;
        }
        function open(id) {
          close();
          const D = data();
          CH.leaveHouse();
          state.cookingOpen = true;   // the shift, the factory and the house wait while you play
          host = document.createElement('div');
          host.id = 'darkHost';
          host.style.cssText = 'position:absolute;inset:0;z-index:96';
          document.getElementById('frame').appendChild(host);
          root = host.attachShadow({ mode: 'open' });
          root.innerHTML = `<style>${MEW_CSS} .app{padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom)}</style><div class="app"><div class="view"></div><div class="toast"></div></div>`;
          const view = $('.view');
          view.addEventListener('click', e => { if (e.target.closest('[data-home]')) leave(); });
          current = GAMES[id];
          current.start(view, {
            day: D.day, suspicion: D.suspicion, gifts: [...D.gifts], paid: paidToday(id),
            done: r => { const line = RESULT[id](r); leave(); saveState(); showToast(line); },
          });
        }
        function leave() { close(); state.cookingOpen = false; saveState(); renderScreen(); }

        // The three doors on the house screen, with the suspicion meter and keepsakes beside them.
        const GAME_DOORS = [['desk', '📋', 'Ration Desk'], ['eye', '📺', 'The Eye'], ['knock', '🚪', 'The Knock']];
        function houseButton() {
          ensureAuditStyle();
          const audit = data().suspicion >= 65, left = GAME_DOORS.filter(([id]) => !paidToday(id)).length;
          return `<button type="button" id="nightBtn" class="${audit ? 'audit' : ''}" onclick="DARK.night()"><span>${audit ? '🚨' : '🌙'}</span>Night${left ? `<i class="nbadge">${left}</i>` : ''}</button>`;
        }
        function night() {
          const D = data(), audit = D.suspicion >= 65;
          const shelf = (window.ECON && typeof ECON.shelfIcons === 'function' && ECON.shelfIcons()) || '';
          document.getElementById('modalBg').classList.add('open');
          document.getElementById('modalContent').innerHTML = `
            <div class="sheet-head"><strong>🌙 After dark</strong><button type="button" onclick="closeCooking()" aria-label="Close">✕</button></div>
            <div class="sus ${audit ? 'audit' : ''}"><span>${audit ? '🚨 Audit' : '👁️ Suspicion'}</span><span class="need-bar"><span class="need-fill" style="width:${D.suspicion}%"></span></span><b>${D.suspicion}%</b></div>
            <div class="doors">${GAME_DOORS.map(([id, icon, name]) => `<button type="button" onclick="closeCooking();DARK.open('${id}')"><span>${icon}</span><b>${name}</b><small>${paidToday(id) ? '✓ Done' : '🐟 today'}</small></button>`).join('')}</div>
            <div class="ch-econ-strip">
              <button type="button" onclick="ECON.openPaper()">📰 Paper</button>
              <button type="button" onclick="ECON.openShelf()">🏺 Shelf${shelf ? ' ' + shelf : ''}</button>
              <button type="button" onclick="ECON.openBlackMarket()">🕶️ Alley</button>
            </div>`;
        }

        return { open, close, leave, houseButton, night, data, setSuspicion, debug: () => ({ root, current }) };
      })();

      // === UNDERGROUND ECONOMY, KEEPSAKE SHELF & THE DAILY PURR ===
      // Shares main page #modalBg/#modalContent with zero changes to main.css.
      window.ECON = (() => {
        const PAPER_REROLL_COST = 40;
        const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
        const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };
        const round3 = v => Math.round((Number(v) || 0) * 1000) / 1000;
        const num = (v, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);

        const MOD_DEFAULTS = {
          powerDelta: 0,
          speedMult: 1,
          artisanMult: 1,
          tamagoMult: 1,
          tamagoQuotaBonus: 0,
          patienceMult: 1,
          marketMult: 1,
          susMult: 1,
        };

        const MODIFIERS = [
          {
            id: 'brownout',
            icon: '🕯️',
            name: 'Rolling Sector Brownout',
            desc: '-2 Factory Power, +30% Manual Artisan tips',
            powerDelta: -2,
            artisanMult: 1.3,
          },
          {
            id: 'tamago_craze',
            icon: '🍳',
            name: 'Politburo Tamago Craze',
            desc: '1.5× Tamago payout, +10% quota on Tamago',
            tamagoMult: 1.5,
            tamagoQuotaBonus: 0.1,
          },
          {
            id: 'relaxed_audit',
            icon: '💤',
            name: 'Wellness Nap Decree',
            desc: '-25% seated cat patience drain',
            patienceMult: 0.75,
          },
          {
            id: 'overclock_surge',
            icon: '⚡',
            name: 'Five-Year Belt Surge',
            desc: '+3 Factory Power, +20% Maker speed',
            powerDelta: 3,
            speedMult: 1.2,
          },
          {
            id: 'alley_discount',
            icon: '🌫️',
            name: 'Foggy Alley Night',
            desc: '25% off Black Market prices, -20% Suspicion gain',
            marketMult: 0.75,
            susMult: 0.8,
          },
        ];

        // All 4 DARK keepsakes + all 12 CH keepsakes
        const KEEPSAKES = [
          { id: 'leaf',         source: 'dark', icon: '🍂', name: 'Dried Leaf',     rarity: 'C', buff: '-10% Suspicion gain',               fx: { susMult: 0.9 } },
          { id: 'feather',      source: 'dark', icon: '🪶', name: 'Grey Feather',   rarity: 'A', buff: '+6% Patience',                      fx: { patienceBonus: 0.06 } },
          { id: 'button',       source: 'dark', icon: '🔘', name: 'Bent Button',    rarity: 'A', buff: '-10% Suspicion gain',               fx: { susMult: 0.9 } },
          { id: 'drawing',      source: 'dark', icon: '✏️', name: 'Paw Drawing',    rarity: 'S', buff: '-18% Suspicion, +8% Fancy pay',     fx: { susMult: 0.82, fancyPayMult: 0.08 } },

          { id: 'keep_cap',     source: 'ch',   icon: '🔘', name: 'Bottle Cap',     rarity: 'C', buff: '+2% Fish-Chip tips',                fx: { chipBonus: 0.02 } },
          { id: 'keep_sock',    source: 'ch',   icon: '🧦', name: 'Single Sock',    rarity: 'C', buff: '-6% House need decay',              fx: { decayMult: 0.94 } },
          { id: 'keep_clip',    source: 'ch',   icon: '📎', name: 'Red Paperclip',  rarity: 'C', buff: '+1⚡ Factory Power',                fx: { powerBonus: 1 } },
          { id: 'keep_leaf',    source: 'ch',   icon: '🍂', name: 'Crunchy Leaf',   rarity: 'C', buff: '+4% Patience',                      fx: { patienceBonus: 0.04 } },
          { id: 'keep_feather', source: 'ch',   icon: '🪶', name: 'Lucky Feather',  rarity: 'C', buff: '+10% Nap recovery',                 fx: { napMult: 0.1 } },
          { id: 'keep_dice',    source: 'ch',   icon: '🎲', name: 'Tiny Die',       rarity: 'C', buff: '+4% Fish-Chip tips',                fx: { chipBonus: 0.04 } },
          { id: 'keep_bell',    source: 'ch',   icon: '🔔', name: 'Brass Bell',     rarity: 'A', buff: '+8% Patience',                      fx: { patienceBonus: 0.08 } },
          { id: 'keep_shell',   source: 'ch',   icon: '🐚', name: 'Sea Shell',      rarity: 'A', buff: '+10% Fancy pay',                    fx: { fancyPayMult: 0.1 } },
          { id: 'keep_ribbon',  source: 'ch',   icon: '🎀', name: 'Silk Ribbon',    rarity: 'A', buff: '-12% House need decay',             fx: { decayMult: 0.88 } },
          { id: 'keep_key',     source: 'ch',   icon: '🗝️', name: 'Mystery Key',    rarity: 'A', buff: '-12% Suspicion, +1⚡ Power',        fx: { susMult: 0.88, powerBonus: 1 } },
          { id: 'keep_medal',   source: 'ch',   icon: '🏅', name: 'Nap Medal',      rarity: 'S', buff: '+25% Nap recovery, -15% decay',     fx: { napMult: 0.25, decayMult: 0.85 } },
          { id: 'keep_gem',     source: 'ch',   icon: '💎', name: 'Window Gem',     rarity: 'S', buff: '+15% Fancy pay, +8% tips',          fx: { fancyPayMult: 0.15, chipBonus: 0.08 } },
        ];
        const KEEP_MAP = Object.fromEntries(KEEPSAKES.map(k => [k.id, k]));
        const RANK_STYLE = {
          C: { label: 'Citizen',   bg: '#EFE6D5', tag: '#D9A773' },
          A: { label: 'Officer',   bg: '#DCEEE4', tag: '#7FC4A0' },
          S: { label: 'Politburo', bg: '#FFF1C2', tag: '#F2C14E' },
        };

        const MARKET_ITEMS = [
          { id: 'uni_pack',        icon: '🦔', name: 'Smuggled Sea Urchin ×3',        price: 45,  desc: 'Adds +3 Uni directly to Pantry (ignores stock cap).' },
          { id: 'mod_prod',        icon: '🌀', name: 'Illicit Yield Module',          price: 90,  desc: '+1 Yield Module for your Factory Makers.' },
          { id: 'mod_eco',         icon: '🔋', name: 'Bootleg Eco Module',            price: 80,  desc: '+1 Eco Module (half power) for a Factory Maker.' },
          { id: 'power_tap',       icon: '⚡', name: 'Alley Power Tap +3⚡',          price: 110, desc: 'Permanently splices +3 Factory Power.', maxPerDay: 2 },
          { id: 'furn_cubicle',    icon: '📦', name: 'Unregistered Cardboard Cubicle', price: 75, desc: 'One-time contraband desk box for your sanctuary.', oneTime: true },
          { id: 'furn_poster_vip', icon: '🖼️', name: 'Vintage Big Whisker Frame',     price: 65, desc: 'One-time gilded collector frame for your decor stash.', oneTime: true },
          { id: 'shred_file',      icon: '🗂️', name: 'Bribe the Shredder Intern',     price: 45, desc: 'Misplaces your dossier (-20% Suspicion).', maxPerDay: 1 },
        ];
        const MARKET_MAP = Object.fromEntries(MARKET_ITEMS.map(it => [it.id, it]));

        const freshStats = () => ({
          served: 0,
          perfects: 0,
          wasted: 0,
          strayFed: 0,
          factorySent: 0,
          yeets: 0,
          inspectionsCleared: 0,
          mercy: 0,
        });

        function ownsKeep(id) {
          const item = KEEP_MAP[id];
          if (!item) return false;
          if (item.source === 'dark') {
            return Boolean(window.DARK && DARK.data().gifts.includes(id));
          }
          return Boolean(window.CH && Array.isArray(CH.data().keeps) && CH.data().keeps.includes(id));
        }

        function data() {
          const E = state.econ && typeof state.econ === 'object' ? state.econ : (state.econ = {});
          const t = today();
          if (!Array.isArray(E.shelf)) E.shelf = [];
          if (!E.marketBoughtDay || typeof E.marketBoughtDay !== 'object') E.marketBoughtDay = {};
          if (!Array.isArray(E.headlines)) E.headlines = [];
          if (typeof E.editionReadDay !== 'number' || !Number.isFinite(E.editionReadDay)) E.editionReadDay = 0;
          if (typeof E.bribeDay !== 'number' || !Number.isFinite(E.bribeDay)) E.bribeDay = 0;
          if (typeof E.paperRerolls !== 'number' || !Number.isFinite(E.paperRerolls)) E.paperRerolls = 0;
          if (!E.stats || typeof E.stats !== 'object') {
            E.stats = freshStats();
          } else {
            const def = freshStats();
            for (const k in def) if (typeof E.stats[k] !== 'number' || !Number.isFinite(E.stats[k])) E.stats[k] = 0;
          }
          if (E.day !== t) {
            const prevMod = E.modifierId;
            E.day = t;
            E.stats = freshStats();
            E.headlines = [];
            E.paperRerolls = 0;
            E.marketBoughtDay = {};
            const candidates = MODIFIERS.filter(m => m.id !== prevMod);
            E.modifierId = candidates[Math.abs(t) % candidates.length].id;
          }
          if (!MODIFIERS.some(m => m.id === E.modifierId)) {
            E.modifierId = MODIFIERS[Math.abs(t) % MODIFIERS.length].id;
          }
          const validShelf = [];
          for (const id of E.shelf) {
            if (KEEP_MAP[id] && ownsKeep(id) && !validShelf.includes(id) && validShelf.length < 3) {
              validShelf.push(id);
            }
          }
          E.shelf = validShelf;
          return E;
        }

        function modifier() {
          const E = data();
          const m = MODIFIERS.find(x => x.id === E.modifierId) || MODIFIERS[0];
          return { ...MOD_DEFAULTS, ...m };
        }

        function bonuses() {
          const E = data();
          const out = {
            susMult: 1,
            powerBonus: 0,
            fancyPayMult: 1,
            napMult: 1,
            chipBonus: 0,
            patienceBonus: 0,
            decayMult: 1,
          };
          for (const id of E.shelf) {
            const k = KEEP_MAP[id];
            if (!k || !k.fx) continue;
            const fx = k.fx;
            if (fx.susMult) out.susMult *= fx.susMult;
            if (fx.decayMult) out.decayMult *= fx.decayMult;
            if (fx.powerBonus) out.powerBonus += fx.powerBonus;
            if (fx.fancyPayMult) out.fancyPayMult += fx.fancyPayMult;
            if (fx.napMult) out.napMult += fx.napMult;
            if (fx.chipBonus) out.chipBonus += fx.chipBonus;
            if (fx.patienceBonus) out.patienceBonus += fx.patienceBonus;
          }
          for (const key in out) out[key] = round3(out[key]);
          return out;
        }

        function shelfIcons() {
          const E = data();
          return E.shelf.map(id => KEEP_MAP[id] ? KEEP_MAP[id].icon : '').join('');
        }

        function isInspectionActive() {
          return Boolean(window.DARK && DARK.data().suspicion >= 65);
        }

        function recordEvent(kind, val = 1) {
          const E = data();
          const n = Number(val);
          if (!kind || !Number.isFinite(n) || n === 0) return num(E.stats[kind], 0);
          E.stats[kind] = Math.max(0, num(E.stats[kind], 0) + n);
          return E.stats[kind];
        }

        function onDarkResult(id, r) {
          if (!r) return;
          if (id === 'desk' && r.mercy > 0) recordEvent('mercy', r.mercy);
          if (id === 'eye' && r.fed > 0) recordEvent('strayFed', r.fed);
          if (id === 'knock') {
            if (!r.left) recordEvent('inspectionsCleared', 1);
            else recordEvent('inspectionsFailed', 1);
          }
        }

        function onPlateServed(info) {
          const { quality } = info || {};
          recordEvent('served', 1);
          if (quality === 'Perfect') recordEvent('perfects', 1);
          const res = { chipDelta: 0, quotaDelta: 0, susDelta: 0, payMult: 1, msg: null };
          if (!isInspectionActive()) return res;
          if (quality === 'Fair' || quality === 'Bad') {
            res.chipDelta = -5;
            res.quotaDelta = -4;
            res.msg = '🚨 ENFORCER AUDIT FINE: -5 🐟, -4% Quota (Serve Good/Perfect!)';
          } else if (quality === 'Good' || quality === 'Perfect') {
            res.payMult = 1.35;
            res.susDelta = -6;
            const before = DARK.data().suspicion;
            const after = DARK.setSuspicion(before - 6);
            if (before >= 65 && after < 65) {
              recordEvent('inspectionsCleared', 1);
              res.msg = '✅ INSPECTION CLEARED! Big Whisker is appeased.';
            }
          }
          return res;
        }

        // ---------- Shared Modal Helpers ----------
        function showModal(html) {
          const bg = document.getElementById('modalBg');
          const content = document.getElementById('modalContent');
          if (!bg || !content) return false;
          state.cookingOpen = true;
          bg.classList.add('open');
          content.innerHTML = html;
          return true;
        }
        function closeModal() {
          if (typeof closeCooking === 'function') {
            closeCooking();
          } else {
            state.cookingOpen = false;
            const bg = document.getElementById('modalBg');
            if (bg) bg.classList.remove('open');
          }
          if (typeof renderScreen === 'function') renderScreen();
        }
        function navRow(active) {
          const btn = (id, label, fn) => {
            const on = active === id;
            return `<button type="button" onclick="${fn}" style="flex:1;min-height:36px;padding:4px 6px;font-size:11px;white-space:nowrap;background:${on ? 'var(--mustard)' : '#FFFDF9'}">${label}</button>`;
          };
          return `<div style="display:flex;gap:5px;margin-bottom:8px">
            ${btn('paper', '📰 Daily Purr', 'ECON.openPaper()')}
            ${btn('shelf', '🏆 Shelf', 'ECON.openShelf()')}
            ${btn('market', '🕶️ Alley', 'ECON.openBlackMarket()')}
          </div>`;
        }
        function banner(title, sub) {
          return `<div class="mama-banner" style="gap:8px">
            <div style="min-width:0"><strong style="display:block;font-size:15px;line-height:1.15">${title}</strong>${sub ? `<span style="display:block;font-size:10.5px;opacity:.75;font-family:monospace">${sub}</span>` : ''}</div>
            <button type="button" onclick="ECON.closeModal()" style="min-height:34px;padding:4px 10px;font-size:12px">ESC</button>
          </div>`;
        }

        // ---------- Displayable Keepsake Shelf ----------
        function toggleShelf(id) {
          if (!KEEP_MAP[id] || !ownsKeep(id)) {
            playSfx('bonk');
            return false;
          }
          const E = data();
          const idx = E.shelf.indexOf(id);
          if (idx >= 0) {
            E.shelf.splice(idx, 1);
            playSfx('flip');
          } else {
            if (E.shelf.length >= 3) {
              playSfx('bonk');
              showToast('Shelf holds 3 keepsakes! Unequip one first.');
              return false;
            }
            E.shelf.push(id);
            playSfx('ding');
          }
          saveState();
          openShelf();
          return true;
        }

        function formatBonuses(b) {
          const parts = [];
          if (b.susMult < 1) parts.push(`👁️ -${Math.round((1 - b.susMult) * 100)}% Suspicion`);
          if (b.powerBonus > 0) parts.push(`⚡ +${b.powerBonus} Power`);
          if (b.fancyPayMult > 1) parts.push(`💎 +${Math.round((b.fancyPayMult - 1) * 100)}% Fancy`);
          if (b.napMult > 1) parts.push(`💤 +${Math.round((b.napMult - 1) * 100)}% Nap`);
          if (b.chipBonus > 0) parts.push(`🐟 +${Math.round(b.chipBonus * 100)}% Tips`);
          if (b.patienceBonus > 0) parts.push(`⏳ +${Math.round(b.patienceBonus * 100)}% Patience`);
          if (b.decayMult < 1) parts.push(`🏠 -${Math.round((1 - b.decayMult) * 100)}% Decay`);
          return parts.length ? parts.join(' · ') : 'Equip up to 3 keepsakes for passive buffs.';
        }

        function openShelf() {
          const E = data();
          const D = window.DARK ? DARK.data() : { suspicion: 0 };
          const b = bonuses();
          const audit = D.suspicion >= 65;
          const ownedCount = KEEPSAKES.filter(k => ownsKeep(k.id)).length;
          const slotsHtml = [0, 1, 2].map(i => {
            const id = E.shelf[i];
            const k = id && KEEP_MAP[id];
            if (!k) {
              return `<div style="border:2px dashed rgba(74,55,40,.4);border-radius:12px;padding:8px 4px;text-align:center;font-size:10px;opacity:.65;background:rgba(255,253,249,.6)">Slot ${i + 1}<br>Empty</div>`;
            }
            const rs = RANK_STYLE[k.rarity] || RANK_STYLE.C;
            return `<button type="button" onclick="ECON.toggleShelf('${k.id}')" style="min-height:62px;padding:5px 3px;background:${rs.bg};border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:10px;line-height:1.1">
              <span style="font-size:20px">${k.icon}</span>
              <span style="font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%">${k.name}</span>
              <span style="font-size:8.5px;opacity:.75">Tap to remove</span>
            </button>`;
          }).join('');

          const locked = KEEPSAKES.filter(k => !ownsKeep(k.id)).map(k => {
            const rs = RANK_STYLE[k.rarity] || RANK_STYLE.C;
            return `<span class="keep-locked" title="${rs.label}" style="background:${rs.tag}">${k.source === 'dark' ? '🌙' : '🎰'}</span>`;
          }).join('');
          const cardsHtml = KEEPSAKES.filter(k => ownsKeep(k.id)).map(k => {
            const owned = ownsKeep(k.id);
            const on = E.shelf.includes(k.id);
            const rs = RANK_STYLE[k.rarity] || RANK_STYLE.C;
            return `<button type="button" ${owned ? `onclick="ECON.toggleShelf('${k.id}')"` : 'disabled'} style="width:100%;min-height:48px;display:flex;align-items:center;gap:8px;text-align:left;padding:6px 8px;margin-bottom:5px;background:${on ? 'var(--mint)' : owned ? '#FFFDF9' : '#E7DED0'};border-color:${on ? '#2E7D57' : 'var(--ink)'};opacity:${owned ? 1 : 0.62}">
              <span style="font-size:22px;flex:none;${owned ? '' : 'filter:grayscale(1) opacity(.55)'}">${k.icon}</span>
              <div style="flex:1;min-width:0">
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
                  <b style="font-size:12px">${owned ? k.name : 'Undiscovered'}</b>
                  <span style="font-size:8.5px;font-weight:900;padding:1px 4px;border-radius:5px;background:${rs.tag};border:1px solid var(--ink)">${rs.label}</span>
                  <span style="font-size:8.5px;opacity:.7">${k.source === 'dark' ? 'House After Dark' : 'Capsule'}</span>
                </div>
                <div style="font-size:10px;opacity:.85">${owned ? k.buff : (k.source === 'dark' ? 'Earn in Ration Desk or The Eye.' : 'Pull from Keepsakes capsule pool.')}</div>
              </div>
              <span class="pill" style="font-size:9.5px;padding:2px 5px;flex:none;background:${on ? '#FFFDF9' : 'var(--cream)'}">${on ? 'ON ✓' : owned ? 'Equip' : '🔒'}</span>
            </button>`;
          }).join('');

          showModal(`
            ${banner('🏆 KEEPSAKE SHELF', `Suspicion ${D.suspicion}%${audit ? ' · 🚨 AUDIT ACTIVE' : ''} · ${ownedCount}/${KEEPSAKES.length} found`)}
            ${navRow('shelf')}
            <div class="card" style="background:${audit ? '#FCE4DE' : '#FFFDF9'};border-color:${audit ? '#C84B31' : 'var(--ink)'};padding:8px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;font-size:11px;font-weight:900">
                <span>${audit ? '🚨 ENFORCER AUDIT ACTIVE' : `👁️ Ministry Suspicion: ${D.suspicion}%`}</span>
                <span style="font-family:monospace;font-size:10px">${E.shelf.length}/3 Active</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:6px">${slotsHtml}</div>
              <div style="font-size:10.5px;font-weight:800;color:#2E7D57;text-align:center">${formatBonuses(b)}</div>
              ${audit ? '<div style="margin-top:5px;font-size:10px;font-weight:800;color:#C84B31;text-align:center">Serve Good/Perfect sushi (+35% pay, -6% Sus) or visit the Alley to clear audit!</div>' : ''}
            </div>
            <div class="board" style="min-height:0;max-height:40vh;overflow-y:auto;padding:8px;justify-content:flex-start">${cardsHtml}${locked ? `<div class="keep-hint">Still hidden: 🌙 night games · 🎰 capsule</div><div class="keep-grid">${locked}</div>` : ''}</div>
            <button type="button" onclick="ECON.closeModal()" style="width:100%;margin-top:8px;background:var(--mint)">DONE</button>
          `);
        }

        // ---------- Black Market Alley ----------
        function isMarketUnlocked() {
          const D = window.DARK ? DARK.data() : { suspicion: 10, day: 0 };
          const E = data();
          return D.suspicion < 55 || E.stats.strayFed > 0 || D.day >= 1;
        }
        function marketPrice(base) {
          const mult = modifier().marketMult;
          return Math.max(1, Math.round(base * (Number.isFinite(mult) ? mult : 1)));
        }
        function marketItemStatus(it) {
          const E = data();
          if (it.oneTime) {
            const owned = Array.isArray(state.ownedDecor) && state.ownedDecor.includes(it.id);
            return { blocked: owned, tag: owned ? 'Owned ✓' : '' };
          }
          if (it.id === 'shred_file') {
            const done = E.bribeDay === today() || num(E.marketBoughtDay[it.id], 0) >= 1;
            return { blocked: done, tag: done ? '1/1 today' : '0/1 today' };
          }
          if (it.maxPerDay) {
            const used = num(E.marketBoughtDay[it.id], 0);
            return { blocked: used >= it.maxPerDay, tag: `${used}/${it.maxPerDay} today` };
          }
          return { blocked: false, tag: '' };
        }

        function buyMarket(id) {
          const it = MARKET_MAP[id];
          if (!it || !isMarketUnlocked()) {
            playSfx('bonk');
            return false;
          }
          const status = marketItemStatus(it);
          if (status.blocked) {
            playSfx('bonk');
            showToast(it.oneTime ? 'Already acquired!' : 'Daily limit reached — check back tomorrow!');
            return false;
          }
          const price = marketPrice(it.price);
          if (state.chips < price) {
            playSfx('bonk');
            showToast(`Need ${price} 🐟 for ${it.name}!`);
            return false;
          }
          const E = data();
          state.chips = Math.max(0, state.chips - price);
          if (id === 'uni_pack') {
            if (!state.stock || typeof state.stock !== 'object') state.stock = {};
            state.stock.uni = Math.max(0, num(state.stock.uni, 0) + 3);
            if (typeof updateStockUI === 'function') updateStockUI();
            showToast('🦔 Contraband acquired: +3 Sea Urchin (Uni)!');
          } else if (id === 'mod_prod') {
            const F = FAC.get();
            F.mods.prod = num(F.mods.prod, 0) + 1;
            showToast('🌀 +1 Yield Module stashed in Factory!');
          } else if (id === 'mod_eco') {
            const F = FAC.get();
            F.mods.eco = num(F.mods.eco, 0) + 1;
            showToast('🔋 +1 Eco Module stashed in Factory!');
          } else if (id === 'power_tap') {
            const F = FAC.get();
            F.power = num(F.power, 12) + 3;
            showToast('⚡ Alley Power Tap spliced: +3 Factory Power!');
          } else if (id === 'furn_cubicle') {
            if (!Array.isArray(state.ownedDecor)) state.ownedDecor = [];
            if (!Array.isArray(state.placedFurn)) state.placedFurn = [];
            if (!state.ownedDecor.includes('furn_cubicle')) state.ownedDecor.push('furn_cubicle');
            if (!state.placedFurn.includes('furn_cubicle')) state.placedFurn.push('furn_cubicle');
            showToast('📦 Unregistered Cardboard Cubicle delivered!');
          } else if (id === 'furn_poster_vip') {
            if (!Array.isArray(state.ownedDecor)) state.ownedDecor = [];
            if (!state.ownedDecor.includes('furn_poster_vip')) state.ownedDecor.push('furn_poster_vip');
            showToast('🖼️ Vintage Big Whisker Frame added to decor!');
          } else if (id === 'shred_file') {
            E.bribeDay = today();
            if (window.DARK) DARK.setSuspicion(DARK.data().suspicion - 20);
            showToast('🗂️ Intern bribed! Suspicion -20%.');
          }
          E.marketBoughtDay[id] = num(E.marketBoughtDay[id], 0) + 1;
          playSfx('ding');
          saveState();
          if (typeof updateHud === 'function') updateHud();
          openBlackMarket();
          return true;
        }

        function openBlackMarket() {
          const D = window.DARK ? DARK.data() : { suspicion: 10, day: 0 };
          const mod = modifier();
          const unlocked = isMarketUnlocked();
          const discountTag = mod.marketMult < 1 ? ` · 🌫️ ${Math.round((1 - mod.marketMult) * 100)}% OFF` : '';

          if (!unlocked) {
            showModal(`
              ${banner('🕶️ BLACK MARKET ALLEY', `Suspicion ${D.suspicion}% · Door bolted`)}
              ${navRow('market')}
              <div class="board" style="min-height:180px;text-align:center;gap:8px;background:#3A342F;color:#FAF3E6">
                <div style="font-size:38px">🚪🔒</div>
                <b style="font-size:15px;color:#F2CC8F">The alley shutter is closed.</b>
                <p style="font-size:12px;margin:0;line-height:1.45;opacity:.92">Too many whiskers are watching Sector 9 right now.<br>Unlock the Black Market by doing <b>any one</b> of these:</p>
                <div style="background:rgba(250,243,230,.12);border:1.5px dashed rgba(250,243,230,.45);border-radius:10px;padding:8px;font-size:11.5px;text-align:left;line-height:1.5">
                  • Lower Suspicion below 55% (now ${D.suspicion}%)<br>
                  • Feed the stray at <b>The Eye</b><br>
                  • Finish Day 1 at <b>The Knock</b> (now Day ${D.day + 1})
                </div>
              </div>
              <button type="button" onclick="ECON.closeModal()" style="width:100%;margin-top:8px">UNDERSTOOD</button>
            `);
            return;
          }

          const rows = MARKET_ITEMS.map(it => {
            const st = marketItemStatus(it);
            const price = marketPrice(it.price);
            const canBuy = !st.blocked && state.chips >= price;
            const discounted = price < it.price;
            return `<div class="card" style="display:flex;align-items:center;gap:8px;padding:8px;margin-bottom:6px;background:${st.blocked ? '#E5DDD0' : '#FFFDF9'}">
              <span style="font-size:24px;flex:none">${it.icon}</span>
              <div style="flex:1;min-width:0">
                <div style="font-size:12px;font-weight:900;line-height:1.2">${it.name}${st.tag ? ` <span style="font-size:9px;font-family:monospace;opacity:.7">(${st.tag})</span>` : ''}</div>
                <div style="font-size:10px;opacity:.8;line-height:1.25;margin-top:2px">${it.desc}</div>
              </div>
              <button type="button" ${st.blocked ? 'disabled' : `onclick="ECON.buyMarket('${it.id}')"`} style="flex:none;min-height:40px;padding:4px 9px;font-size:11.5px;white-space:nowrap;background:${st.blocked ? '#D5CEC2' : canBuy ? 'var(--mustard)' : '#EFE6D5'}">
                ${st.blocked ? 'Sold' : `${discounted ? `<s style="opacity:.55;font-size:9.5px">${it.price}</s> ` : ''}🐟 ${price}`}
              </button>
            </div>`;
          }).join('');

          showModal(`
            ${banner('🕶️ BLACK MARKET ALLEY', `Wallet: 🐟 ${state.chips}${discountTag}`)}
            ${navRow('market')}
            <div class="board" style="min-height:0;max-height:54vh;overflow-y:auto;padding:8px;justify-content:flex-start;background:#3A342F">${rows}</div>
            <div style="font-size:10px;text-align:center;opacity:.75;margin-top:5px">No receipts. No Ministry stamp. Suspicion: ${D.suspicion}%</div>
            <button type="button" onclick="ECON.closeModal()" style="width:100%;margin-top:7px;background:var(--mint)">SLIP BACK INSIDE</button>
          `);
        }

        // ---------- Reactive "The Daily Purr" Newspaper ----------
        function buildHeadlines(E, mod) {
          const s = E.stats;
          const D = window.DARK ? DARK.data() : { suspicion: 10, day: 0 };
          const seed = Math.abs(E.day * 7 + E.paperRerolls * 13);
          const pickAlt = arr => arr[seed % arr.length];
          const lines = [];

          if (D.suspicion >= 65) {
            lines.push(`🚨 AUDIT ALERT: Big Whisker Eyes Sector 9 (${D.suspicion}% Suspicion)`);
          }
          if (s.strayFed > 0) {
            lines.push(pickAlt([
              `BACK-DOOR WHISPERS: ${s.strayFed} Unregistered Fish Scent${s.strayFed === 1 ? '' : 's'} Noted`,
              `MINISTRY DENIAL: "There Are No Strays. Stop Checking Behind the Chute."`,
            ]));
          }
          if (s.mercy > 0) {
            lines.push(pickAlt([
              `RATION DESK SOFTY: ${s.mercy} Unauthorized Act${s.mercy === 1 ? '' : 's'} of Mercy Recorded`,
              `QUEUE GOSSIP: Paper-Bagged Regular Spotted Leaving Full`,
            ]));
          }
          if (s.inspectionsCleared > 0) {
            lines.push(`MODEL HOUSEHOLD: ${s.inspectionsCleared} Enforcer Audit${s.inspectionsCleared === 1 ? '' : 's'} Cleared Cleanly`);
          }
          if (num(s.inspectionsFailed, 0) > 0) {
            lines.push(`CONTRABAND BLUNDER: Inspector Toner Confiscates Suspicious Goods`);
          }
          if (s.wasted > 0) {
            lines.push(`WASTE TRIBUNAL: ${s.wasted} Overflow Citation${s.wasted === 1 ? '' : 's'} Issued in Kitchen`);
          }
          if (s.factorySent >= 5) {
            lines.push(`BELT SURPLUS: ${s.factorySent} Factory Plates Roll Past Sector Quota`);
          } else if (s.factorySent > 0) {
            lines.push(`AUTOMATION DESK: Chute Outputs ${s.factorySent} Suspiciously Uniform Plates`);
          }
          if (s.perfects >= 2) {
            lines.push(`ARTISAN ENVY: ${s.perfects} "Suspiciously Perfect" Cuts Shake Union`);
          }
          if (s.yeets > 0) {
            lines.push(`LOW-FLYING LOAF: ${s.yeets} Citizen${s.yeets === 1 ? '' : 's'} Launched Indoors`);
          }

          const filler = [
            `DECREE: ${mod.name.toUpperCase()} IN EFFECT UNTIL MIDNIGHT`,
            'LOCAL CAT STILL CLAIMS IT FITS IN STANDARD BOX',
            'SUNBEAM REALLOCATION TALKS END IN COLLECTIVE NAP',
            'COMMISSAR INK DENIES EATING TUESDAY COMPLIANCE FORM',
            'EDITORIAL: MORE SALMON, FEWER QUESTIONS',
            'WEATHER: LIGHT FOG, 100% CHANCE OF CONVEYOR DRIFT',
          ];
          let fi = seed;
          while (lines.length < 3) {
            const cand = filler[fi % filler.length];
            if (!lines.includes(cand)) lines.push(cand);
            fi++;
          }
          return lines.slice(0, 3);
        }

        function dailyPaper() {
          const E = data();
          const mod = modifier();
          if (!Array.isArray(E.headlines) || !E.headlines.length) {
            E.headlines = buildHeadlines(E, mod);
          }
          return {
            day: E.day,
            edition: E.paperRerolls + 1,
            modifier: mod,
            headlines: [...E.headlines],
            stats: { ...E.stats },
            rerolls: E.paperRerolls,
          };
        }

        function rerollPaper() {
          if (state.chips < PAPER_REROLL_COST) {
            playSfx('bonk');
            showToast(`Need ${PAPER_REROLL_COST} 🐟 to print a new edition!`);
            return false;
          }
          const E = data();
          state.chips = Math.max(0, state.chips - PAPER_REROLL_COST);
          const others = MODIFIERS.filter(m => m.id !== E.modifierId);
          E.modifierId = others[Math.floor(Math.random() * others.length)].id;
          E.paperRerolls++;
          E.headlines = buildHeadlines(E, modifier());
          saveState();
          if (typeof updateHud === 'function') updateHud();
          playSfx('flip');
          showToast(`📰 Extra! ${modifier().name}!`);
          openPaper();
          return true;
        }

        function openPaper() {
          const E = data();
          E.editionReadDay = today();
          E.headlines = buildHeadlines(E, modifier());
          const p = dailyPaper();
          const D = window.DARK ? DARK.data() : { day: 0, suspicion: 10 };
          saveState();

          const statChips = [
            ['🍣', 'Served', p.stats.served],
            ['⭐', 'Perfect', p.stats.perfects],
            ['🏭', 'Factory', p.stats.factorySent],
            ['🐾', 'Strays', p.stats.strayFed],
            ['🚀', 'Yeets', p.stats.yeets],
            ['⚠️', 'Waste', p.stats.wasted],
            ['📋', 'Mercy', p.stats.mercy],
            ['✅', 'Cleared', p.stats.inspectionsCleared],
          ].map(([em, label, v]) => `<div style="background:#FFFDF9;border:1.5px solid var(--ink);border-radius:8px;padding:3px 2px;text-align:center;font-family:monospace;font-size:9.5px;line-height:1.15"><b>${em} ${v}</b><div style="opacity:.7;font-size:8.5px">${label}</div></div>`).join('');

          const canReroll = state.chips >= PAPER_REROLL_COST;
          showModal(`
            ${banner('📰 THE DAILY PURR', `Sector 9 Broadsheet · Day ${D.day + 1} · Ed. #${p.edition}`)}
            ${navRow('paper')}
            <div style="background:#F1E9D2;border:2.5px solid var(--ink);border-radius:12px;padding:10px;color:var(--ink);font-family:Georgia,'Times New Roman',serif;box-shadow:inset 0 0 18px rgba(74,55,40,.12)">
              <div style="border-bottom:2px solid var(--ink);padding-bottom:4px;margin-bottom:7px;display:flex;justify-content:space-between;align-items:baseline;font-family:monospace;font-size:9.5px;font-weight:900">
                <span>ALL THE FISH FIT TO PRINT</span>
                <span>SUS: ${D.suspicion}%</span>
              </div>
              <div style="background:#FFF4C2;border:2px solid var(--ink);border-radius:10px;padding:7px 9px;margin-bottom:8px;font-family:inherit">
                <div style="font-size:10px;font-family:monospace;font-weight:900;color:#9A6300;letter-spacing:.3px">TODAY'S SECTOR DECREE</div>
                <div style="font-size:13.5px;font-weight:900;margin-top:1px">${p.modifier.icon} ${p.modifier.name}</div>
                <div style="font-size:11px;font-weight:700;margin-top:2px">${p.modifier.desc}</div>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px">
                ${p.headlines.map((h, i) => `<div style="border-bottom:${i < p.headlines.length - 1 ? '1px dashed rgba(74,55,40,.4)' : 'none'};padding-bottom:${i < p.headlines.length - 1 ? 5 : 0}px;font-size:${i === 0 ? 12.5 : 11}px;font-weight:${i === 0 ? 900 : 700};line-height:1.25">${i === 0 ? '★ ' : '• '}${h}</div>`).join('')}
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px">${statChips}</div>
            </div>
            <div style="display:flex;gap:6px;margin-top:8px">
              <button type="button" onclick="ECON.rerollPaper()" ${canReroll ? '' : 'disabled'} style="flex:1;min-height:42px;font-size:11.5px;background:${canReroll ? 'var(--mustard)' : '#E5DDD0'}">🔄 Print New Edition (${PAPER_REROLL_COST} 🐟)</button>
              <button type="button" onclick="ECON.closeModal()" style="flex:none;min-height:42px;padding:0 14px;background:var(--mint)">READ ✓</button>
            </div>
          `);
        }

        function maybeAutoShowPaper() {
          if (typeof state === 'undefined' || !state || !state.oriented || state.cookingOpen) return false;
          if (document.getElementById('darkHost') || document.querySelector('.ch-full') || document.querySelector('.ch-veil')) return false;
          const E = data();
          if (E.editionReadDay === today() || !state.dishesServed) return false;
          openPaper();
          return true;
        }

        return {
          data,
          modifier,
          bonuses,
          shelfIcons,
          isInspectionActive,
          isMarketUnlocked,
          onPlateServed,
          onDarkResult,
          recordEvent,
          openShelf,
          toggleShelf,
          openBlackMarket,
          buyMarket,
          dailyPaper,
          openPaper,
          rerollPaper,
          maybeAutoShowPaper,
          closeModal,
          KEEPSAKES,
          MODIFIERS,
          MARKET_ITEMS,
        };
      })();
