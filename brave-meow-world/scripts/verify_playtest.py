#!/usr/bin/env python3
"""Headless Chrome/Edge end-to-end verifier for brave-meow-world/playtest.html."""
import json
import os
import re
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLAYTEST_HTML = os.path.join(ROOT, "playtest.html")

BROWSER_CANDIDATES = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
]

TEST_SCRIPT = r"""
<script>
(async function () {
  const results = { pass: [], fail: [], errors: [], info: {} };
  const origErr = console.error;
  console.error = function (...args) {
    results.errors.push('console.error: ' + args.map(String).join(' '));
    origErr && origErr.apply(console, args);
  };
  window.addEventListener('error', e => results.errors.push('onerror: ' + (e.message || e)));
  window.addEventListener('unhandledrejection', e => results.errors.push('rejection: ' + (e.reason || e)));

  function check(name, cond, detail) {
    if (cond) results.pass.push(name);
    else results.fail.push(name + (detail ? ' :: ' + detail : ''));
  }

  try {
    // 1. Globals & Assets
    check('globals_exist', !!(window.CH && window.FAC && window.DARK && window.ECON && window.rigSVG && window.BMW_ASSETS && window.rigHasToyScene),
      JSON.stringify({ CH: !!window.CH, FAC: !!window.FAC, DARK: !!window.DARK, ECON: !!window.ECON, rigSVG: !!window.rigSVG, BMW_ASSETS: !!window.BMW_ASSETS, rigHasToyScene: !!window.rigHasToyScene }));

    const assetKeys = Object.keys(window.BMW_ASSETS || {});
    results.info.assetCount = assetKeys.length;
    results.info.generatedPoses = assetKeys.filter(k => k.startsWith('pose_'));
    results.info.generatedDishes = assetKeys.filter(k => k.startsWith('dish_'));

    // Ensure unlocked cats for testing (clear starter roll's house map so ensureHouses populates house_1)
    state.unlocked = ['mochi', 'ink', 'yuzu', 'albus', 'nori', 'matcha', 'biscuit', 'soot', 'ramsay', 'overlord'];
    state.catHouseMap = {};
    state.oriented = true;
    state.chips = 500;
    seatOwnedCats();
    ensureHouses();

    // 1b. 16-cat Roster & Legacy Save Migration
    const removedIds = ['pip', 'miso', 'kaviar', 'empress'];
    check('roster_exact_16_cats', Array.isArray(CATS) && CATS.length === 16, 'len=' + CATS.length);
    check('roster_no_removed_cats', removedIds.every(id => !CATS.some(c => c.id === id) && !CAT_IMG_MAP[id]));
    const legacy = {
      unlocked: ['mochi', 'pip', 'empress', 'ink'],
      catHouseMap: { mochi: 'h1', pip: 'h1', empress: 'h1' },
      catNames: { pip: 'OldPip', mochi: 'Boss' },
      seats: [{ catId: 'pip', craving: 'salmon' }, { catId: 'empress', craving: 'tuna' }],
      ch: {
        cur: 'pip',
        cats: { pip: { xp: 10 }, mochi: { xp: 20 } },
        stars: { pip: 2, empress: 3, furn_box: 4, keep_cap: 2, mochi: 1 },
        shiny: { pip: true, furn_box: true },
        mem: [{ cat: 'pip', title: 'Old' }, { cat: 'mochi', partner: 'empress', title: 'Gone' }, { cat: 'mochi', title: 'Keep' }],
      },
      fac: { nodes: [{ id: 'm1', type: 'maker', staffCat: 'empress', napCat: 'pip' }] },
    };
    sanitizeRemovedCats(legacy);
    check('migrate_strips_removed_cats_keeps_furn',
      legacy.unlocked.join(',') === 'mochi,ink' &&
      !('pip' in legacy.catHouseMap) &&
      !('pip' in legacy.ch.cats) &&
      !('pip' in legacy.ch.stars) && !('empress' in legacy.ch.stars) &&
      legacy.ch.stars.furn_box === 4 && legacy.ch.stars.keep_cap === 2 &&
      legacy.ch.mem.length === 1 && legacy.ch.mem[0].title === 'Keep' &&
      legacy.ch.cur === 'mochi' &&
      legacy.fac.nodes[0].staffCat === null && legacy.fac.nodes[0].napCat === null,
      JSON.stringify(legacy));

    // 2. Rigged animations across ALL 8 base cats + all 16 RIG_CATS
    rigInit(Object.assign({}, CAT_IMG_MAP, CAT_POSE_ART));
    const defsEl = document.getElementById('rg-defs');
    check('rg_defs_present', !!defsEl);

    const baseCats = ['mochi', 'ink', 'yuzu', 'albus', 'nori', 'matcha', 'biscuit', 'soot'];
    const allRigCats = Object.keys(window.RIG_CATS || {});
    const reqStates = ['idle', 'eating', 'box', 'server', 'mitten', 'laser', 'drone', 'petted', 'grumpy', 'asleep', 'squish', 'play', 'hide', 'zoom'];
    let missingRef = null, badSvg = null;
    for (const cid of allRigCats) {
      for (const st of reqStates) {
        const html = rigSVG(cid, st, 132);
        if (!html || !html.startsWith('<svg') || html.includes('undefined') || html.includes('NaN')) {
          badSvg = `${cid}/${st}`;
          break;
        }
        const refs = [...html.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
        for (const r of refs) {
          if (!document.getElementById(r)) {
            missingRef = `${cid}/${st} -> #${r}`;
            break;
          }
        }
        if (missingRef) break;
      }
      if (badSvg || missingRef) break;
    }
    check('rig_all_16_cats_all_14_states_valid', !badSvg, badSvg);
    check('rig_all_svg_refs_resolved', !missingRef, missingRef);
    check('base_8_in_rig_cats', baseCats.every(c => !!RIG_CATS[c]));

    // Check personality-locked expressions & bespoke assets
    const inkPet = rigSVG('ink', 'petted', 132);
    const inkEat = rigSVG('ink', 'eating', 132);
    const albusIdle = rigSVG('albus', 'idle', 132);
    const albusSquish = rigSVG('albus', 'squish', 132);
    const albusHeld = rigSVG('albus', 'held', 132);
    const matchaLaser = rigSVG('matcha', 'laser', 132);
    const noriBox = rigSVG('nori', 'box', 132);
    const noriServer = rigSVG('nori', 'server', 132);
    const yuzuBox = rigSVG('yuzu', 'box', 132);
    const mochiMitten = rigSVG('mochi', 'mitten', 132);
    check('ink_dead_eye_in_theme', inkPet.includes('ink') && inkEat.includes('rgimg-pose_ink_eat') && !inkPet.includes('undefined'));
    check('albus_derp_in_theme', albusIdle.includes('albus') && albusSquish.includes('rgimg-act_squish') && !albusIdle.includes('undefined'));
    check('albus_squish_crown_framing', albusSquish.includes('scale(0.76)') && albusSquish.includes('#FFD34E') && albusHeld.includes('scale(0.76)'));
    check('pose_matcha_laser_wired', matchaLaser.includes('rgimg-pose_matcha_laser'));
    check('pose_nori_box_wired', noriBox.includes('rgimg-pose_nori_box'));
    check('reused_nori_server_wired', noriServer.includes('rgimg-act_server_loaf_v5'));
    check('reused_yuzu_box_wired', yuzuBox.includes('rgimg-act_box_butt_v5'));
    check('reused_mochi_mitten_wired', mochiMitten.includes('rgimg-act_mitten_pet_v5'));

    // Check every generated asset on disk is embedded and wired
    const expectedGen = window.__EXPECTED_GEN__ || [];
    const missingGen = expectedGen.filter(k => !(window.BMW_ASSETS && typeof window.BMW_ASSETS[k] === 'string' && window.BMW_ASSETS[k].length > 50));
    check('all_generated_assets_embedded', missingGen.length === 0, 'missing=' + missingGen.join(','));
    const suffixToState = { eat: 'eating', box: 'box', server: 'server', zoom: 'zoom', pet: 'petted', laser: 'laser', mitten: 'mitten', drone: 'drone', squish: 'squish' };
    for (const k of expectedGen) {
      if (k.startsWith('pose_')) {
        const parts = k.split('_');
        const cid = parts[1];
        const st = suffixToState[parts[2]];
        if (cid && st) {
          const rendered = rigSVG(cid, st, 132);
          check('pose_wired_' + k, rendered.includes('rgimg-' + k), rendered.slice(0, 120));
        }
      }
    }

    // 3. Upgraded dishes & toy_laser_v5
    for (const dk of ['salmon_double', 'tamago_double', 'tuna_double', 'politburo_deluxe', 'uni']) {
      const h = pixelDishSVG(dk === 'uni' ? 'uni' : 'salmon', 34, dk);
      check('dish_art_' + dk, h.includes('data:image/') && !h.includes('undefined'));
    }
    const laserHtml = pixelToySVG('furn_laser', 40);
    check('furn_laser_painted_v5', laserHtml.includes('<img') && laserHtml.includes('data:image/'), laserHtml.slice(0, 80));

    // 4. Underground Economy (ECON)
    const paper = ECON.dailyPaper();
    check('econ_daily_paper', !!(paper && paper.modifier && Array.isArray(paper.headlines) && paper.headlines.length >= 2));
    const mod = ECON.modifier();
    check('econ_modifier_numeric', typeof mod.powerDelta === 'number' && typeof mod.speedMult === 'number' && !Number.isNaN(mod.speedMult));
    const bon = ECON.bonuses();
    check('econ_bonuses_numeric', typeof bon.powerBonus === 'number' && typeof bon.susMult === 'number' && !Number.isNaN(bon.decayMult));

    // Keepsake Shelf
    DARK.data().gifts = ['leaf', 'feather', 'button', 'drawing'];
    ECON.openShelf();
    ECON.toggleShelf('leaf');
    ECON.toggleShelf('feather');
    ECON.toggleShelf('button');
    check('econ_shelf_max_3', ECON.data().shelf.length === 3);
    check('econ_shelf_bonus_active', ECON.bonuses().powerBonus > 0 || ECON.bonuses().fancyPayMult > 1 || ECON.bonuses().susMult < 1 || ECON.bonuses().chipBonus > 0, JSON.stringify(ECON.bonuses()));
    closeCooking();

    // Black Market
    DARK.setSuspicion(20);
    ECON.openBlackMarket();
    const uniBefore = state.stock.uni || 0;
    ECON.buyMarket('uni_pack');
    check('econ_black_market_uni_pack', (state.stock.uni || 0) === uniBefore + 3, 'uni=' + state.stock.uni);
    closeCooking();

    // Inspection Shift
    DARK.setSuspicion(70);
    check('econ_inspection_active_at_70', ECON.isInspectionActive() === true);
    const fineRes = ECON.onPlateServed({ dishId: 'salmon', quality: 'Fair' });
    check('econ_inspection_fines_fair', fineRes.chipDelta < 0 && fineRes.quotaDelta < 0, JSON.stringify(fineRes));
    const goodRes = ECON.onPlateServed({ dishId: 'salmon', quality: 'Perfect' });
    check('econ_inspection_rewards_perfect_and_drops_sus', goodRes.payMult > 1.2 && DARK.data().suspicion === 64,
      JSON.stringify(goodRes) + ' sus=' + DARK.data().suspicion);
    check('econ_inspection_cleared_below_65', ECON.isInspectionActive() === false);

    // 5. Belt Factory: Double-Belt Salmon + Staff Assignment + Away Fast-Forward
    const F = FAC.get();
    F.edges = [];
    F.nodes = F.nodes.filter(n => n.type === 'dock');
    const maker = { id: 'm_test', type: 'maker', c: 1, r: 3, speed: 2, prog: 0, staffCat: 'ramsay' };
    F.nodes.push(maker);
    F.edges.push({ id: 'et1', from: 'd_rice', to: 'm_test', item: 'rice', cells: [[0, 1], [0, 2], [0, 3]], end: [1, 3] });
    F.edges.push({ id: 'et2', from: 'd_salmon', to: 'm_test', item: 'salmon', cells: [[1, 1], [1, 2]], end: [1, 3] });
    F.edges.push({ id: 'et3', from: 'd_salmon', to: 'm_test', item: 'salmon', cells: [[2, 1], [2, 2], [2, 3]], end: [1, 3] });
    F.edges.push({ id: 'et4', from: 'm_test', to: 'hatch', item: 'salmon', cells: [[1, 4], [1, 5]], end: [1, 6] });
    const flow = FAC.compute();
    check('fac_double_salmon_positive_rate', flow.node['m_test'] && flow.node['m_test'].rate > 0, JSON.stringify(flow.node['m_test']));
    check('fac_staff_count_1', FAC.staffCount() === 1 && FAC.workingCats().includes('ramsay'));

    const chipsBeforeAway = state.chips;
    const awayRes = FAC.applyAwayProgress(600);
    check('fac_away_progress_awards_chips', !!(awayRes && awayRes.plates > 0 && state.chips > chipsBeforeAway),
      JSON.stringify(awayRes));
    closeCooking();

    // Render Factory view cleanly
    state.mode = 'landscape';
    state.landscapeTab = 'factory';
    renderScreen();
    const facBoard = document.getElementById('facHost')?.shadowRoot?.querySelector('.fboard');
    check('fac_render_shadow_dom', !!facBoard);
    if (expectedGen.includes('fac_maker') && facBoard) {
      const makerCell = facBoard.querySelector('[data-k="1,3"] .fn');
      check('fac_maker_sprite_rendered', !!(makerCell && makerCell.style.backgroundImage && makerCell.style.backgroundImage.includes('data:image/')), makerCell ? makerCell.style.backgroundImage.slice(0, 60) : 'missing');
    }

    // Render Sushi Shift with Inspection active & Uni in pantry
    DARK.setSuspicion(72);
    state.landscapeTab = 'shift';
    renderScreen();
    updateShiftLiveDOM();
    const frameEl = document.getElementById('frame');
    const modPill = document.getElementById('dailyModPill');
    const insAlert = document.getElementById('inspectAlert');
    check('shift_daily_mod_pill', !!modPill);
    check('shift_inspect_alert_visible', !!insAlert && insAlert.style.display !== 'none');
    check('shift_uni_in_pantry', !!document.getElementById('pbtn-uni'));
    if (frameEl && modPill) {
      const fr = frameEl.getBoundingClientRect();
      const mr = modPill.getBoundingClientRect();
      results.info.shiftModPill = { frameRight: Math.round(fr.right), pillRight: Math.round(mr.right), pillW: Math.round(mr.width) };
      check('shift_mod_pill_no_overflow', mr.right <= fr.right + 4, `pillRight=${mr.right} frameRight=${fr.right}`);
    }

    // 6. Cat House: Duo Chemistry + Alternate Backdrops + Energy + 390px overflow check
    state.mode = 'portrait';
    state.subTab = 'house';
    state.equipped.paint = 'paint_curfew';
    renderScreen();
    // Paper, Shelf and Alley live in the After dark sheet.
    DARK.night();
    const econStrip = document.querySelector('.ch-econ-strip');
    const curfewRoom = document.querySelector('.ch-room');
    check('house_render_curfew', !!curfewRoom && !!econStrip);
    if (expectedGen.includes('bg_house_curfew') && curfewRoom) {
      check('house_curfew_bg_applied', (curfewRoom.style.backgroundImage || curfewRoom.style.background || '').includes('data:image/'));
    }
    if (frameEl && econStrip) {
      const fr = frameEl.getBoundingClientRect();
      const er = econStrip.getBoundingClientRect();
      results.info.houseEconStrip = { frameW: Math.round(fr.width), stripW: Math.round(er.width), stripScrollW: econStrip.scrollWidth };
      check('house_econ_strip_no_overflow', er.right <= fr.right + 4, `stripRight=${er.right} frameRight=${fr.right}`);
    }
    closeCooking();
    check('nav_five_tabs', document.querySelectorAll('#navBar [data-nav]').length === 5);
    // A cat that is using a toy is drawn with it, so the room's own copy is put away.
    state.placedFurn = ['furn_box', 'furn_server'];
    renderScreen();
    const toyCat = 'mochi';
    state.catHouseMap[toyCat] = state.activeHouseId;
    renderScreen();
    const shown = id => document.querySelector(`.ch-piece[data-id="${id}"]`).style.visibility !== 'hidden';
    check('toy_pieces_shown_when_idle', shown('furn_box') && shown('furn_server'));
    for (const [mood, piece] of [['box', 'furn_box'], ['server', 'furn_server']]) {
      CH.goToToy(toyCat, mood);
      document.getElementById('hsvg-' + toyCat).innerHTML = catSVG(CATS.find(c => c.id === toyCat), mood, 132);
      await new Promise(r => setTimeout(r, 0));
      check('toy_piece_hidden_' + mood, !shown(piece));
    }
    document.getElementById('hsvg-' + toyCat).innerHTML = catSVG(CATS.find(c => c.id === toyCat), 'happy', 132);
    await new Promise(r => setTimeout(r, 0));
    check('toy_pieces_back_after', shown('furn_box') && shown('furn_server'));
    state.equipped.paint = 'paint_penthouse';
    renderScreen();
    const penthouseRoom = document.querySelector('.ch-room');
    check('house_render_penthouse', !!penthouseRoom);
    if (expectedGen.includes('bg_house_penthouse') && penthouseRoom) {
      check('house_penthouse_bg_applied', (penthouseRoom.style.backgroundImage || penthouseRoom.style.background || '').includes('data:image/'));
    }

    const e0 = CH.energy('mochi');
    const e1 = CH.drainEnergy('mochi', 1);
    check('ch_energy_drain', typeof e0 === 'number' && e1 === Math.max(0, e0 - 1), `${e0} -> ${e1}`);

    const memBefore = CH.data().mem.length;
    CH.triggerDuo('mochi', 'ink');
    const duoMem = CH.data().mem.find(m => m.partner);
    check('ch_duo_memory_created', CH.data().mem.length > memBefore && !!duoMem, JSON.stringify(duoMem));
    if (duoMem) duoMem.framed = true;
    renderScreen();
    check('ch_duo_polaroid_rendered', !!document.querySelector('.ch-polaroid.duo'));

    // Open Ration Desk 2.0 / Eye / Knock cleanly
    const darkBgMap = { desk: 'bg_ration_desk', eye: 'bg_the_eye', knock: 'bg_the_knock' };
    for (const dk of ['desk', 'eye', 'knock']) {
      DARK.open(dk);
      const dv = document.getElementById('darkHost')?.shadowRoot?.querySelector('.view');
      check('dark_open_' + dk, !!dv);
      if (expectedGen.includes(darkBgMap[dk]) && dv) {
        check('dark_bg_' + dk, dv.classList.contains('dys-bg') && (dv.style.backgroundImage || '').includes('data:image/'));
      }
      if (dk === 'desk' && dv) {
        const dState = DARK.debug().current.debug().S;
        const permitEl = dv.querySelector('.permit');
        const askBtn = dv.querySelector('[data-ask]');
        const ledgerBtn = dv.querySelector('#ledgerBtn, [data-ledger]');
        const dr = dv.getBoundingClientRect();
        const pr = permitEl ? permitEl.getBoundingClientRect() : null;
        check('desk2_permit_rendered', !!permitEl && !!askBtn && !!ledgerBtn, JSON.stringify({ permit: !!permitEl, ask: !!askBtn, ledger: !!ledgerBtn }));
        check('desk2_queue_valid_with_violations', !!(dState && Array.isArray(dState.queue) && dState.queue.length >= 6 && dState.queue.every(v => Array.isArray(v.violations) && !removedIds.includes(v.cat))));
        if (pr) {
          results.info.deskPermit = { viewRight: Math.round(dr.right), permitRight: Math.round(pr.right), permitW: Math.round(pr.width) };
          check('desk2_permit_no_overflow', pr.right <= dr.right + 4, `permitRight=${pr.right} viewRight=${dr.right}`);
        }
        if (askBtn) askBtn.click();
        if (ledgerBtn) {
          ledgerBtn.click();
          check('desk2_ledger_drawer_opens', !!dv.querySelector('.desk-drawer'));
          const closeLedgerBtn = dv.querySelector('[data-ledger-close], .desk-drawer button');
          if (closeLedgerBtn) closeLedgerBtn.click();
        }
        const stampBtn = dv.querySelector('[data-s="1"]');
        if (stampBtn) stampBtn.click();
        check('desk2_stamp_marks_dom', !!dv.querySelector('.stamp'));
      }
      DARK.leave();
    }

    // 6b. House Bonding, Personality Axes, Chat, Snack & Rare Capsules
    const savedUnlocked = [...state.unlocked];
    const savedVouchers = state.vouchers;
    const savedChips = state.chips;
    state.unlocked = ['mochi'];
    state.ch.cats.mochi = Object.assign(state.ch.cats.mochi || {}, { xp: 0, bondRewards: {}, chatDay: 0, chatCount: 0, snackDay: 0, snackCount: 0 });
    const permLocked = CH.adoptionPermit();
    check('capsule_permit_locked_at_0xp', permLocked.ok === false && permLocked.need === 2, JSON.stringify(permLocked));
    state.mode = 'portrait';
    state.subTab = 'gacha';
    renderScreen();
    const buyBtn = document.getElementById('chBuy');
    check('capsule_buy_costs_450', !!(buyBtn && buyBtn.textContent.includes('450')), buyBtn ? buyBtn.textContent : 'missing');
    check('capsule_permit_card_shown', !!document.querySelector('.ch-permit'));

    // Unlock permit at Bond Lv.2 (xp >= 40)
    state.ch.cats.mochi.xp = 40;
    const permOk = CH.adoptionPermit();
    check('capsule_permit_unlocked_at_lv2', permOk.ok === true, JSON.stringify(permOk));

    // Bond Lv.3 milestone ticket reward (+1 voucher)
    state.vouchers = 0;
    state.ch.cats.mochi.xp = 58;
    CH.served('mochi', 'Perfect');
    check('bond_lv3_awards_ticket', CH.bondLevel('mochi') >= 3 && state.vouchers === 1 && !!state.ch.cats.mochi.bondRewards[3],
      JSON.stringify({ lv: CH.bondLevel('mochi'), vouchers: state.vouchers, br: state.ch.cats.mochi.bondRewards }));

    // Bond-scaled sumBuff
    const salmonBuff = sumBuff('salmon');
    check('bond_scales_sum_buff', salmonBuff > 0.25 && Math.abs(salmonBuff - 0.25 * CH.bondBuffMult('mochi')) < 0.005,
      `salmonBuff=${salmonBuff} mult=${CH.bondBuffMult('mochi')}`);

    // House Bond Bar layout check (390x844) + Chat + Snack
    state.unlocked = savedUnlocked;
    state.catHouseMap = {};
    ensureHouses();
    state.subTab = 'house';
    renderScreen();
    const bondBar = document.querySelector('#chBondBar, .ch-bond-bar');
    check('house_bond_bar_rendered', !!bondBar);
    if (frameEl && bondBar) {
      const fr = frameEl.getBoundingClientRect();
      const br = bondBar.getBoundingClientRect();
      results.info.houseBondBar = { frameW: Math.round(fr.width), barW: Math.round(br.width), scrollW: bondBar.scrollWidth, display: getComputedStyle(bondBar).display, htmlLen: bondBar.innerHTML.length, hereLen: getHouseCats().length };
      check('house_bond_bar_visible', br.width > 100, JSON.stringify(results.info.houseBondBar));
      check('house_bond_bar_no_overflow', br.right <= fr.right + 4 && bondBar.scrollWidth <= bondBar.clientWidth + 4,
        `barRight=${br.right} frameRight=${fr.right} scrollW=${bondBar.scrollWidth} clientW=${bondBar.clientWidth}`);
    }
    const xpBeforeChat = state.ch.cats.mochi.xp;
    const axesBeforeChat = JSON.stringify(CH.personalityOf('mochi').axes);
    CH.openChat('mochi');
    const chatChoice = document.querySelector('.ch-chat-choices button');
    check('house_chat_modal_opens', !!chatChoice);
    if (chatChoice) {
      chatChoice.click();
      const xpAfterChat = state.ch.cats.mochi.xp;
      const axesAfterChat = JSON.stringify(CH.personalityOf('mochi').axes);
      check('house_chat_updates_xp_and_axes', xpAfterChat > xpBeforeChat && axesAfterChat !== axesBeforeChat,
        `xp ${xpBeforeChat}->${xpAfterChat} axes ${axesBeforeChat}->${axesAfterChat}`);
    }
    document.querySelectorAll('.ch-veil').forEach(n => n.remove());
    CH.giveSnack('mochi');
    const snackVeil = document.querySelector('.ch-veil');
    check('house_snack_modal_opens', !!snackVeil);
    document.querySelectorAll('.ch-veil').forEach(n => n.remove());

    // PR #11 Cat Card modal includes Bond & Quirk pill
    openCatCard('mochi');
    const cardPill = document.querySelector('.cat-bond-pill');
    check('cat_card_bond_pill', !!(cardPill && cardPill.textContent.includes('Lv.')), cardPill ? cardPill.textContent : 'missing');
    closeCooking();

    // Daily Memo Set Bonus (+1 ticket once per day when all 3 claimed)
    state.memoTicketDay = 0;
    state.vouchers = 0;
    state.memos = createDefaultMemos();
    check('memo_goals_rebalanced', state.memos.map(m => m.goal).join(',') === '10,5,6', state.memos.map(m => m.goal).join(','));
    state.memos.forEach(m => { m.progress = m.goal; });
    claimMemo(state.memos[0].id);
    claimMemo(state.memos[1].id);
    check('memo_no_early_ticket', state.vouchers === 0, 'v=' + state.vouchers);
    claimMemo(state.memos[2].id);
    check('memo_set_bonus_grants_1_ticket', state.vouchers === 1, 'v=' + state.vouchers);
    state.memos = createDefaultMemos();
    state.memos.forEach(m => { m.progress = m.goal; claimMemo(m.id); });
    check('memo_set_bonus_once_per_day', state.vouchers === 1, 'v=' + state.vouchers);
    state.vouchers = savedVouchers;
    state.chips = savedChips;

    // 6c. Minigame Polish, Painted Art & Cleanup Checks
    const miniIds = ['fire', 'kart', 'toss', 'mario', 'wasabi', 'tempura', 'miso', 'hairball', 'laser', 'shrink', 'gong', 'salmon', 'tamago', 'tuna'];
    const expectImgIn = ['kart', 'mario', 'toss', 'tempura', 'miso', 'hairball', 'laser', 'gong', 'tamago', 'tuna'];
    for (const id of miniIds) {
      state.cookingOpen = true;
      document.getElementById('modalBg').classList.add('open');
      MINI_GAMES[id].start('salmon');
      const mc = document.getElementById('modalContent');
      const html = mc ? mc.innerHTML : '';
      check('mini_open_' + id, html.length > 40);
      if (expectImgIn.includes(id)) {
        check('mini_art_' + id, html.includes('data:image/') || html.includes('<svg'), html.slice(0, 100));
      }
      closeCooking();
      check('mini_close_clears_' + id, document.getElementById('modalContent').innerHTML === '' && activeMinigameTimer === null);
    }

    // 7. Save / Load round-trip
    state.rosterFilter = 'all';
    saveState();
    const reloaded = loadState();
    check('save_load_roundtrip_econ', !!(reloaded.econ && reloaded.econ.shelf && reloaded.econ.shelf.length === 3));
    check('save_load_roundtrip_uni', reloaded.stock.uni === state.stock.uni);
    check('save_load_roundtrip_roster_filter', reloaded.rosterFilter === 'all');
    check('save_load_roundtrip_needs_no_nan', !Number.isNaN(reloaded.needs.fed) && !Number.isNaN(reloaded.needs.amused) && !Number.isNaN(reloaded.needs.cozy));
    check('save_load_roundtrip_fac', !!(reloaded.fac && reloaded.fac.nodes && reloaded.fac.nodes.some(n => n.staffCat === 'ramsay')));
    check('save_load_roundtrip_dark', typeof reloaded.dark.suspicion === 'number');
    check('save_load_roundtrip_ch', !!(reloaded.ch && reloaded.ch.mem && reloaded.ch.mem.some(m => m.partner)));
    check('zero_console_or_page_errors', results.errors.length === 0, results.errors.join(' | '));
  } catch (err) {
    results.fail.push('UNCAUGHT: ' + (err && err.stack ? err.stack : String(err)));
  }

  const out = document.createElement('pre');
  out.id = '__VERIFY_JSON__';
  out.textContent = JSON.stringify(results);
  document.body.appendChild(out);
})();
</script>
"""

def find_browser():
    for p in BROWSER_CANDIDATES:
        if os.path.isfile(p):
            return p
    return None

def main():
    browser = find_browser()
    if not browser:
        print("ERROR: Neither Chrome nor Edge found.", file=sys.stderr)
        sys.exit(2)

    gen_dir = os.path.join(ROOT, "assets", "generated")
    expected_gen = sorted(
        os.path.splitext(name)[0]
        for name in os.listdir(gen_dir)
        if os.path.splitext(name)[1].lower() in (".png", ".jpg", ".jpeg", ".webp")
    ) if os.path.isdir(gen_dir) else []
    inject = f"<script>window.__EXPECTED_GEN__ = {json.dumps(expected_gen)};</script>\n" + TEST_SCRIPT

    html = open(PLAYTEST_HTML, "r", encoding="utf-8").read()
    assert "</body>" in html, "playtest.html missing </body>"
    harness_html = html.replace("</body>", inject + "\n</body>")

    with tempfile.TemporaryDirectory(prefix="bmw_verify_") as tmp:
        harness_path = os.path.join(tmp, "verify_harness.html")
        profile_dir = os.path.join(tmp, "profile")
        with open(harness_path, "w", encoding="utf-8", newline="\n") as f:
            f.write(harness_html)

        url = "file:///" + harness_path.replace("\\", "/")
        cmd = [
            browser,
            "--headless=new",
            "--disable-gpu",
            "--no-sandbox",
            f"--user-data-dir={profile_dir}",
            "--window-size=390,844",
            "--virtual-time-budget=2500",
            "--dump-dom",
            url,
        ]
        proc = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=45)
        if proc.returncode != 0:
            print(f"ERROR: Browser exited with {proc.returncode}\n{proc.stderr[:1000]}", file=sys.stderr)
            sys.exit(1)

        m = re.search(r'<pre id="__VERIFY_JSON__">(.*?)</pre>', proc.stdout, re.S)
        if not m:
            print("ERROR: __VERIFY_JSON__ marker not found in DOM output!", file=sys.stderr)
            print("STDERR:", proc.stderr[:1000], file=sys.stderr)
            sys.exit(1)

        raw_json = (
            m.group(1)
            .replace("&amp;", "&")
            .replace("&lt;", "<")
            .replace("&gt;", ">")
            .replace("&quot;", '"')
        )
        data = json.loads(raw_json)
        print(f"Passed: {len(data['pass'])}, Failed: {len(data['fail'])}, Errors: {len(data['errors'])}")
        print("Info:", json.dumps(data.get("info", {}), indent=2))
        if data["errors"]:
            print("RUNTIME ERRORS:")
            for e in data["errors"]:
                print("  -", e)
        if data["fail"]:
            print("FAILURES:")
            for f_item in data["fail"]:
                print("  -", f_item)
            sys.exit(1)
        print("ALL PLAYTEST VERIFICATION CHECKS PASSED!")

if __name__ == "__main__":
    main()
