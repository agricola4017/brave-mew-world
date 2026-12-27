      const SAVE_KEY = 'brave_mew_world_playtest_v3';

      const DISHES = {
        salmon: { id: 'salmon', name: 'Salmon Nigiri', emoji: '🍣', price: 18, color: '#F6A896' },
        tamago: { id: 'tamago', name: 'Tamago Block',  emoji: '🍳', price: 15, color: '#F4D37B' },
        tuna:   { id: 'tuna',   name: 'Tuna Maki',     emoji: '🍙', price: 22, color: '#E57A77' },
        uni:    { id: 'uni',    name: 'Black Market Uni', emoji: '🦔', price: 42, color: '#F2A65A', wildcard: true },
      };

      // === PHASE 2: 12 UNIQUE CATS ACROSS GRADES C, A, AND S ===
      const CATS = [
        // Grade C: Citizens (5 cats, Dup +35)
        { id: 'yuzu', name: 'Inspector Yuzu', title: 'Dept. of Sunbeams', grade: 'C', rarity: 'Citizen', dupChips: 35, fav: 'tamago', pattern: 'ginger', body: '#F4B87A', accent: '#E08E45', acc: 'visor', buffType: 'patience', buffVal: 0.12, trait: 'Seated cats stay patient 12% longer', quote: 'I will nap on the generator if this egg is late.' },
        { id: 'nori', name: 'Citizen Nori', title: 'Belt Enthusiast', grade: 'C', rarity: 'Citizen', dupChips: 35, fav: 'tuna', pattern: 'tabby', body: '#BFC4C8', accent: '#7D858C', acc: 'none', buffType: 'tuna', buffVal: 0.10, trait: '+10% Fish-Chips on Tuna Maki plates', quote: 'I just like watching the little plates go round.' },
        { id: 'pip', name: 'Clerk Pip', title: 'Box Quality Tester', grade: 'C', rarity: 'Citizen', dupChips: 35, fav: 'salmon', pattern: 'spot', body: '#F8ECD4', accent: '#D6A77A', acc: 'hardhat', buffType: 'cozy', buffVal: 0.15, trait: 'Sanctuary Cozy decays 15% slower', quote: 'If I fits, Regulation 44-B states I must sits.' },
        { id: 'miso', name: 'Courier Miso', title: 'Pneumatic Runner', grade: 'C', rarity: 'Citizen', dupChips: 35, fav: 'tamago', pattern: 'bicolor', body: '#FAD1B0', accent: '#FFFDF9', acc: 'scarf', buffType: 'tamago', buffVal: 0.10, trait: '+10% Fish-Chips on Tamago Blocks', quote: 'Signed, sealed, and slightly nibbled at the corners.' },
        { id: 'soot', name: 'Stoker Soot', title: 'Boiler Attendant', grade: 'C', rarity: 'Citizen', dupChips: 35, fav: 'salmon', pattern: 'solid', body: '#3A3533', accent: '#5C5350', acc: 'hardhat', buffType: 'factory', buffVal: 0.08, trait: 'Factory machines process 8% faster', quote: 'The mainframe purrs best at 39 degrees Celsius.' },

        // Grade A: Officers (4 cats, Dup +65)
        { id: 'ink', name: 'Commissar Ink', title: 'Minister of Purr', grade: 'A', rarity: 'Officer', dupChips: 65, fav: 'tuna', pattern: 'tuxedo', body: '#4A4440', accent: '#FFFDF9', acc: 'beret', buffType: 'quota', buffVal: 0.15, trait: '+15% Purr Quota from every dish', quote: 'Your rice compression ratio is being monitored.' },
        { id: 'biscuit', name: 'Auditor Biscuit', title: 'Chip Comptroller', grade: 'A', rarity: 'Officer', dupChips: 65, fav: 'salmon', pattern: 'siamese', body: '#F3E5D0', accent: '#7C6253', acc: 'monocle', buffType: 'artisan', buffVal: 0.15, trait: '+15% tips on Good & Perfect dishes', quote: 'Hmm. Acceptable sashimi geometry. Proceed.' },
        { id: 'matcha', name: 'Director Matcha', title: 'VP of Auto-Wellness', grade: 'A', rarity: 'Officer', dupChips: 65, fav: 'tamago', pattern: 'tortie', body: '#7B5E53', accent: '#E59F65', acc: 'headset', buffType: 'factory', buffVal: 0.12, trait: 'Factory speed +12% while cats are cozy', quote: 'Mandatory relaxation break begins in 3... 2... purr.' },
        { id: 'kaviar', name: 'Colonel Kaviar', title: 'Belt Commander', grade: 'A', rarity: 'Officer', dupChips: 65, fav: 'tuna', pattern: 'solid', body: '#8B9BB0', accent: '#67778C', acc: 'medal', buffType: 'all', buffVal: 0.10, trait: '+10% Fish-Chips on all sushi plates', quote: 'A stalled conveyor belt is treason against supper.' },

        // Grade S: Politburo (3 cats, Dup +120)
        { id: 'mochi', name: 'Chairman Mochi', title: 'Supreme Loaf', grade: 'S', rarity: 'Politburo', dupChips: 120, fav: 'salmon', pattern: 'calico', body: '#FFF9F0', accent: '#E89B5B', acc: 'tie', buffType: 'salmon', buffVal: 0.25, trait: '+25% Fish-Chips on Salmon Nigiri', quote: 'All cats are equal. Some get extra salmon.' },
        { id: 'albus', name: 'Big Whisker', title: 'Watching Sovereign', grade: 'S', rarity: 'Politburo', dupChips: 120, fav: 'tuna', pattern: 'solid', body: '#FFFFFF', accent: '#FCE39D', acc: 'crown', buffType: 'quota', buffVal: 0.30, trait: '+30% Purr Quota gain across the bar', quote: 'BIG WHISKER IS WATCHING YOU SLICE.' },
        { id: 'empress', name: 'Empress Kinako', title: 'Architect of Plenty', grade: 'S', rarity: 'Politburo', dupChips: 120, fav: 'tamago', pattern: 'tabby', body: '#FCE39D', accent: '#E5A93C', acc: 'cape', buffType: 'all', buffVal: 0.20, trait: '+20% Fish-Chips on ALL sushi served', quote: 'Let the golden conveyor rivers flow forevermore!' },

        // Special Archetypes (Custom SVG art in EXTRA_CAT_SVGS)
        { id: 'wizard', name: 'Wizard Bean', title: 'Arcane Rice Mage', grade: 'A', rarity: 'Officer', dupChips: 65, fav: 'salmon', pattern: 'solid', body: '#7C6FB0', accent: '#FCE39D', acc: 'hat', buffType: 'all', buffVal: 0.12, trait: '+12% arcane bonus Fish-Chips', quote: 'I accidentally turned the rice into glitter.' },
        { id: 'ramsay', name: 'Chef Ramsay-Paws', title: 'Supreme Head Chef', grade: 'S', rarity: 'Politburo', dupChips: 120, fav: 'tuna', pattern: 'bicolor', body: '#FFFDF9', accent: '#E89B5B', acc: 'toque', buffType: 'artisan', buffVal: 0.20, trait: '+20% Perfect dish payout', quote: 'IT IS RAW! (Good, it is sushi.)' },
        { id: 'ghost', name: 'Cardboard Phantom', title: 'Spectral Box Dweller', grade: 'C', rarity: 'Citizen', dupChips: 35, fav: 'tamago', pattern: 'solid', body: '#E8ECEF', accent: '#B8C4CC', acc: 'box', buffType: 'patience', buffVal: 0.10, trait: '+10% slower patience drain', quote: 'Booo... got any spare cardboard?' },
        { id: 'disco', name: 'Disco Mackerel', title: 'Groove Commissar', grade: 'A', rarity: 'Officer', dupChips: 65, fav: 'salmon', pattern: 'tabby', body: '#A8D5E5', accent: '#F48FB1', acc: 'shades', buffType: 'quota', buffVal: 0.15, trait: '+15% faster Purr Quota gain', quote: 'Stayin alive on the conveyor belt.' },

        // V4 New Recruits (20 unique cats total!)
        { id: 'toner', name: 'Toner', title: 'Junior Shredder Intern', grade: 'C', rarity: 'Citizen', dupChips: 35, fav: 'tuna', pattern: 'tuxedo', body: '#3B3B40', accent: '#FFFDF9', acc: 'tie', buffType: 'tips', buffVal: 0.08, trait: '+8% bonus Fish-Chip tips on all orders', quote: "I didn't eat the compliance form. It was already like that." },
        { id: 'bloop', name: 'Bloop', title: 'Hydration Officer', grade: 'C', rarity: 'Citizen', dupChips: 35, fav: 'salmon', pattern: 'spot', body: '#B8E0F0', accent: '#6BAED6', acc: 'visor', buffType: 'patience', buffVal: 0.10, trait: 'Seated cats stay patient 10% longer', quote: 'Hydrate or perish. Mostly perish, if I knock the cup over.' },
        { id: 'mochi9', name: 'Mochi-9', title: 'Algorithmic Loaf Auditor', grade: 'A', rarity: 'Officer', dupChips: 65, fav: 'tamago', pattern: 'solid', body: '#D9E4EC', accent: '#5A7D9A', acc: 'monocle', buffType: 'artisan', buffVal: 0.15, trait: '+15% tips on Good & Perfect dishes', quote: 'Your sushi symmetry is 94.2%. Disappointing, yet edible.' },
        { id: 'overlord', name: 'Overlord Biscuit', title: 'Supreme Director of Naps', grade: 'S', rarity: 'Politburo', dupChips: 120, fav: 'salmon', pattern: 'calico', body: '#FCE39D', accent: '#D96B27', acc: 'crown', buffType: 'all', buffVal: 0.18, trait: '+18% Fish-Chips on ALL sushi served', quote: "Work harder, citizen. My heated cushion doesn't power itself." },
      ];

      // === PHASE 2: FULL INTERIOR DECORATOR CATALOG ===
      const DECOR = [
        // Wall Paints
        { id: 'paint_cream', name: 'Ministry Cream', cat: 'paint', cost: 0, color: '#FAF3E6', icon: '🎨', desc: 'Standard-issue cozy beige wall paint.' },
        { id: 'paint_mint', name: 'Propaganda Mint', cat: 'paint', cost: 40, color: '#D8EFE2', icon: '🎨', desc: 'Calming pastel green approved by Wellness.' },
        { id: 'paint_blush', name: 'Salmon Sector Pink', cat: 'paint', cost: 55, color: '#FBE3DC', icon: '🎨', desc: 'Warm salmon-blush plaster for high morale.' },
        { id: 'paint_sky', name: 'Daydream Sky', cat: 'paint', cost: 65, color: '#DCEBF7', icon: '🎨', desc: 'Simulates authorised outdoor sky gazing.' },

        // Wallpaper Prints
        { id: 'print_none', name: 'Plain Plaster', cat: 'print', cost: 0, color: '#EFE6D5', icon: '🖼️', desc: 'Unadorned regulation plaster.' },
        { id: 'print_stripes', name: 'Pinstripe Bureaucracy', cat: 'print', cost: 45, color: '#E5DCCB', icon: '🖼️', desc: 'Dignified vertical executive stripes.' },
        { id: 'print_paw', name: 'State Pawprints', cat: 'print', cost: 65, color: '#F3DFC1', icon: '🐾', desc: 'Repeating pastel pawprint motif.' },
        { id: 'print_posters', name: 'Propaganda Posters', cat: 'print', cost: 85, color: '#F6A896', icon: '📜', desc: '"OBEY THE LOAF" & "PURR QUOTA" posters.' },

        // Flooring & Architecture
        { id: 'arch_tatami', name: 'Standard Tatami', cat: 'arch', cost: 0, color: '#E4D5B7', icon: '🎍', desc: 'Woven rush mats with warm timber trim.' },
        { id: 'arch_hardwood', name: 'Officer Hardwood', cat: 'arch', cost: 60, color: '#C89B6E', icon: '🪵', desc: 'Polished oak planks for crisp paw-taps.' },
        { id: 'arch_skylight', name: 'Sunbeam Skylight Loft', cat: 'arch', cost: 95, color: '#FCE8B2', icon: '☀️', desc: 'Adds a warm sunbeam window (+Cozy).' },
        { id: 'arch_penthouse', name: 'Executive Penthouse', cat: 'arch', cost: 150, color: '#D6B87C', icon: '🏙️', desc: 'Panoramic skyline window & velvet trim (+All Needs).' },

        // Placeable Cat Furniture / Toys (Multiple can be placed at once!)
        { id: 'furn_box', name: 'Cardboard Box', cat: 'furn', cost: 0, color: '#D9A773', icon: '📦', desc: 'Unbeatable loafing receptacle (+Cozy).' },
        { id: 'furn_tower', name: 'Scratching Tower', cat: 'furn', cost: 55, color: '#E6CCB2', icon: '🗼', desc: '3-tier sisal clawing monument (+Amused).' },
        { id: 'furn_cushion', name: 'Sushi Cushion', cat: 'furn', cost: 70, color: '#F6A896', icon: '🍣', desc: 'Plush salmon-nigiri beanbag (+Cozy/+Fed).' },
        { id: 'furn_autopetter', name: 'Auto-Petter Mk.I', cat: 'furn', cost: 85, color: '#A8D5BA', icon: '🦾', desc: 'Gently pats roaming cats (+Cozy/+Amused). House needs at 70%+ = +15% sushi tips.' },
        { id: 'furn_laser', name: 'Laser Turret', cat: 'furn', cost: 100, color: '#F29E8E', icon: '🔴', desc: 'Sweeps an elusive red laser dot (+Play). House needs at 70%+ = +15% sushi tips.' },
        { id: 'furn_server', name: 'Heated Server Rack', cat: 'furn', cost: 120, color: '#8D99AE', icon: '🖥️', desc: 'Toasty 38°C mainframe for elite naps (+Cozy).' },
      ];
      DECOR.push(...CH.extraDecor());

      // Salmon and tuna get their own drawn fillets (orange with white stripes vs. deep red),
      // so neither can be mistaken for a generic fish.
      const SALMON_ICON = '<svg class="ing-svg" width="1.15em" height="0.95em" viewBox="0 0 22 18" style="vertical-align:-0.12em"><rect x="1" y="3" width="20" height="12" rx="4" fill="#F58A5B" stroke="#4A3728" stroke-width="1.5"/><path d="M6 4L3.5 14M10.5 4L8 14M15 4L12.5 14M19.5 4.5L17 14" stroke="#FFE6D6" stroke-width="1.7" stroke-linecap="round"/></svg>';
      const TUNA_ICON = '<svg class="ing-svg" width="1.15em" height="0.95em" viewBox="0 0 22 18" style="vertical-align:-0.12em"><rect x="1" y="3" width="20" height="12" rx="3" fill="#C2283F" stroke="#4A3728" stroke-width="1.5"/><path d="M4 7.5C8 6 14 9 18 7.5M4 11.5C8 10 14 13 18 11.5" stroke="#8E1529" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>';
      const UNI_ICON = '<svg class="ing-svg" width="1.15em" height="0.95em" viewBox="0 0 22 18" style="vertical-align:-0.12em"><ellipse cx="11" cy="10" rx="7.6" ry="5.6" fill="#3D2645" stroke="#4A3728" stroke-width="1.3"/><path d="M11 1L11.5 5M6 2L8 5.5M16 2L14 5.5M2 7L5.5 8.5M20 7L16.5 8.5M2 13L5.5 12M20 13L16.5 12" stroke="#3D2645" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="11" cy="10" rx="4.6" ry="3.1" fill="#F2A65A" stroke="#C85D1F" stroke-width="1"/></svg>';
      const ING_NAMES = { rice: 'Rice', salmon: 'Salmon', egg: 'Egg', tuna: 'Tuna', nori: 'Nori', uni: 'Sea Urchin' };

      function createDefaultMemos() {
        return [
          { id: 'memo_serve', title: 'Serve 4 Cravings on the Sushi Belt', sub: 'Manual or Factory-automated dishes both count!', goal: 4, progress: 0, vouchers: 1, chips: 45, claimed: false },
          { id: 'memo_artisan', title: 'Cook 2 Good/Perfect Artisan Dishes', sub: 'Impress Mama-Bot in manual Cooking Minigames.', goal: 2, progress: 0, vouchers: 1, chips: 60, claimed: false },
          { id: 'memo_factory', title: 'Auto-Feed 2 Factory Plates or Wake a Napper', sub: 'Belt ingredients into a Maker, then to OUT (or wake a napping cat).', goal: 2, progress: 0, vouchers: 1, chips: 75, claimed: false },
        ];
      }

      const defaultState = {
        mode: 'portrait',         // 'landscape' | 'portrait'. Not saved, so the game always opens on the house.
        landscapeTab: 'shift',    // 'shift' | 'factory'
        subTab: 'house',          // 'cats' | 'house' | 'gacha' | 'memos'
        rosterFilter: 'owned',    // 'all' | 'owned' | 'unowned'
        decorCat: 'furn',         // 'furn' | 'paint' | 'print' | 'arch'
        chips: 95,
        vouchers: 0,              // the free first roll replaces the two starting tickets
        quota: 20,
        oriented: false,
        stock: { rice: 6, salmon: 5, egg: 5, tuna: 5, nori: 6, uni: 0 },
        stockCap: 10,
        cookingOpen: false,
        unlocked: [],             // new players roll for their first cat (CH.starterRoll)
        ownedDecor: ['paint_cream', 'paint_porch', 'print_none', 'arch_tatami', 'furn_box'],
        equipped: { paint: 'paint_porch', print: 'print_none', arch: 'arch_tatami' },
        placedFurn: ['furn_box'],
        needs: { fed: 84, amused: 78, cozy: 86 },
        memos: createDefaultMemos(),
        factoryProduced: 0,
        unlockedSeats: 1,
        dishesServed: 0,
        seats: [
          { catId: 'mochi', craving: 'salmon', patience: 96, mood: 'waiting', timer: 0 },
          { catId: 'ink',   craving: 'tuna',   patience: 70, mood: 'waiting', timer: 0 },
          { catId: 'yuzu',  craving: 'tamago', patience: 48, mood: 'waiting', timer: 0 },
        ],
        plates: [],
        lastRolled: null,
        rollingCapsule: false,
      };

      // Seats are not saved, so fill them from the cats this player owns (no doubles when there are enough).
      function seatOwnedCats() {
        if (!state.unlocked.length) return;
        state.seats.forEach((s, i) => {
          const taken = state.seats.slice(0, i).map(x => x.catId);
          if (state.unlocked.includes(s.catId) && !taken.includes(s.catId)) return;
          const free = state.unlocked.filter(id => !taken.includes(id));
          s.catId = (free.length ? free : state.unlocked)[0];
        });
      }
      // A seat opens once you have served enough dishes AND own a cat to sit in it.
      function seatCount() { return Math.min(state.unlockedSeats || 1, Math.max(1, state.unlocked.length)); }
      function welcome() {
        if (!state.unlocked.length) CH.starterRoll(openOrientationModal);
        else if (!state.oriented) openOrientationModal();
        else setTimeout(handleResumeHooks, 350);
      }

      function handleResumeHooks() {
        if (!state.unlocked.length || !state.oriented) return;
        const modalBg = document.getElementById('modalBg');
        if (modalBg && modalBg.classList.contains('open')) return;
        if (document.querySelector('.ch-starter, .ch-veil')) return;
        if (window.FAC && typeof FAC.applyAwayProgress === 'function') {
          const awayRes = FAC.applyAwayProgress();
          if (typeof awayRes === 'string' && awayRes) showToast(awayRes);
        }
        if (window.ECON && typeof ECON.maybeAutoShowPaper === 'function') {
          ECON.maybeAutoShowPaper();
        }
      }
      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) handleResumeHooks();
      });

      function loadState() {
        try {
          const raw = localStorage.getItem(SAVE_KEY);
          if (!raw) return JSON.parse(JSON.stringify(defaultState));
          const parsed = JSON.parse(raw);
          return {
            ...JSON.parse(JSON.stringify(defaultState)),
            ...parsed,
            stock: { ...defaultState.stock, ...(parsed.stock || {}) },
            needs: { ...defaultState.needs, ...(parsed.needs || {}) },
            rosterFilter: parsed.rosterFilter || defaultState.rosterFilter,
            stockCap: parsed.stockCap || defaultState.stockCap,
            oriented: typeof parsed.oriented === 'boolean' ? parsed.oriented : false,
            cookingOpen: false,
            rollingCapsule: false,
          };
        } catch (e) {
          return JSON.parse(JSON.stringify(defaultState));
        }
      }

      let state = loadState();
      seatOwnedCats();
      FAC.get();
      let activeMinigameTimer = null;
      let toastTimer = null;

      function saveState() {
        try {
          const toSave = {
            chips: state.chips,
            vouchers: state.vouchers,
            quota: state.quota,
            oriented: state.oriented,
            stock: state.stock,
            stockCap: state.stockCap,
            unlocked: state.unlocked,
            ownedDecor: state.ownedDecor,
            equipped: state.equipped,
            placedFurn: state.placedFurn,
            needs: state.needs,
            memos: state.memos,
            factory: state.factory,   // the old grid, kept so an older app can still read the save
            fac: state.fac,
            dark: state.dark,
            factoryProduced: state.factoryProduced,
            unlockedSeats: state.unlockedSeats || 1,
            dishesServed: state.dishesServed || 0,
            houses: state.houses,
            activeHouseId: state.activeHouseId,
            catHouseMap: state.catHouseMap,
            customNames: state.customNames,
            metrics: state.metrics,
            bestYeet: state.bestYeet || 0,
            demandIdx: typeof state.demandIdx === 'number' ? state.demandIdx : 0,
            demandNextAt: state.demandNextAt || 0,
            factoryV2: true,
            ch: state.ch,
            econ: state.econ,
            rosterFilter: state.rosterFilter,
          };
          localStorage.setItem(SAVE_KEY, JSON.stringify(toSave));
        } catch (e) {}
      }

      window.exportSaveData = () => {
        saveState();
        const raw = localStorage.getItem(SAVE_KEY) || '{}';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(raw).catch(() => {});
        }
        window.prompt('📋 Save JSON copied! You can also copy it below:', raw);
        showToast('📤 Save exported!');
      };

      window.importSaveData = () => {
        const input = window.prompt('📥 Paste your exported JSON save string:');
        if (!input || !input.trim()) return;
        try {
          const parsed = JSON.parse(input.trim());
          if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');
          localStorage.setItem(SAVE_KEY, JSON.stringify(parsed));
          state = loadState();
          seatOwnedCats();
          renderScreen();
          welcome();
          showToast('📥 Save imported successfully!');
        } catch (e) {
          playSfx('bonk');
          showToast('❌ Invalid JSON save string!');
        }
      };

      window.resetSaveData = () => {
        localStorage.removeItem(SAVE_KEY);
        CH.closeDiary(true);
        state = JSON.parse(JSON.stringify(defaultState));
        showToast('🔄 Save reset to fresh shift!');
        renderScreen();
        welcome();
      };

      function openOrientationModal() {
        const boss = CATS.find(c => c.id === state.unlocked[0]) || CATS[0];
        document.getElementById('modalBg').classList.add('open');
        document.getElementById('modalContent').innerHTML = `
          <div style="background:#1F2A24;color:#C8E6D5;border:3px solid var(--ink);border-radius:14px;padding:14px;font-family:'Courier New',monospace;box-shadow:inset 0 0 24px rgba(200,230,213,0.18)">
            <div style="display:flex;justify-content:space-between;font-size:10px;opacity:0.85;border-bottom:1px dashed #C8E6D5;padding-bottom:5px;margin-bottom:10px">
              <span>NEKO-CORP CRT // TERMINAL 04</span>
              <span>● BOOT OK</span>
            </div>
            <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">
              <div style="background:#FAF3E6;border:2px solid #C8E6D5;border-radius:12px;padding:4px">${catSVG(boss, 'happy', 76)}</div>
              <div style="font-size:12px;font-weight:900;line-height:1.4;color:#FCE39D">
                "WELCOME, ASSOCIATE #4092.<br/>YOUR SUPERVISOR IS HUNGRY."
              </div>
            </div>
            <div style="font-size:10px;line-height:1.45;margin-bottom:12px;color:#E8F5EE">
              &gt; 1. Each cat's bubble shows the sushi it wants. Learn the recipes in 📖 Recipes.<br/>
              &gt; 2. TAP ingredients in the 🧺 Pantry onto the Chef's Mat. (Your ⚙️ Factory's Sushi Makers also roll sushi onto the belt by themselves.)<br/>
              &gt; 3. Tap 🔪 COOK SUSHI, win the minigame, and the plate rides the top belt to the cat.<br/>
              &gt; Fill the Purr Quota to earn 🎟️ capsule pulls.<br/>
              &gt; Your cat lives in the 🏠 House. Tap 🍣 Shift (top right) when you are ready to serve.
            </div>
            <button type="button" style="width:100%;background:var(--salmon);color:var(--ink);font-size:13px;padding:9px;border-color:#FAF3E6" onclick="completeOrientation()">BEGIN ORIENTATION 🍣</button>
          </div>
        `;
      }

      window.completeOrientation = () => {
        state.oriented = true;
        saveState();
        document.getElementById('modalBg').classList.remove('open');
        playSfx('fanfare');
        showToast(`🍣 Orientation complete! Tap 🍣 Shift to serve ${getCatName(CATS.find(c => c.id === state.unlocked[0]) || CATS[0])}.`);
        setTimeout(handleResumeHooks, 450);
      };

      function showToast(msg) {
        const el = document.getElementById('toast');
        if (!el) return;
        el.textContent = msg;
        el.classList.add('show');
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(() => el.classList.remove('show'), 2100);
      }

      const DEMAND_METAS = [
        { label: '⚖️ EVEN DEMAND', weights: { salmon: 33, tamago: 34, tuna: 33 } },
        { label: '🍣 SALMON SURGE', weights: { salmon: 60, tamago: 20, tuna: 20 } },
        { label: '🍳 TAMAGO CRAZE', weights: { salmon: 20, tamago: 60, tuna: 20 } },
        { label: '🍙 TUNA FEVER',  weights: { salmon: 20, tamago: 20, tuna: 60 } },
      ];
      let currentDemandIdx = 0;
      function getDemandMeta() { return DEMAND_METAS[currentDemandIdx] || DEMAND_METAS[0]; }
      // Demand changes on a steady schedule: every 3 minutes of Sushi Shift / Factory play
      // (the clock only runs while you're playing), and the game pauses to announce it.
      const DEMAND_PERIOD_S = 180;
      let demandSecsLeft = DEMAND_PERIOD_S;
      let demandAnnouncePending = false;
      // The clock is real time and saved, so it keeps running in the hub, during minigames and across
      // reloads. If it runs out while you're busy, the announcement waits until you're back on the shift.
      function syncDemandClock() {
        if (typeof state === 'undefined' || !state) return;
        const now = Date.now();
        if (typeof state.demandIdx === 'number') currentDemandIdx = state.demandIdx;
        if (!state.demandNextAt) state.demandNextAt = now + DEMAND_PERIOD_S * 1000;
        if (now >= state.demandNextAt) {
          let next = currentDemandIdx;
          while (next === currentDemandIdx && DEMAND_METAS.length > 1) next = Math.floor(Math.random() * DEMAND_METAS.length);
          currentDemandIdx = next;
          state.demandIdx = next;
          const missed = Math.floor((now - state.demandNextAt) / (DEMAND_PERIOD_S * 1000));
          state.demandNextAt += (missed + 1) * DEMAND_PERIOD_S * 1000;
          demandAnnouncePending = true;
          saveState();
        }
        demandSecsLeft = Math.max(0, Math.ceil((state.demandNextAt - now) / 1000));
      }
      function fmtClock(sec) { const m = Math.floor(sec / 60), r = sec % 60; return `${m}:${String(r).padStart(2, '0')}`; }
      function demandChipText() {
        const dm = getDemandMeta();
        return `${dm.label} · ⏱ ${fmtClock(Math.max(0, demandSecsLeft))}`;
      }
      function demandPanelHtml() {
        syncDemandClock();
        const dm = getDemandMeta();
        const cells = [['salmon', 'Salmon'], ['tamago', 'Tamago'], ['tuna', 'Tuna']].map(([id, name]) =>
          `<div class="dp-cell ${dm.weights[id] >= 50 ? 'hot' : ''}">${pixelDishSVG(id, 26)}<span>${dm.weights[id]}%</span></div>`).join('');
        return `<div class="dp-head"><span>📊 ${dm.label}</span><span class="dp-clock">next change ⏱ ${fmtClock(Math.max(0, demandSecsLeft))}</span></div><div class="dp-row">${cells}</div>`;
      }
      function updateDemandChip() {
        const chip = document.getElementById('demandChip');
        if (chip) chip.textContent = demandChipText();
        const panel = document.getElementById('demandPanel');
        if (panel) {
          const html = demandPanelHtml();
          if (panel.dataset.html !== html) { panel.dataset.html = html; panel.innerHTML = html; }
        }
      }
      window.explainDemand = () => {
        const dm = getDemandMeta();
        showToast(`📊 ${dm.label}: ${dm.weights.salmon}% Salmon Nigiri / ${dm.weights.tamago}% Tamago / ${dm.weights.tuna}% Tuna Maki. Next change in ${fmtClock(demandSecsLeft)}.`);
      };
      function announceDemandShift() {
        const dm = getDemandMeta();
        state.cookingOpen = true;   // pauses the belts, patience and the factory
        FAC.demandShift();
        document.getElementById('modalBg').classList.add('open');
        const rows = [['salmon', 'Salmon Nigiri'], ['tamago', 'Tamago Block'], ['tuna', 'Tuna Maki']]
          .map(([id, name]) => `<div style="display:flex;align-items:center;gap:8px;padding:4px 6px;border-radius:10px;${dm.weights[id] >= 50 ? 'background:#FCE39D;border:2px solid var(--ink)' : ''}">${pixelDishSVG(id, 30)}<span style="flex:1;font-weight:900">${name}</span><span style="font-family:monospace;font-weight:900;font-size:16px">${dm.weights[id]}%</span></div>`).join('');
        document.getElementById('modalContent').innerHTML = `
          <div class="mama-banner"><strong>⏸️ PAUSED · MINISTRY DEMAND SHIFT</strong></div>
          <div class="board" style="min-height:0;gap:6px;text-align:center">
            <div style="font-family:'Black Ops One','Impact',sans-serif;font-size:24px;color:#C84B31;letter-spacing:1px">${dm.label}</div>
            <div style="font-size:13px;font-weight:800">For the next ${fmtClock(DEMAND_PERIOD_S)}, new cats will crave:</div>
            <div style="display:flex;flex-direction:column;gap:4px;text-align:left">${rows}</div>
            <div style="font-size:11px;font-weight:800;opacity:0.8">Tip: rewire your ⚙️ Sushi Makers to match.</div>
            ${FAC.offerHtml()}
          </div>
          <button type="button" style="width:100%;margin-top:10px;background:var(--mint);font-size:16px" onclick="closeCooking()">GOT IT ▸ RESUME</button>`;
        playSfx('fanfare');
      }
      setInterval(() => {
        syncDemandClock();
        if (demandAnnouncePending && state.mode === 'landscape' && !state.cookingOpen && !document.hidden) {
          demandAnnouncePending = false;
          announceDemandShift();
          updateShiftLiveDOM();
          FAC.paint();
        }
        updateDemandChip();
      }, 1000);

      const randDish = () => {
        const w = getDemandMeta().weights;
        const r = Math.random() * (w.salmon + w.tamago + w.tuna);
        if (r < w.salmon) return 'salmon';
        if (r < w.salmon + w.tamago) return 'tamago';
        return 'tuna';
      };

      function getCatName(cat) {
        if (!cat) return 'Cat';
        return (state.customNames && state.customNames[cat.id]) || cat.name;
      }

      window.renameCat = (cid) => {
        const cat = CATS.find(c => c.id === cid);
        if (!cat) return;
        const current = getCatName(cat).replace(/"/g, '&quot;');
        document.getElementById('modalBg').classList.add('open');
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>✏️ Rename ${cat.name}</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="board" style="display:flex;flex-direction:column;gap:10px;padding:14px">
            <div style="font-size:12px;font-weight:700;color:var(--ink)">Enter a new citizen name (max 22 chars):</div>
            <input id="renameInput" type="text" maxlength="22" value="${current}" style="width:100%;box-sizing:border-box;padding:10px 12px;font-size:14px;font-weight:800;border:2.5px solid var(--ink);border-radius:10px;background:#FFFDF9;color:var(--ink)" />
            <div style="display:flex;gap:8px;justify-content:flex-end">
              <button type="button" onclick="applyRenameCat('${cid}', true)" style="padding:9px 12px;background:#EFE6D5">Reset Default</button>
              <button type="button" onclick="applyRenameCat('${cid}', false)" style="padding:9px 14px;background:var(--mustard)">Save Name ✓</button>
            </div>
          </div>
        `;
        const input = document.getElementById('renameInput');
        if (input) {
          input.focus();
          input.select();
          input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') applyRenameCat(cid, false);
          });
        }
      };

      window.applyRenameCat = (cid, reset) => {
        const cat = CATS.find(c => c.id === cid);
        if (!cat) return;
        if (!state.customNames) state.customNames = {};
        if (reset) {
          delete state.customNames[cid];
        } else {
          const input = document.getElementById('renameInput');
          const trimmed = input ? input.value.trim() : '';
          if (trimmed) state.customNames[cid] = trimmed.slice(0, 22);
          else delete state.customNames[cid];
        }
        saveState();
        closeCooking();
        renderScreen();
        showToast(`✏️ Citizen renamed to ${getCatName(cat)}!`);
      };

      // === WEB AUDIO SYNTHESIZED SOUND ENGINE (ZERO EXTERNAL FILES!) ===
      let audioCtx = null;
      let sfxEnabled = true;

      window.toggleSfx = () => {
        sfxEnabled = !sfxEnabled;
        const b = document.getElementById('sfxBtn');
        if (b) b.textContent = sfxEnabled ? '🔊' : '🔇';
        if (sfxEnabled) playSfx('ding');
      };

      function playSfx(kind) {
        if (!sfxEnabled) return;
        try {
          if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          const t = audioCtx.currentTime;

          const tone = (type, f1, f2, dur, vol = 0.14, delay = 0) => {
            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(f1, t + delay);
            if (f2 !== f1) osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), t + delay + dur);
            gain.gain.setValueAtTime(vol, t + delay);
            gain.gain.exponentialRampToValueAtTime(0.001, t + delay + dur);
            osc.connect(gain); gain.connect(audioCtx.destination);
            osc.start(t + delay); osc.stop(t + delay + dur);
          };

          const noise = (dur, filterFreq, vol = 0.12) => {
            const buf = audioCtx.createBuffer(1, audioCtx.sampleRate * dur, audioCtx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
            const src = audioCtx.createBufferSource();
            src.buffer = buf;
            const flt = audioCtx.createBiquadFilter();
            flt.type = 'bandpass'; flt.frequency.value = filterFreq;
            const g = audioCtx.createGain();
            g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
            src.connect(flt); flt.connect(g); g.connect(audioCtx.destination);
            src.start(t);
          };

          function speakMeme(line, rate = 1.05, pitch = 0.85) {
            if (!sfxEnabled || !('speechSynthesis' in window)) return;
            try {
              window.speechSynthesis.cancel();
              const u = new SpeechSynthesisUtterance(line);
              u.rate = rate; u.pitch = pitch; u.volume = 0.65;
              window.speechSynthesis.speak(u);
            } catch {}
          }

          if (kind === 'explosion') {
            noise(0.55, 160, 0.32);
            tone('sawtooth', 140, 28, 0.52, 0.24);
            tone('triangle', 90, 22, 0.6, 0.22, 0.05);
            return;
          }
          if (kind === 'sneak') {
            tone('triangle', 620, 480, 0.09, 0.14);
            tone('triangle', 740, 560, 0.09, 0.14, 0.11);
            return;
          }
          if (kind === 'whirl') {
            tone('sine', 340, 820, 0.14, 0.11);
            return;
          }
          if (kind === 'meow') {
            const osc = audioCtx.createOscillator();
            const flt = audioCtx.createBiquadFilter();
            const g = audioCtx.createGain();
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(520, t);
            osc.frequency.exponentialRampToValueAtTime(840, t + 0.11);
            osc.frequency.exponentialRampToValueAtTime(430, t + 0.32);
            flt.type = 'bandpass'; flt.frequency.setValueAtTime(1400, t); flt.Q.value = 3.2;
            g.gain.setValueAtTime(0.01, t);
            g.gain.linearRampToValueAtTime(0.16, t + 0.05);
            g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
            osc.connect(flt); flt.connect(g); g.connect(audioCtx.destination);
            osc.start(t); osc.stop(t + 0.35);
          }
          else if (kind === 'purr') {
            // Rumbling 28Hz purr + tiny happy chirp
            const osc = audioCtx.createOscillator();
            const lfo = audioCtx.createOscillator();
            const lfoGain = audioCtx.createGain();
            const g = audioCtx.createGain();
            osc.type = 'triangle'; osc.frequency.value = 115;
            lfo.frequency.value = 28; lfoGain.gain.value = 0.07;
            g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
            lfo.connect(lfoGain); lfoGain.connect(g.gain);
            osc.connect(g); g.connect(audioCtx.destination);
            osc.start(t); lfo.start(t); osc.stop(t + 0.35); lfo.stop(t + 0.35);
            if (Math.random() < 0.35) tone('triangle', 580, 760, 0.14, 0.08, 0.04);
          }
          else if (kind === 'squish') { tone('sine', 240, 115, 0.11, 0.16); tone('sine', 120, 210, 0.09, 0.1, 0.08); }
          else if (kind === 'hiss') {
            noise(0.32, 3800, 0.24);
            tone('sawtooth', 620, 280, 0.22, 0.09);
            if (Math.random() < 0.55) speakMeme('Please do not the cat.', 1.0, 0.78);
          }
          else if (kind === 'attack') {
            noise(0.36, 2800, 0.28);
            tone('sawtooth', 980, 180, 0.38, 0.22);
            tone('square', 320, 90, 0.28, 0.16, 0.07);
            const lines = ['Please do not the cat.', 'Emotional damage.', 'Do not pet without a permit.'];
            speakMeme(lines[Math.floor(Math.random() * lines.length)], 1.05, 0.75);
          }
          else if (kind === 'slice') { noise(0.09, 4200, 0.18); tone('triangle', 900, 320, 0.08, 0.1); }
          else if (kind === 'flip') { tone('sine', 340, 680, 0.16, 0.14); }
          else if (kind === 'splat') { noise(0.18, 420, 0.22); tone('sawtooth', 160, 52, 0.22, 0.18); }
          else if (kind === 'ding') { tone('sine', 660, 660, 0.1, 0.12); tone('sine', 990, 990, 0.18, 0.12, 0.08); }
          else if (kind === 'crate') { tone('triangle', 260, 320, 0.08, 0.12); tone('triangle', 300, 240, 0.08, 0.12, 0.12); }
          else if (kind === 'shutter') { noise(0.05, 5200, 0.22); tone('square', 1400, 700, 0.04, 0.1); tone('triangle', 900, 450, 0.05, 0.09, 0.05); }
          else if (kind === 'fanfare') { tone('triangle', 523, 523, 0.1, 0.13, 0); tone('triangle', 659, 659, 0.1, 0.13, 0.1); tone('triangle', 784, 784, 0.12, 0.13, 0.2); tone('triangle', 1046, 1046, 0.25, 0.15, 0.32); }
          else if (kind === 'bonk') { tone('square', 180, 95, 0.12, 0.14); }
        } catch {}
      }

      function sumBuff(bType) {
        return state.unlocked.reduce((acc, cid) => {
          const c = CATS.find(x => x.id === cid);
          return c && c.buffType === bType ? acc + c.buffVal : acc;
        }, 0);
      }

      // === ART HELPERS: PIXEL DISHES, PIXEL PFPS, & TIERED NEKO SPRITES ===
      function pixelToySVG(id, size = 34) {
        if (id === 'furn_box') {
          return `<img src="${BMW_ASSETS['furn_box']}" alt="Box" style="width:${size}px;height:${size}px;object-fit:contain;display:block;pointer-events:none" />`;
        }
        if (id === 'furn_tower') {
          return `<img src="${BMW_ASSETS['furn_tower']}" alt="Scratching Tower" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;filter:drop-shadow(0 2px 1px rgba(74,55,40,0.22))"/>`;
        }
        if (id === 'furn_cushion') {
          return `<img src="${BMW_ASSETS['furn_cushion']}" alt="Sushi Cushion" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;filter:drop-shadow(0 2px 1px rgba(74,55,40,0.22))"/>`;
        }
        if (id === 'furn_autopetter') {
          return `<img src="${BMW_ASSETS['furn_autopetter']}" alt="Auto-Petter Mk.I" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;filter:drop-shadow(0 2px 1px rgba(74,55,40,0.22))"/>`;
        }
        if (id === 'furn_laser') {
          return `<img src="${BMW_ASSETS['toy_laser_v5']}" alt="Laser Turret" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;filter:drop-shadow(0 2px 1px rgba(74,55,40,0.22))"/>`;
        }
        if (id === 'furn_cubicle') {
          return `<img src="${BMW_ASSETS['toy_cubicle_v5']}" alt="Cardboard Cubicle" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;filter:drop-shadow(0 2px 1px rgba(74,55,40,0.22))"/>`;
        }
        if (id === 'furn_poster_vip') {
          return `<img src="${BMW_ASSETS['prop_poster_v5']}" alt="Big Whisker Portrait" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;filter:drop-shadow(0 2px 1px rgba(74,55,40,0.22))"/>`;
        }
        return `<img src="${BMW_ASSETS['furn_server']}" alt="Heated Server Rack" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;filter:drop-shadow(0 2px 1px rgba(74,55,40,0.22))"/>`;
      }

      function pixelDishSVG(dishId, size = 34, artKey = null) {
        const src = (artKey && BMW_ASSETS['dish_' + artKey])
          || BMW_ASSETS['dish_' + dishId]
          || BMW_ASSETS['dish_salmon'];
        return `<img src="${src}" alt="${artKey || dishId}" style="width:${size}px;height:${Math.round(size * 0.82)}px;object-fit:contain;display:block;pointer-events:none" />`;
      }

      function _legacyPixelDishSVG(dishId, size = 34) {
        const h = Math.round(size * 0.72);
        if (dishId === 'salmon') {
          return `<svg width="${size}" height="${h}" viewBox="0 0 14 10" shape-rendering="crispEdges" style="display:block">
            <rect x="2" y="5" width="10" height="4" fill="#FFFDF9"/>
            <rect x="1" y="2" width="12" height="4" fill="#F68E73"/>
            <rect x="2" y="1" width="10" height="1" fill="#F68E73"/>
            <rect x="3" y="2" width="1" height="3" fill="#FFE6DC"/>
            <rect x="6" y="2" width="1" height="3" fill="#FFE6DC"/>
            <rect x="9" y="2" width="1" height="3" fill="#FFE6DC"/>
            <rect x="2" y="9" width="10" height="1" fill="#4A3728" opacity="0.25"/>
          </svg>`;
        }
        if (dishId === 'tamago') {
          return `<svg width="${size}" height="${h}" viewBox="0 0 14 10" shape-rendering="crispEdges" style="display:block">
            <rect x="2" y="5" width="10" height="4" fill="#FFFDF9"/>
            <rect x="1" y="2" width="12" height="4" fill="#F5D376"/>
            <rect x="2" y="1" width="10" height="1" fill="#F9E29C"/>
            <rect x="6" y="1" width="2" height="8" fill="#3B423F"/>
          </svg>`;
        }
        return `<svg width="${size}" height="${h}" viewBox="0 0 16 12" shape-rendering="crispEdges" style="display:block">
          <!-- Back Maki Piece -->
          <rect x="5" y="1" width="6" height="5" fill="#2B3D32"/>
          <rect x="6" y="2" width="4" height="3" fill="#FFFDF9"/>
          <rect x="7" y="3" width="2" height="1" fill="#D94B4B"/>
          <!-- Left Maki Piece -->
          <rect x="1" y="4" width="6" height="6" fill="#2B3D32"/>
          <rect x="2" y="3" width="4" height="1" fill="#2B3D32"/>
          <rect x="2" y="5" width="4" height="4" fill="#FFFDF9"/>
          <rect x="3" y="6" width="2" height="2" fill="#D94B4B"/>
          <rect x="3" y="6" width="1" height="1" fill="#F79D9D"/>
          <!-- Right Maki Piece -->
          <rect x="9" y="4" width="6" height="6" fill="#2B3D32"/>
          <rect x="10" y="3" width="4" height="1" fill="#2B3D32"/>
          <rect x="10" y="5" width="4" height="4" fill="#FFFDF9"/>
          <rect x="11" y="6" width="2" height="2" fill="#D94B4B"/>
          <rect x="11" y="6" width="1" height="1" fill="#F79D9D"/>
          <rect x="7" y="9" width="2" height="1" fill="#88C9A1"/>
        </svg>`;
      }

      function pixelPfpSVG(cat, unlocked = true, size = 46) {
        const bg = !unlocked ? '#DDD5C7' : cat.grade === 'S' ? '#FCE39D' : cat.grade === 'A' ? '#C8E6D5' : '#EFE6D5';
        const border = !unlocked ? '#4A3728' : cat.grade === 'S' ? '#D49A2A' : cat.grade === 'A' ? '#4B8F6B' : '#4A3728';
        const fur = unlocked ? cat.body : '#9E9488';
        const ear = unlocked ? cat.accent : '#8A8075';
        const dark = unlocked && (cat.id === 'ink' || cat.id === 'soot');
        const eye = dark ? '#FFF9F0' : '#4A3728';

        let accPixels = '';
        if (unlocked) {
          if (cat.acc === 'tie') accPixels = '<rect x="5" y="10" width="2" height="2" fill="#E05A47"/>';
          else if (cat.acc === 'beret') accPixels = '<rect x="3" y="2" width="6" height="1" fill="#D95D5D"/>';
          else if (cat.acc === 'hardhat') accPixels = '<rect x="3" y="2" width="6" height="1" fill="#F4C44E"/>';
          else if (cat.acc === 'visor') accPixels = '<rect x="3" y="3" width="6" height="1" fill="#88C9A1"/>';
          else if (cat.acc === 'scarf') accPixels = '<rect x="3" y="10" width="6" height="1" fill="#88C9A1"/>';
          else if (cat.acc === 'medal') accPixels = '<rect x="5" y="10" width="2" height="2" fill="#F4C44E"/>';
          else if (cat.acc === 'monocle') accPixels = '<rect x="7" y="5" width="2" height="2" fill="none" stroke="#D4A359" stroke-width="0.7"/>';
          else if (cat.acc === 'headset') accPixels = '<rect x="1" y="5" width="1" height="3" fill="#88C9A1"/><rect x="10" y="5" width="1" height="3" fill="#88C9A1"/>';
          if (cat.grade === 'S') accPixels += '<rect x="4" y="1" width="4" height="1" fill="#E0A42B"/>';
        }

        let patPixels = '';
        if (unlocked) {
          if (cat.pattern === 'calico' || cat.pattern === 'tortie') patPixels = `<rect x="7" y="4" width="3" height="2" fill="${cat.accent}"/>`;
          else if (cat.pattern === 'tuxedo' || cat.pattern === 'bicolor') patPixels = `<rect x="4" y="8" width="4" height="2" fill="#FFFDF9"/>`;
          else if (cat.pattern === 'siamese') patPixels = `<rect x="4" y="5" width="4" height="3" fill="#7C6253"/>`;
        }

        return `<svg width="${size}" height="${size}" viewBox="0 0 12 12" shape-rendering="crispEdges" style="border:2.5px solid ${border};border-radius:9px;flex-shrink:0">
          <rect width="12" height="12" fill="${bg}"/>
          ${unlocked && cat.grade === 'S' ? '<rect x="1" y="1" width="1" height="1" fill="#FFFDF9"/><rect x="10" y="1" width="1" height="1" fill="#FFFDF9"/>' : ''}
          <rect x="2" y="2" width="2" height="2" fill="${fur}"/>
          <rect x="8" y="2" width="2" height="2" fill="${ear}"/>
          <rect x="2" y="4" width="8" height="6" fill="${fur}"/>
          <rect x="3" y="3" width="6" height="1" fill="${fur}"/>
          ${patPixels}
          <rect x="4" y="6" width="1" height="1" fill="${eye}"/>
          <rect x="7" y="6" width="1" height="1" fill="${eye}"/>
          ${unlocked ? '<rect x="3" y="7" width="1" height="1" fill="#F6A896"/><rect x="8" y="7" width="1" height="1" fill="#F6A896"/>' : ''}
          ${accPixels}
        </svg>`;
      }

      const CAT_IMG_MAP = {
        mochi: BMW_ASSETS['cat_mochi'],
        ink: BMW_ASSETS['cat_ink'],
        yuzu: BMW_ASSETS['cat_yuzu'],
        albus: BMW_ASSETS['cat_albus'],
        biscuit: BMW_ASSETS['cat_biscuit'],
        nori: BMW_ASSETS['cat_nori'],
        soot: BMW_ASSETS['cat_soot'],
        wasabi: BMW_ASSETS['cat_matcha'],
        tofu: BMW_ASSETS['cat_albus'],
        ponzu: BMW_ASSETS['cat_biscuit'],
        matcha: BMW_ASSETS['cat_matcha'],
        sesame: BMW_ASSETS['cat_nori'],
        wizard: BMW_ASSETS['cat_wizard'],
        ramsay: BMW_ASSETS['cat_ramsay'],
        ghost: BMW_ASSETS['cat_ghost'],
        disco: BMW_ASSETS['cat_disco'],
        toner: BMW_ASSETS['cat_toner'],
        bloop: BMW_ASSETS['cat_bloop'],
        mochi9: BMW_ASSETS['cat_mochi9'],
        overlord: BMW_ASSETS['cat_overlord'],
      };

      const EXTRA_CAT_SVGS = {};

      // Pose pictures. Each one is a single cat's own art (Mochi's calico, Ink's beret, Yuzu's ginger
      // stripes), so it is only ever shown for that cat. See the per-cat animation script above.
      const CAT_POSE_ART = {
        mochi_petting: BMW_ASSETS['mochi_petting'],
        mochi_zoom: BMW_ASSETS['mochi_zoom'],
        mochi_box: BMW_ASSETS['mochi_box'],
        mochi_eating: BMW_ASSETS['mochi_eating'],
        mochi_angry: BMW_ASSETS['mochi_angry'],
        ink_laser: BMW_ASSETS['ink_laser'],
        yuzu_nap: BMW_ASSETS['yuzu_nap'],
      };
      // Which animation each game mood plays.
      const RIG_MOOD = {
        waiting: 'idle', happy: 'idle', eating: 'eating', angry: 'grumpy', frustrated: 'impatient',
        held: 'held', squished: 'held', sleeping: 'asleep', server_nap: 'asleep', petting: 'petted',
        box: 'box', server: 'server', mitten: 'mitten', laser: 'laser', drone: 'drone',
        squish: 'squish', zoom: 'zoom', hide: 'hide',
        ch_love: 'petted', ch_eat: 'eating', ch_angry: 'grumpy', ch_zoom: 'play', ch_box: 'hide', ch_sleeping: 'asleep',
      };

      // Pip, Miso, Kaviar and Empress have no painted sprite, so they use their own drawn design
      // (hard hat, scarf, medal, crown and cape) instead of borrowing Mochi's picture.
      const DRAWN_CATS = ['pip', 'miso', 'kaviar', 'empress'];
      function drawnCatSrc(cat, mood) {
        const svg = _legacyCatSVG(cat, mood, 200).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" ');
        return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      }

      // Per-cat toy animations rendered through rigSVG so each cat keeps its own coat & accessories.
      const CAT_TOY_ACTION_SPRITES_ENABLED = true;

      // House (sanctuary) cats are drawn bigger so they read clearly on a phone.
      const HOUSE_CAT_PX = 132;
      function houseCatMaxLeftPct() {
        const st = document.getElementById('houseStage');
        const w = st ? st.getBoundingClientRect().width : 360;
        return Math.max(20, 100 - ((HOUSE_CAT_PX + 8) / Math.max(1, w)) * 100);
      }
      function houseCatRandLeft() {
        const m = houseCatMaxLeftPct();
        return Math.round(2 + Math.random() * (m - 2));
      }

      function catSVG(cat, mood = 'waiting', size = 76) {
        if (EXTRA_CAT_SVGS[cat.id]) return EXTRA_CAT_SVGS[cat.id](size);
        const shiny = CH.shinyFilter(cat.id);
        const glow = mood === 'angry' ? 'drop-shadow(0 0 6px rgba(224,90,71,0.85))' : '';
        if (RIG_CATS[cat.id]) {
          rigInit(Object.assign({}, CAT_IMG_MAP, CAT_POSE_ART));
          return rigSVG(cat.id, RIG_MOOD[mood] || 'idle', size, { filter: (shiny + glow).trim() });
        }
        const drawn = mood === 'held' ? 'frustrated' : (mood === 'petting' || mood.startsWith('ch_')) ? 'happy' : mood;
        const filter = glow || (mood === 'squished' ? 'drop-shadow(0 2px 2px rgba(74,55,40,0.35))' : 'drop-shadow(0 2px 1px rgba(74,55,40,0.18))');
        return `<img src="${drawnCatSrc(cat, drawn)}" alt="${cat.name}" draggable="false" style="width:${size}px;height:${size}px;object-fit:contain;display:block;pointer-events:none;filter:${shiny}${filter}" />`;
      }

      function _legacyCatSVG(cat, mood = 'waiting', size = 76) {
        const dark = cat.id === 'ink' || cat.id === 'soot';
        const ink = '#4A3728';
        const eyeColor = dark ? '#FFF9F0' : ink;
        const catchColor = dark ? '#4A3728' : '#FFFFFF';
        const noseColor = dark ? '#F7B2A8' : '#F28F82';
        const isAngry = mood === 'angry';

        // Ears (airplane ears when angry!)
        const leftEarColor = cat.pattern === 'siamese' ? '#6D5447' : cat.body;
        const rightEarColor = (cat.pattern === 'calico' || cat.pattern === 'tortie')
          ? cat.accent
          : (cat.pattern === 'siamese' ? '#6D5447' : cat.body);
        const earsSvg = isAngry
          ? `<path d="M29 33 Q12 24, 17 19 Q24 17, 40 24 Z" fill="${leftEarColor}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
             <path d="M27 30 Q18 24, 21 21 Q26 20, 35 24 Z" fill="#F7B7B0" opacity="0.8"/>
             <path d="M75 33 Q92 24, 87 19 Q80 17, 64 24 Z" fill="${rightEarColor}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
             <path d="M77 30 Q86 24, 83 21 Q78 20, 69 24 Z" fill="#F7B7B0" opacity="0.8"/>`
          : `<path d="M29 33 Q24 14, 34 15 Q41 16, 45 23 Z" fill="${leftEarColor}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
             <path d="M31 29 Q29 19, 34 19 Q38 20, 41 24 Z" fill="#F7B7B0" opacity="0.82"/>
             <path d="M75 33 Q80 14, 70 15 Q63 16, 59 23 Z" fill="${rightEarColor}" stroke="${ink}" stroke-width="2.8" stroke-linejoin="round"/>
             <path d="M73 29 Q75 19, 70 19 Q66 20, 63 24 Z" fill="#F7B7B0" opacity="0.82"/>`;

        // Tail (curled Neko tail with tabby stripes or Siamese dark tip)
        const tailBase = cat.pattern === 'siamese' ? '#6D5447' : (cat.pattern === 'calico' ? '#E89B5B' : cat.body);
        const tailStripes = (cat.pattern === 'tabby' || cat.pattern === 'ginger')
          ? `<path d="M88 68 L93 64 M91 58 L96 56 M89 49 L93 47" stroke="${cat.accent}" stroke-width="2.4" stroke-linecap="round"/>`
          : '';
        const tailSvg = `<path d="M77 73 C93 73, 100 59, 95 49 C92 43, 84 44, 85 50 C85 54, 89 58, 84 64 C81 67, 77 67, 74 66" fill="${tailBase}" stroke="${ink}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>${tailStripes}`;

        // Markings (drawn inside body before outline stroke so they stay super crisp)
        let markings = '';
        if (cat.pattern === 'calico') {
          markings = `
            <path d="M55 20 C68 21, 77 29, 77 41 C69 43, 60 36, 55 20 Z" fill="#E89B5B"/>
            <path d="M24 55 C31 53, 38 61, 35 72 C27 73, 22 65, 24 55 Z" fill="#5C473C"/>
            <ellipse cx="73" cy="70" rx="7" ry="6" fill="#E89B5B" opacity="0.9"/>`;
        } else if (cat.pattern === 'tortie') {
          markings = `
            <path d="M53 20 C67 22, 76 30, 77 42 C68 43, 59 35, 53 20 Z" fill="#E59F65"/>
            <path d="M24 56 C32 53, 39 62, 35 74 C27 74, 22 66, 24 56 Z" fill="#F4D37B" opacity="0.82"/>
            <ellipse cx="72" cy="68" rx="6" ry="5" fill="#E59F65" opacity="0.85"/>`;
        } else if (cat.pattern === 'tuxedo') {
          markings = `
            <ellipse cx="52" cy="48" rx="13" ry="8.5" fill="#FFFDF9"/>
            <path d="M39 54 Q52 51 65 54 C67 70, 62 84, 52 85 C42 84, 37 70, 39 54 Z" fill="#FFFDF9"/>`;
        } else if (cat.pattern === 'bicolor') {
          markings = `
            <path d="M52 38 L66 53 C68 69, 62 84, 52 85 C42 84, 36 69, 38 53 Z" fill="#FFFDF9"/>`;
        } else if (cat.pattern === 'siamese') {
          markings = `
            <ellipse cx="52" cy="43" rx="16" ry="11" fill="#7C6253" opacity="0.88"/>
            <ellipse cx="52" cy="44" rx="11" ry="7.5" fill="#6D5447" opacity="0.55"/>`;
        } else if (cat.pattern === 'spot') {
          markings = `
            <circle cx="34" cy="31" r="6.5" fill="#D6A77A" opacity="0.88"/>
            <circle cx="72" cy="66" r="7.5" fill="#D6A77A" opacity="0.88"/>
            <circle cx="31" cy="70" r="4.5" fill="#D6A77A" opacity="0.75"/>`;
        } else if (cat.pattern === 'tabby' || cat.pattern === 'ginger') {
          markings = `
            <path d="M46 21 L47 28 M52 20 L52 29 M58 21 L57 28" stroke="${cat.accent}" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M27 38 L33 39 M27 43 L32 43 M77 38 L71 39 M77 43 L72 43" stroke="${cat.accent}" stroke-width="2.2" stroke-linecap="round"/>
            <ellipse cx="52" cy="71" rx="17" ry="11" fill="#FFFDF9" opacity="0.45"/>`;
        } else if (cat.body === '#FFFFFF') {
          // White VIP soft cheek fluff & warm belly tint
          markings = `
            <ellipse cx="52" cy="71" rx="18" ry="11" fill="#FAF3E6" opacity="0.75"/>`;
        } else {
          markings = `<ellipse cx="52" cy="71" rx="17" ry="10" fill="#FFFFFF" opacity="0.16"/>`;
        }

        // Expressions
        let eyes = `
          <circle cx="41" cy="41" r="3.2" fill="${eyeColor}"/>
          <circle cx="40" cy="39.8" r="1.1" fill="${catchColor}"/>
          <circle cx="63" cy="41" r="3.2" fill="${eyeColor}"/>
          <circle cx="62" cy="39.8" r="1.1" fill="${catchColor}"/>`;
        let mouth = `<path d="M47 48.5 Q49.5 51.5 52 48.5 Q54.5 51.5 57 48.5" fill="none" stroke="${eyeColor}" stroke-width="2.1" stroke-linecap="round"/>`;
        let blushOpacity = '0.72';

        if (mood === 'happy') {
          eyes = `
            <path d="M36.5 42 Q41 36.5 45.5 42" fill="none" stroke="${eyeColor}" stroke-width="2.7" stroke-linecap="round"/>
            <path d="M58.5 42 Q63 36.5 67.5 42" fill="none" stroke="${eyeColor}" stroke-width="2.7" stroke-linecap="round"/>`;
          blushOpacity = '0.92';
        } else if (mood === 'sleeping') {
          eyes = `
            <path d="M37 41 Q41 44 45 41" fill="none" stroke="${eyeColor}" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M59 41 Q63 44 67 41" fill="none" stroke="${eyeColor}" stroke-width="2.5" stroke-linecap="round"/>`;
          mouth = `<path d="M49 49 Q52 50.8 55 49" fill="none" stroke="${eyeColor}" stroke-width="2" stroke-linecap="round"/>`;
        } else if (mood === 'frustrated') {
          eyes = `
            <path d="M36 37.5 L45 40 M68 37.5 L59 40" stroke="${eyeColor}" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="41" cy="42.2" r="2.5" fill="${eyeColor}"/>
            <circle cx="63" cy="42.2" r="2.5" fill="${eyeColor}"/>`;
          mouth = `<path d="M47.5 50 Q52 47.8 56.5 50" fill="none" stroke="${eyeColor}" stroke-width="2.1" stroke-linecap="round"/>`;
        } else if (mood === 'angry') {
          eyes = `
            <path d="M35.5 36.5 L45.5 41 M68.5 36.5 L58.5 41" stroke="#E05A47" stroke-width="2.9" stroke-linecap="round"/>
            <circle cx="41" cy="42.5" r="2.6" fill="${eyeColor}"/>
            <circle cx="40.2" cy="41.6" r="0.9" fill="${catchColor}"/>
            <circle cx="63" cy="42.5" r="2.6" fill="${eyeColor}"/>
            <circle cx="62.2" cy="41.6" r="0.9" fill="${catchColor}"/>`;
          mouth = `<path d="M46.5 51 Q52 46.8 57.5 51" fill="none" stroke="#E05A47" stroke-width="2.4" stroke-linecap="round"/>`;
          blushOpacity = '0.9';
        } else if (mood === 'squished') {
          eyes = `
            <circle cx="40" cy="41" r="5.2" fill="#FFFDF9" stroke="${ink}" stroke-width="2.1"/>
            <circle cx="40.8" cy="41" r="2" fill="${ink}"/>
            <circle cx="39.8" cy="39.8" r="0.8" fill="#FFFFFF"/>
            <circle cx="64" cy="41" r="5.2" fill="#FFFDF9" stroke="${ink}" stroke-width="2.1"/>
            <circle cx="63.2" cy="41" r="2" fill="${ink}"/>
            <circle cx="62.2" cy="39.8" r="0.8" fill="#FFFFFF"/>`;
          mouth = `<ellipse cx="52" cy="50.5" rx="4.2" ry="3.2" fill="#F28F82" stroke="${ink}" stroke-width="2"/>`;
        }

        // Accessories & Grade A/S flair
        const sAura = cat.grade === 'S'
          ? `<circle cx="52" cy="52" r="41" fill="#FCE39D" opacity="0.3"/>
             <path d="M12 24 L14 19 L16 24 L21 26 L16 28 L14 33 L12 28 L7 26 Z" fill="#F4C44E" stroke="${ink}" stroke-width="1.2"/>
             <path d="M88 21 L89.5 17 L91 21 L95 22.5 L91 24 L89.5 28 L88 24 L84 22.5 Z" fill="#F4C44E" stroke="${ink}" stroke-width="1.2"/>`
          : '';
        const cape = cat.acc === 'cape'
          ? `<path d="M22 55 C14 67, 15 80, 27 83 L77 83 C89 80, 90 67, 82 55 Z" fill="#C84B4B" stroke="${ink}" stroke-width="2.6" stroke-linejoin="round"/>`
          : '';
        const aCollar = (cat.grade === 'A' && cat.acc !== 'scarf' && cat.acc !== 'medal')
          ? `<path d="M35 55 Q52 61 69 55" fill="none" stroke="#D4A359" stroke-width="2.8" stroke-linecap="round"/>`
          : '';

        let accSvg = '';
        if (cat.acc === 'tie') {
          accSvg = `<path d="M49 56 L55 56 L56.5 69 L52 74 L47.5 69 Z" fill="#E05A47" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/><rect x="48.5" y="54.5" width="7" height="3.5" rx="1.5" fill="#E05A47" stroke="${ink}" stroke-width="1.8"/>`;
        } else if (cat.acc === 'beret') {
          accSvg = `<path d="M33 21 C38 10, 65 10, 71 20 C62 23, 42 23, 33 21 Z" fill="#D95D5D" stroke="${ink}" stroke-width="2.4" stroke-linejoin="round"/><path d="M51 11 L53 8" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>`;
        } else if (cat.acc === 'monocle') {
          accSvg = `<circle cx="63" cy="41" r="6.6" fill="#E6F4F1" fill-opacity="0.45" stroke="#D4A359" stroke-width="2.2"/><path d="M69 44 Q73 52 72 60" fill="none" stroke="#D4A359" stroke-width="1.5" stroke-linecap="round"/>`;
        } else if (cat.acc === 'visor') {
          accSvg = `<path d="M34 25 Q52 17 70 25 L67 30 Q52 25 37 30 Z" fill="#88C9A1" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
        } else if (cat.acc === 'hardhat') {
          accSvg = `<path d="M35 23 C36 12, 68 12, 69 23 L74 24.5 L30 24.5 Z" fill="#F4C44E" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
        } else if (cat.acc === 'scarf') {
          accSvg = `<path d="M34 54 Q52 61 70 54 L68 61 Q52 67 36 61 Z" fill="#88C9A1" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/><path d="M61 59 L66 71 L60 72 L56 61 Z" fill="#88C9A1" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>`;
        } else if (cat.acc === 'headset') {
          accSvg = `<path d="M27 40 C27 17, 77 17, 77 40" fill="none" stroke="${ink}" stroke-width="2.4"/><rect x="23" y="36" width="6" height="10" rx="3" fill="#88C9A1" stroke="${ink}" stroke-width="2"/><rect x="75" y="36" width="6" height="10" rx="3" fill="#88C9A1" stroke="${ink}" stroke-width="2"/>`;
        } else if (cat.acc === 'medal') {
          accSvg = `<path d="M44 55 L52 63 L60 55" fill="none" stroke="#E05A47" stroke-width="2.6" stroke-linecap="round"/><circle cx="52" cy="67" r="4.6" fill="#F4C44E" stroke="${ink}" stroke-width="2"/>`;
        } else if (cat.acc === 'cape') {
          accSvg = `<circle cx="52" cy="57" r="3" fill="#F4C44E" stroke="${ink}" stroke-width="1.6"/>`;
        }
        if (cat.acc === 'crown' || cat.acc === 'cape' || cat.grade === 'S') {
          accSvg += `<path d="M41 21 L44 10 L52 16.5 L60 10 L63 21 Z" fill="#F4C44E" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>`;
        }

        const pawColor = (cat.pattern === 'tuxedo' || cat.pattern === 'bicolor')
          ? '#FFFDF9'
          : (cat.pattern === 'siamese' ? '#6D5447' : cat.body);

        const bodyPath = 'M52 20 C67 20, 77 28, 77 41 C77 48, 74 52, 72 54 C79 59, 83 68, 81 77 C79 84, 68 86, 52 86 C36 86, 25 84, 23 77 C21 68, 25 59, 32 54 C30 52, 27 48, 27 41 C27 28, 37 20, 52 20 Z';

        return `<svg width="${size}" height="${size}" viewBox="0 0 110 98" style="filter:drop-shadow(0 2px 1px rgba(74,55,40,0.14))">
          ${sAura}
          <ellipse cx="52" cy="88" rx="31" ry="6.5" fill="${ink}" opacity="0.13"/>
          ${tailSvg}
          ${cape}
          ${earsSvg}
          <!-- Plump Neko Atsume Head & Pear-Loaf Body -->
          <path d="${bodyPath}" fill="${cat.body}"/>
          ${markings}
          ${cat.grade !== 'C' ? '<path d="M36 27 Q47 22 60 24" fill="none" stroke="#FFFFFF" stroke-width="2.6" opacity="0.48" stroke-linecap="round"/>' : ''}
          <path d="${bodyPath}" fill="none" stroke="${ink}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Whiskers -->
          <path d="M26 44 L15 42 M26 48.5 L15 50 M78 44 L89 42 M78 48.5 L89 50" stroke="${ink}" stroke-width="1.9" stroke-linecap="round"/>
          <!-- Face -->
          ${eyes}
          <polygon points="49.5,44 54.5,44 52,46.8" fill="${noseColor}"/>
          ${mouth}
          <ellipse cx="34" cy="46.5" rx="4.6" ry="2.5" fill="#F6A896" opacity="${blushOpacity}"/>
          <ellipse cx="70" cy="46.5" rx="4.6" ry="2.5" fill="#F6A896" opacity="${blushOpacity}"/>
          ${aCollar}
          ${accSvg}
          <!-- Tucked Little Paws with Delicate Toe Lines -->
          <ellipse cx="40" cy="84" rx="7.5" ry="4.5" fill="${pawColor}" stroke="${ink}" stroke-width="2.4"/>
          <path d="M38 82.5 L38 86 M42 82.5 L42 86" stroke="${ink}" stroke-width="1.3" stroke-linecap="round" opacity="0.55"/>
          <ellipse cx="64" cy="84" rx="7.5" ry="4.5" fill="${pawColor}" stroke="${ink}" stroke-width="2.4"/>
          <path d="M62 82.5 L62 86 M66 82.5 L66 86" stroke="${ink}" stroke-width="1.3" stroke-linecap="round" opacity="0.55"/>
        </svg>`;
      }

      // Same icons as the Sushi Shift ingredient belts, so you can follow an item from factory to restaurant.
      const ING_ICONS = { rice: '🍚', salmon: SALMON_ICON, egg: '🍳', tuna: TUNA_ICON, nori: '🌿', uni: UNI_ICON };
      function updateHud() {
        document.getElementById('chipsPill').textContent = `🐟 ${state.chips}`;
        document.getElementById('vouchersPill').textContent = `🎟️ ${state.vouchers}`;
        const lTabs = document.getElementById('landscapeTabs');
        lTabs.style.display = state.mode === 'landscape' ? 'flex' : 'none';
        const tBtn = document.getElementById('tabToggleBtn');
        if (tBtn) {
          tBtn.className = `tab-pill ${state.landscapeTab === 'shift' ? 'active-factory' : 'active-shift'}`;
          tBtn.textContent = state.landscapeTab === 'shift' ? '⚙️ Factory' : '🍣 Sushi Shift';
        }
        const unclaimed = state.memos.filter(m => m.progress >= m.goal && !m.claimed).length;
        document.getElementById('modeBtn').textContent = state.mode === 'landscape'
          ? `🏠 Hub${unclaimed > 0 ? ' 🔴' : ''}`
          : '🍣 Shift';
      }

      // === RENDER FULL SHELL ON TAB/MODE SWITCH ===
      function renderScreen() {
        updateHud();
        const frame = document.getElementById('frame');
        frame.className = 'frame';
        const main = document.getElementById('main');

        if (state.mode === 'landscape') {
          if (state.landscapeTab === 'shift') {
            const isRush = state.quota >= 75;
            const capCost = 35 + Math.max(0, state.stockCap - 10) * 5;
            const dm = getDemandMeta();
            const econMod = (window.ECON && typeof ECON.modifier === 'function') ? ECON.modifier() : null;
            const inspectOn = !!(window.ECON && typeof ECON.isInspectionActive === 'function' && ECON.isInspectionActive());
            const hasUni = (state.stock.uni || 0) > 0;
            const pantryKeys = hasUni ? ['rice', 'salmon', 'egg', 'tuna', 'nori', 'uni'] : ['rice', 'salmon', 'egg', 'tuna', 'nori'];
            main.innerHTML = `
              <div class="wall" id="shiftWall" style="${isRush ? 'background:#FCE39D;box-shadow:inset 0 0 0 2px var(--alert)' : ''}">
                <div class="poster" id="shiftPoster" role="button" onclick="explainQuota()" title="What is the Purr Quota?" style="cursor:pointer;display:flex;align-items:center;gap:8px;flex:1;min-width:0;height:54px;box-sizing:border-box;overflow:hidden;${isRush ? 'background:#FFF4E0;border-color:var(--alert)' : ''}"><img src="${BMW_ASSETS['shift_poster']}" style="width:30px;height:36px;object-fit:contain;flex-shrink:0" alt="Big Whisker Poster" /><div>
                  <small id="posterSub" style="white-space:nowrap">${quotaSub(isRush)}</small>
                  <strong id="quotaText" style="white-space:nowrap">PURR QUOTA ${Math.min(100, Math.round(state.quota))}%</strong><div class="quota-bar"><i id="quotaFill" style="width:${Math.min(100, state.quota)}%"></i></div></div><img src="${BMW_ASSETS['shift_siren']}" style="width:26px;height:26px;object-fit:contain;flex-shrink:0;visibility:${isRush ? 'visible' : 'hidden'}" id="rushSiren" alt="Rush Siren" />
                </div>
                <div style="display:flex;align-items:center;gap:6px">
                  <span id="streakBadge" class="pill" style="display:none;background:#FCE39D;color:#B8291E;font-size:13px">🔥 x0</span>
                  <button type="button" style="background:#FCE39D;padding:6px 10px;font-size:13px;min-height:42px" onclick="openCookbook()">📖 Recipes</button>
                </div>
              </div>
              <div class="shop-title-sign" style="display:flex;align-items:center;justify-content:space-between;gap:6px">
                <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">🍣 BRAVE MEW WORLD</span>
                <button type="button" id="dailyModPill" class="daily-mod-pill" style="display:${econMod ? 'inline-flex' : 'none'}" onclick="window.ECON && ECON.openPaper()">${econMod ? `📰 ${econMod.title}` : ''}</button>
              </div>
              <div id="inspectAlert" class="inspect-alert" style="display:${inspectOn ? 'flex' : 'none'}">
                <img src="${BMW_ASSETS['prop_cctv'] || BMW_ASSETS['shift_siren']}" alt="CCTV" />
                <span>🚨 MINISTRY INSPECTION</span>
                <img src="${BMW_ASSETS['shift_siren']}" alt="Siren" />
              </div>
              <div class="belt-wrap" style="margin-top:4px">
                <div class="chute-feed" id="chuteFeed" onclick="state.landscapeTab='factory';renderScreen()" title="Open the Factory"></div>
                <div class="caution"></div>
                <div class="belt belt-factory" id="beltFactory0"><span class="belt-label">⚙️ FACTORY BELT</span></div>
                <div class="caution"></div>
              </div>
              <div class="cats-row">
                ${state.seats.map((s, i) => {
                  const cat = CATS.find(c => c.id === s.catId) || CATS[0];
                  return `<div class="seat" id="seat-${i}">
                    <div class="bubble ${s.mega ? 'mega-order' : ''}" id="bubble-${i}">
                      <span id="craving-${i}">${pixelDishSVG(s.craving, 28)}</span>
                      <div class="pbar"><div id="pfill-${i}" class="pfill" style="width:${s.patience}%"></div></div>
                    </div>
                    <div id="emote-${i}" class="seat-emote" style="display:none"></div>
                    <div id="catsvg-${i}">${catSVG(cat, s.mood, 92)}</div>
                    <span class="nametag" id="nametag-${i}">${getCatName(cat)}</span>
                  </div>`;
                }).join('')}
              </div>
              <div class="belt-wrap">
                <div class="caution"></div>
                <div class="belt" id="beltDishes"><span class="belt-label">🔪 YOUR SUSHI BELT</span></div>
                <div class="caution"></div>
              </div>
              <div class="demand-panel" id="demandPanel" onclick="explainDemand()" title="Ministry demand: what new cats will crave" style="margin-top:6px">${demandPanelHtml()}</div>
              <div class="belt-wrap">
                <div class="caution"></div>
                <div class="pantry">
                  <div class="pantry-head"><span>🧺 PANTRY · tap to add to the Chef's Mat</span><button type="button" class="pantry-restock" onclick="restockAllIngredients()">📦 Fill all 🐟10</button></div>
                  <div class="pantry-row" id="pantryRow" style="${hasUni ? 'grid-template-columns:repeat(6,1fr)' : ''}">
                    ${pantryKeys.map(k => `<button type="button" class="pantry-btn" id="pbtn-${k}" onclick="addIngredient('${k}')"><span class="pi">${ING_ICONS[k]}</span><span class="pn">${ING_NAMES[k]}</span><span class="pc" id="stk-${k}">${state.stock[k] ?? 0}</span></button>`).join('')}
                  </div>
                </div>
                <div class="caution"></div>
              </div>
              <div class="controls">
                <div id="prepMatDrop" ondragover="event.preventDefault();this.style.background='#D8EFE2'" ondragleave="this.style.background='#FFFDF9'" ondrop="event.preventDefault();this.style.background='#FFFDF9';addIngredient(event.dataTransfer.getData('text/plain'))" style="display:flex;flex-direction:column;gap:8px;background:#FFFDF9;border:2.5px dashed var(--ink);border-radius:14px;padding:10px 12px;transition:background 0.15s">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                    <div id="prepMatText" style="font-family:monospace;font-size:14px;font-weight:900">🔪 CHEF'S MAT: Tap ingredients in the pantry!</div>
                  </div>
                  <div style="display:flex;gap:8px;justify-content:flex-end">
                    <button type="button" style="flex:0 0 auto;background:#EFE6D5" onclick="clearPrepMat()">🗑️ Clear</button>
                    <button type="button" id="cookComboBtn" style="flex:1;background:var(--salmon);font-size:15px" onclick="cookFromPrepMat()">🔪 COOK SUSHI!</button>
                  </div>
                </div>
              </div>
            `;
            updateShiftLiveDOM();
          } else {
            FAC.render(main);
          }
        } else {
          renderPortraitHub(main);
        }
      }

      // === PHASE 2: PORTRAIT HUB (ROSTER, HOUSE DECORATOR, CAPSULE, MEMOS) ===
      function renderPortraitHub(main) {
        const unclaimed = state.memos.filter(m => m.progress >= m.goal && !m.claimed).length;
        main.innerHTML = `
          <div class="subtabs">
            <button class="${state.subTab==='cats'?'active':''}" onclick="setSubTab('cats')">🐾 Roster</button>
            <button class="${state.subTab==='house'?'active':''}" onclick="setSubTab('house')">🏠 House</button>
            <button class="${state.subTab==='gacha'?'active':''}" onclick="setSubTab('gacha')">🎰 Capsule</button>
            <button class="${state.subTab==='memos'?'active':''}" onclick="setSubTab('memos')">📋 Memos${unclaimed>0?' 🔴':''}</button>
          </div>
          <div class="scroll" id="portraitScroll"></div>
        `;
        const sc = document.getElementById('portraitScroll');

        if (state.subTab === 'cats') {
          const rf = state.rosterFilter || 'owned';
          const filteredCats = CATS.filter(c => {
            const ok = state.unlocked.includes(c.id);
            if (rf === 'owned') return ok;
            if (rf === 'unowned') return !ok;
            return true;
          });
          sc.innerHTML = `
            <div class="card" style="background:#EFE6D5;display:flex;justify-content:space-between;align-items:center">
              <span style="font-family:monospace;font-size:11px;font-weight:900">CITIZENS: ${state.unlocked.length} / ${CATS.length}</span>
              <button style="background:var(--salmon);padding:4px 8px" onclick="setSubTab('gacha')">🎰 Roll (${state.vouchers} 🎟️)</button>
            </div>
            <div class="cat-tabs" style="grid-template-columns:repeat(3,1fr)">
              <button class="${rf==='all'?'active':''}" onclick="setRosterFilter('all')">All (${CATS.length})</button>
              <button class="${rf==='owned'?'active':''}" onclick="setRosterFilter('owned')">Owned (${state.unlocked.length})</button>
              <button class="${rf==='unowned'?'active':''}" onclick="setRosterFilter('unowned')">Unowned (${CATS.length - state.unlocked.length})</button>
            </div>
            ${filteredCats.length === 0 ? `<div class="card" style="text-align:center;font-family:monospace;font-size:11px">All ${CATS.length} Citizens recruited! Glory to the Felinocracy!</div>` : ''}
            ${filteredCats.map(c => {
              const ok = state.unlocked.includes(c.id);
              const badgeBg = c.grade === 'S' ? '#FCE39D' : c.grade === 'A' ? '#C8E6D5' : '#FAF3E6';
              return `<div class="card" style="display:flex;align-items:center;gap:10px;opacity:${ok?1:0.66}">
                ${pixelPfpSVG(c, ok, 48)}
                <div style="min-width:0;flex:1">
                  <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                    <span style="font-size:12px;font-weight:900">
                      ${ok ? getCatName(c) : '??? (Classified)'}
                      ${ok ? `<button type="button" style="padding:1px 5px;font-size:9px;margin-left:4px" onclick="renameCat('${c.id}')" title="Rename cat">✏️</button>` : ''}
                    </span>
                    <span class="pill" style="font-size:9px;background:${badgeBg}">GRADE ${c.grade} • ${c.rarity.toUpperCase()}</span>
                  </div>
                  <div style="font-size:10px;font-family:monospace;opacity:0.8">${c.title}</div>
                  ${ok ? `
                    <div style="display:flex;align-items:center;gap:5px;background:var(--cream);border-radius:6px;padding:2px 5px;margin-top:3px">
                      ${pixelDishSVG(c.fav, 18)}
                      <span style="font-family:monospace;font-size:9px;font-weight:800">${c.trait}</span>
                    </div>
                    <div style="font-size:10px;font-style:italic;margin-top:2px">"${c.quote}"</div>
                    ${CH.rosterLine(c.id)}
                  ` : ''}
                </div>
              </div>`;
            }).join('')}
          `;
        } else if (state.subTab === 'house') {
          CH.renderHouse(sc);
        } else if (state.subTab === 'gacha') {
          CH.renderCapsule(sc);
        } else {
          const allClaimed = state.memos.every(m => m.claimed);
          sc.innerHTML = `
            <div class="card" style="background:#EFE6D5;display:flex;justify-content:space-between;align-items:center">
              <div>
                <div style="font-size:12px;font-weight:900">📋 Daily Corporate Memos</div>
                <div style="font-size:10px;font-family:monospace">No streak stress — pure bite-sized rewards!</div>
              </div>
              ${allClaimed ? `<button style="background:var(--mustard)" onclick="refreshMemos()">🔄 New Memos</button>` : ''}
            </div>
            ${state.memos.map(m => {
              const ready = m.progress >= m.goal && !m.claimed;
              const pct = Math.min(100, Math.round((m.progress / m.goal) * 100));
              return `<div class="card">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px">
                  <div>
                    <div style="font-size:12px;font-weight:900">${m.title}</div>
                    <div style="font-size:10px;opacity:0.75">${m.sub}</div>
                  </div>
                  <span style="font-family:monospace;font-size:11px;font-weight:900">${Math.min(m.progress, m.goal)}/${m.goal}</span>
                </div>
                <div class="need-bar" style="margin:7px 0"><div class="need-fill" style="width:${pct}%"></div></div>
                <div style="display:flex;justify-content:space-between;align-items:center">
                  <span style="font-family:monospace;font-size:10px;font-weight:800">Reward: +${m.vouchers} 🎟️ & +${m.chips} 🐟</span>
                  <button ${!ready ? 'disabled' : ''} style="background:${m.claimed?'var(--cream)':ready?'var(--mint)':'#fff'}" onclick="claimMemo('${m.id}')">
                    ${m.claimed ? 'CLAIMED ✓' : ready ? 'CLAIM REWARD!' : 'IN PROGRESS'}
                  </button>
                </div>
              </div>`;
            }).join('')}
          `;
        }
      }

      // The line above the quota says what filling it gets you.
      function quotaSub(isRush) { return isRush ? '🚨 1.25× TIPS · 100% = 🎟️ ⓘ' : 'FILL IT: +1 🎟️ CAPSULE PULL ⓘ'; }
      window.explainQuota = () => {
        state.cookingOpen = true;   // pauses the belts, patience and the factory while you read
        document.getElementById('modalBg').classList.add('open');
        const row = (icon, text) => `<div style="display:flex;gap:8px;align-items:flex-start;text-align:left;font-size:13px;font-weight:700"><span>${icon}</span><span>${text}</span></div>`;
        document.getElementById('modalContent').innerHTML = `
          <div class="mama-banner"><strong>PURR QUOTA · ${Math.min(100, Math.round(state.quota))}%</strong></div>
          <div class="board" style="min-height:0;gap:8px">
            ${row('🍣', 'Every dish a cat eats fills it: Perfect +22%, Good +16%, Fair +10%, Bad +4%. Golden Mega orders and some cats add more.')}
            ${row('🎟️', '<b>At 100%</b> you get 1 ticket for one capsule pull (new cats and furniture). The bar starts again.')}
            ${row('🚨', '<b>From 75%</b> it is rush hour: 1.25× Fish-Chips, and new regular orders are doubles.')}
            ${row('💢', '<b>You lose some</b> when a cat storms out (−5%), you clear the Chef\'s Mat (−4%) or the pantry overflows (−4%).')}
            ${row('🕰️', 'There is no deadline. Nothing is taken away if you never fill it.')}
          </div>
          <button type="button" style="width:100%;margin-top:10px;background:var(--mint);font-size:16px" onclick="closeCooking()">GOT IT ▸ RESUME</button>`;
      };

      // Lightweight live DOM updater for Sushi Shift
      function updateShiftLiveDOM() {
        if (state.mode !== 'landscape' || state.landscapeTab !== 'shift') return;
        updateHud();
        const sb = document.getElementById('streakBadge');
        if (sb) {
          const st = state.streak || 0;
          sb.style.display = st >= 2 ? 'inline-block' : 'none';
          sb.textContent = `🔥 x${st} (+${Math.min(100, st * 10)}%)`;
        }
        updateDemandChip();
        const modPill = document.getElementById('dailyModPill');
        if (modPill) {
          const econMod = (window.ECON && typeof ECON.modifier === 'function') ? ECON.modifier() : null;
          modPill.style.display = econMod ? 'inline-flex' : 'none';
          if (econMod) modPill.textContent = `📰 ${econMod.title}`;
        }
        const inspectAlert = document.getElementById('inspectAlert');
        if (inspectAlert) {
          const inspectOn = !!(window.ECON && typeof ECON.isInspectionActive === 'function' && ECON.isInspectionActive());
          inspectAlert.style.display = inspectOn ? 'flex' : 'none';
        }
        const qdBtn = document.getElementById('quickDropBtn');
        if (qdBtn) qdBtn.style.display = (!state.beltIngs || state.beltIngs.length === 0) ? 'inline-block' : 'none';

        const qt = document.getElementById('quotaText');
        const sw = document.getElementById('shiftWall');
        const sp = document.getElementById('shiftPoster');
        const isRush = state.quota >= 75;
        if (qt) qt.textContent = `PURR QUOTA ${Math.min(100, Math.round(state.quota))}%`;
        const ps = document.getElementById('posterSub');
        if (ps) ps.textContent = quotaSub(isRush);
        const qf = document.getElementById('quotaFill');
        if (qf) qf.style.width = `${Math.min(100, state.quota)}%`;
        const siren = document.getElementById('rushSiren');
        if (siren) siren.style.visibility = isRush ? 'visible' : 'hidden';
        if (sw) {
          sw.style.background = isRush ? '#FCE39D' : '#EFE6D5';
          sw.style.boxShadow = isRush ? 'inset 0 0 0 2px var(--alert)' : 'none';
        }
        if (sp) {
          sp.style.background = isRush ? '#FFF4E0' : '#fff';
          sp.style.borderColor = isRush ? 'var(--alert)' : 'var(--ink)';
        }

        const beltDishes = document.getElementById('beltDishes');
        if (beltDishes) {
          const plateHtml = p => {
              const fx = p.quality === 'Perfect'
                ? '<span class="plate-fx">✨</span>'
                : p.quality === 'Good'
                  ? '<span class="plate-fx">✦</span>'
                  : p.quality === 'Bad'
                    ? '<span class="plate-fx">💨</span>'
                    : '';
              const autoTag = p.auto ? '<span class="auto-badge">⚙️</span>' : (p.wildcard ? '<span class="auto-badge" style="background:#F2A65A">★</span>' : '');
              const gl = (DISH_GRADES[p.quality] || DISH_GRADES.Fair).letter;
              return `<div class="plate ${p.quality}" style="left:${p.x}%" title="${p.quality}${p.auto ? ' (Factory Auto)' : ''}${p.wildcard ? ' (Wildcard!)' : ''}">${pixelDishSVG(p.dishId, p.auto ? 36 : 42, p.artKey || null)}${fx}${autoTag}<span class="plate-grade">${gl}</span></div>`;
            };
          // Your own sushi rides the belt below the cats; factory sushi rides the two belts above.
          const platesHtml = state.plates.filter(p => !p.auto).map(plateHtml).join('');
          const fb = document.getElementById('beltFactory0');
          if (fb) fb.innerHTML = `<span class="belt-label">⚙️ FACTORY BELT</span>` + state.plates.filter(p => p.auto).map(plateHtml).join('');
          const sleeperHtml = state.beltSleeper ? (() => {
            const sc = CATS.find(c => c.id === state.beltSleeper.catId) || CATS[0];
            return `<div class="plate" style="left:${state.beltSleeper.x}%;background:#FCE39D;cursor:pointer;z-index:6;padding:3px 8px" onclick="wakeBeltSleeper()" title="Tap to pet the sleeping cat off the belt: +5 🐟 and ingredients for your pantry!">
              ${catSVG(sc, 'sleeping', 48)}<span class="plate-fx">zZz</span><span class="auto-badge" style="font-size:9px;bottom:-8px;right:-8px">TAP 🎁</span>
            </div>`;
          })() : '';
          beltDishes.innerHTML = '<span class="belt-label">🔪 YOUR SUSHI BELT</span>' + platesHtml + sleeperHtml;
        }

        const neededIngs = getNeededIngredients();
        const pantryRow = document.getElementById('pantryRow');
        const showUni = (state.stock.uni || 0) > 0;
        if (pantryRow) {
          const existingUni = document.getElementById('pbtn-uni');
          if (showUni && !existingUni) {
            pantryRow.style.gridTemplateColumns = 'repeat(6, 1fr)';
            const ub = document.createElement('button');
            ub.type = 'button';
            ub.className = 'pantry-btn';
            ub.id = 'pbtn-uni';
            ub.onclick = () => addIngredient('uni');
            ub.innerHTML = `<span class="pi">${ING_ICONS.uni}</span><span class="pn">${ING_NAMES.uni}</span><span class="pc" id="stk-uni">${state.stock.uni || 0}</span>`;
            pantryRow.appendChild(ub);
          } else if (!showUni && existingUni) {
            existingUni.remove();
            pantryRow.style.gridTemplateColumns = '';
          }
        }
        ['rice', 'salmon', 'egg', 'tuna', 'nori', 'uni'].forEach(k => {
          const b = document.getElementById('pbtn-' + k);
          if (!b) return;
          b.classList.toggle('needed', neededIngs.has(k));
          b.classList.toggle('empty', (state.stock[k] ?? 0) <= 0);
        });
        updateStockUI();
        const ingIcons = ING_ICONS;
        const renderIngLane = (lane, label, emptyHint) => {
          const items = (state.beltIngs || []).filter(bi => (bi.lane || 0) === lane);
          return `<span class="belt-label">${label}</span>` + (items.length === 0 ? `<span class="belt-empty-hint">${emptyHint}</span>` : '') + items.map(bi =>
            `<div class="plate ${neededIngs.has(bi.ingId) ? 'needed' : ''}" style="left:${bi.x}%;background:#E8F5E9;cursor:pointer;z-index:5;padding:3px 10px;font-size:20px" onclick="grabBeltIngredient('${bi.uid}')" title="Tap to grab ${bi.ingId} off the belt!">${ingIcons[bi.ingId] || '🐟'}<span class="auto-badge">${neededIngs.has(bi.ingId) ? '★' : '📥'}</span></div>`
          ).join('');
        };
        const beltIng1 = document.getElementById('beltIngredients1');
        if (beltIng1) beltIng1.innerHTML = renderIngLane(0, '📤 FROM FACTORY CHUTE ▸ BELT A · TAP TO GRAB', '⏳ Waiting for the ⚙️ Factory chute…');
        const beltIng2 = document.getElementById('beltIngredients2');
        if (beltIng2) beltIng2.innerHTML = renderIngLane(1, '📤 OVERFLOW ▸ BELT B · TAP TO GRAB', 'Fills when Belt A is busy · or tap + Quick Drop');
        renderOrderBoard();
        renderChuteFeed();

        const unlockedSeats = seatCount();
        state.seats.forEach((s, i) => {
          const seatEl = document.getElementById(`seat-${i}`);
          const bubbleEl = document.getElementById(`bubble-${i}`);
          const cat = CATS.find(c => c.id === s.catId) || CATS[0];
          const cr = document.getElementById(`craving-${i}`);
          const pf = document.getElementById(`pfill-${i}`);
          const cs = document.getElementById(`catsvg-${i}`);
          const nt = document.getElementById(`nametag-${i}`);
          const em = document.getElementById(`emote-${i}`);
          if (i >= unlockedSeats) {
            const reqDishes = i === 1 ? 3 : 8;
            const lockText = (state.unlockedSeats || 1) > i ? `${i + 1}${i === 1 ? 'nd' : 'rd'} cat` : `${reqDishes} dishes`;
            if (seatEl) seatEl.style.opacity = '0.45';
            if (bubbleEl) bubbleEl.style.visibility = 'hidden';
            if (em) em.style.display = 'none';
            if (cs && cs.dataset.moodKey !== 'locked_' + i + lockText) {
              cs.dataset.moodKey = 'locked_' + i + lockText;
              cs.className = '';
              cs.innerHTML = `<div style="height:92px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:26px;opacity:0.75">🪑<span style="font-size:10px;font-weight:900;background:#EFE6D5;border:1.5px solid var(--ink);border-radius:8px;padding:1px 6px;margin-top:2px">🔒 ${lockText}</span></div>`;
            }
            if (nt) nt.textContent = `🔒 ${lockText}`;
            return;
          }
          if (seatEl) seatEl.style.opacity = s.empty ? '0.28' : '1';
          if (bubbleEl) {
            bubbleEl.className = `bubble ${s.mega ? 'mega-order' : ''}`;
            bubbleEl.style.visibility = s.empty ? 'hidden' : 'visible';
          }
          if (nt) { nt.textContent = s.empty ? '(Seat Open)' : getCatName(cat); nt.title = nt.textContent; }
          if (cr && !s.empty) {
            const list = s.cravings && s.cravings.length ? s.cravings : [s.craving];
            const key = (s.mega ? 'M:' : '') + list.join(',');
            if (cr.dataset.dish !== key) {
              cr.dataset.dish = key;
              cr.innerHTML = `${s.mega ? '<div class="mega-tag" style="margin-bottom:2px;display:inline-flex;align-items:center;gap:3px"><img src="' + BMW_ASSETS.shift_mega_icon + '" alt="" style="width:16px;height:16px;object-fit:contain" />👑 MEGA 3×</div>' : ''}<span style="display:inline-flex;align-items:center;gap:2px">${list.map(d => pixelDishSVG(d, list.length > 1 ? 22 : 28)).join('')}</span>`;
            }
          }
          if (pf) {
            pf.style.width = `${s.empty ? 0 : s.patience}%`;
            pf.className = `pfill ${s.patience < 28 ? 'low' : s.patience < 55 ? 'mid' : ''}`;
          }
          const moodKey = `${s.empty ? 'empty' : s.catId}_${s.mood}`;
          if (cs && cs.dataset.moodKey !== moodKey) {
            cs.dataset.moodKey = moodKey;
            cs.className = (s.mood === 'happy' || s.mood === 'eating') ? 'mood-happy' : s.mood === 'angry' ? 'mood-angry' : s.mood === 'frustrated' ? 'mood-frustrated' : '';
            cs.innerHTML = s.empty ? '<div style="height:92px;display:flex;align-items:center;font-size:28px;opacity:0.4">🪑</div>' : catSVG(cat, s.mood, 92);
          }
          if (em) {
            if (s.customEmote) { em.style.display = 'block'; em.textContent = s.customEmote; }
            else if (s.mood === 'eating' || s.mood === 'happy') { em.style.display = 'block'; em.textContent = '♥ YUM!'; }
            else if (s.mood === 'angry') { em.style.display = 'block'; em.textContent = '💢 HISS!'; }
            else if (s.mood === 'frustrated') { em.style.display = 'block'; em.textContent = '💧 ...'; }
            else { em.style.display = 'none'; }
          }
        });
      }

      function bumpMemo(id, amt = 1) {
        const m = state.memos.find(x => x.id === id);
        if (m && !m.claimed) {
          const wasReady = m.progress >= m.goal;
          m.progress += amt;
          if (!wasReady && m.progress >= m.goal) {
            showToast(`📋 Memo Complete: ${m.title}!`);
          }
        }
      }

      window.toggleLandscapeTab = () => {
        state.landscapeTab = state.landscapeTab === 'shift' ? 'factory' : 'shift';
        renderScreen();
      };
      window.setLandscapeTab = (t) => { state.landscapeTab = t; renderScreen(); };
      window.setSubTab = (t) => { CH.leaveHouse(); state.subTab = t; renderScreen(); };
      // === PC-BOX MULTI-HOUSE MANAGER ===
      function ensureHouses() {
        if (!Array.isArray(state.houses) || state.houses.length === 0) {
          state.houses = [
            { id: 'house_1', name: 'Sector 9 Porch', capacity: 4, cost: 0, unlocked: true },
            { id: 'house_2', name: 'Sunbeam Loft', capacity: 5, cost: 180, unlocked: false },
            { id: 'house_3', name: 'Executive Penthouse', capacity: 6, cost: 400, unlocked: false },
          ];
        }
        if (!state.activeHouseId || !state.houses.some(h => h.id === state.activeHouseId)) {
          state.activeHouseId = state.houses[0].id;
        }
        if (!state.catHouseMap || typeof state.catHouseMap !== 'object') {
          state.catHouseMap = {};
        }
        const assignedCount = Object.keys(state.catHouseMap).length;
        if (assignedCount === 0 && Array.isArray(state.unlocked)) {
          state.unlocked.slice(0, 4).forEach(cid => { state.catHouseMap[cid] = state.houses[0].id; });
        }
      }

      // Each box (house) keeps its own decorations: furniture, where it sits, paint, print and floor.
      // A box you open for the first time starts with its own background.
      const HOUSE_LOOKS = {
        house_1: { paint: 'paint_porch', print: 'print_none', arch: 'arch_tatami' },
        house_2: { paint: 'paint_sky', print: 'print_none', arch: 'arch_hardwood' },
        house_3: { paint: 'paint_night', print: 'print_none', arch: 'arch_penthouse' },
      };
      const EXTRA_LOOKS = [
        { paint: 'paint_mint', print: 'print_stripes', arch: 'arch_tatami' },
        { paint: 'paint_blush', print: 'print_paw', arch: 'arch_hardwood' },
      ];
      function stashHouseDecor(h) {
        if (!h) return;
        h.decor = {
          placedFurn: [...(state.placedFurn || [])],
          equipped: { ...(state.equipped || {}) },
          roomPos: JSON.parse(JSON.stringify((state.ch && state.ch.roomPos) || {})),
        };
      }
      function applyHouseDecor(h, idx) {
        if (!h) return;
        if (!h.decor) {
          const look = HOUSE_LOOKS[h.id] || EXTRA_LOOKS[idx % EXTRA_LOOKS.length];
          h.decor = { placedFurn: [], equipped: { ...look }, roomPos: {} };
        }
        state.placedFurn = [...h.decor.placedFurn];
        state.equipped = { ...state.equipped, ...h.decor.equipped };
        if (state.ch) state.ch.roomPos = JSON.parse(JSON.stringify(h.decor.roomPos || {}));
      }
      window.setActiveHouse = (hid) => {
        ensureHouses();
        if (hid === state.activeHouseId) return;
        stashHouseDecor(getActiveHouse());
        state.activeHouseId = hid;
        const idx = state.houses.findIndex(x => x.id === hid);
        applyHouseDecor(state.houses[idx], idx);
      };

      function getActiveHouse() {
        ensureHouses();
        return state.houses.find(h => h.id === state.activeHouseId) || state.houses[0];
      }

      function getHouseCats(hid) {
        ensureHouses();
        const target = hid || state.activeHouseId;
        return state.unlocked.filter(cid => state.catHouseMap[cid] === target);
      }

      window.openPcBoxModal = () => {
        ensureHouses();
        document.getElementById('modalBg').classList.add('open');
        document.getElementById('modalContent').innerHTML = `
          <div class="mama-banner">
            <strong>📦 Citizen PC Box & Houses</strong>
            <button onclick="closeCooking();renderScreen()">DONE</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:10px">
            ${state.houses.map((h, i) => {
              const count = getHouseCats(h.id).length;
              const isActive = state.activeHouseId === h.id;
              return `<div class="card" style="margin:0;padding:7px 9px;display:flex;align-items:center;justify-content:space-between;background:${isActive ? '#D8EFE2' : '#fff'}">
                <div>
                  <div style="font-size:11px;font-weight:900">${h.name} ${isActive ? '★' : ''}</div>
                  <div style="font-family:monospace;font-size:9px">${h.unlocked ? `Cats: ${count}/${h.capacity}` : `🔒 Unlock for 🐟 ${h.cost}`}</div>
                </div>
                <div style="display:flex;gap:4px">
                  ${i > 0 ? `<button style="padding:2px 6px;font-size:10px" onclick="moveHouseOrder(${i},${i-1})">⬆️</button>` : ''}
                  ${i < state.houses.length - 1 ? `<button style="padding:2px 6px;font-size:10px" onclick="moveHouseOrder(${i},${i+1})">⬇️</button>` : ''}
                  ${h.unlocked
                    ? `<button style="padding:3px 7px;font-size:10px;background:${isActive ? 'var(--mustard)' : '#fff'}" onclick="selectActiveHouse('${h.id}')">${isActive ? 'ACTIVE' : 'VISIT'}</button>`
                    : `<button style="padding:3px 7px;font-size:10px;background:var(--salmon)" ${state.chips < h.cost ? 'disabled' : ''} onclick="unlockHouse('${h.id}')">BUY 🐟${h.cost}</button>`}
                </div>
              </div>`;
            }).join('')}
          </div>
          <div style="font-family:monospace;font-size:10px;font-weight:800;margin-bottom:5px">ASSIGN CITIZENS (Tap Box or House):</div>
          <div style="max-height:190px;overflow-y:auto;display:flex;flex-direction:column;gap:6px">
            ${state.unlocked.map(cid => {
              const cat = CATS.find(c => c.id === cid) || CATS[0];
              const loc = state.catHouseMap[cid] || 'box';
              return `<div class="card" style="margin:0;padding:6px 8px;display:flex;align-items:center;justify-content:space-between;gap:6px">
                <div style="display:flex;align-items:center;gap:6px;min-width:0">
                  ${pixelPfpSVG(cat, true, 32)}
                  <span style="font-size:11px;font-weight:900;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${getCatName(cat)}</span>
                </div>
                <div style="display:flex;gap:3px;flex-shrink:0">
                  <button style="padding:2px 6px;font-size:9px;background:${loc==='box'?'var(--mustard)':'#fff'}" onclick="assignCatHouse('${cid}','box')">Box</button>
                  ${state.houses.filter(h => h.unlocked).map((h, idx) =>
                    `<button style="padding:2px 6px;font-size:9px;background:${loc===h.id?'var(--mint)':'#fff'}" onclick="assignCatHouse('${cid}','${h.id}')">H${idx+1}</button>`
                  ).join('')}
                </div>
              </div>`;
            }).join('')}
          </div>
        `;
      };

      window.selectActiveHouse = (hid) => {
        setActiveHouse(hid);
        saveState();
        openPcBoxModal();
      };

      window.unlockHouse = (hid) => {
        const h = state.houses.find(x => x.id === hid);
        if (!h || h.unlocked || state.chips < h.cost) return;
        state.chips -= h.cost;
        h.unlocked = true;
        setActiveHouse(hid);
        playSfx('fanfare');
        saveState();
        openPcBoxModal();
      };

      window.moveHouseOrder = (from, to) => {
        const tmp = state.houses[from];
        state.houses[from] = state.houses[to];
        state.houses[to] = tmp;
        saveState();
        openPcBoxModal();
      };

      window.assignCatHouse = (cid, dest) => {
        ensureHouses();
        if (dest !== 'box') {
          const h = state.houses.find(x => x.id === dest);
          if (h && getHouseCats(dest).length >= h.capacity && state.catHouseMap[cid] !== dest) {
            playSfx('bonk');
            showToast(`${h.name} is full (${h.capacity}/${h.capacity})!`);
            return;
          }
        }
        state.catHouseMap[cid] = dest;
        playSfx('ding');
        saveState();
        openPcBoxModal();
      };

      window.careNeed = (k) => {
        state.needs[k] = Math.min(100, state.needs[k] + 15);
        saveState();
        const t = document.getElementById(`need-txt-${k}`);
        const b = document.getElementById(`need-bar-${k}`);
        if (t) t.textContent = `${Math.round(state.needs[k])}%`;
        if (b) b.style.width = `${state.needs[k]}%`;
      };

      window.setRosterFilter = (f) => { state.rosterFilter = f; saveState(); renderScreen(); };

      window.triggerFullscreenCatAttack = (cat) => {
        playSfx('attack');
        const dmg = Math.random() > 0.7 ? 18 : 7 + Math.floor(Math.random() * 7);
        const crit = dmg >= 18 ? ' CRIT!' : '';
        const ov = document.createElement('div');
        ov.className = 'attack-overlay';
        ov.innerHTML = `
          <div class="attack-cat-wrap">${catSVG(cat, 'angry', 135)}</div>
          <div class="attack-dmg-text">🐾 -${dmg} HP!${crit}</div>
        `;
        document.body.appendChild(ov);
        document.getElementById('frame').classList.add('shake');
        setTimeout(() => {
          ov.remove();
          document.getElementById('frame').classList.remove('shake');
        }, 980);
        showToast(`🐾 ${cat.name} lunged at you! (-${dmg} HP${crit} — purely emotional damage)`);
      };

      window.triggerSpinYeetExplosion = (cat) => {
        playSfx('explosion');
        const frame = document.getElementById('frame');
        if (frame) {
          frame.classList.remove('mega-shake');
          void frame.offsetWidth;
          frame.classList.add('mega-shake');
          setTimeout(() => frame.classList.remove('mega-shake'), 600);
        }
        const ov = document.createElement('div');
        ov.className = 'explosion-overlay';
        ov.innerHTML = `<div class="explosion-burst">💥 ✨ 🐾<br><span style="font-size:24px;color:#FFFDF9;text-shadow:2px 2px 0 #4A3728">SPIN-YEET KABOOM!!</span></div>`;
        document.body.appendChild(ov);
        setTimeout(() => ov.remove(), 900);
        showToast(`💥 SPIN-YEET! ${getCatName(cat)} went supersonic & exploded the screen! (0 penalty)`);
      };

      // 📏 YEET DISTANCE: after a cat is flung out of the house, it flies across a field and lands.
      // Distance comes from fling speed, plus up to +50% for spin (KABOOM adds another +25%).
      function yeetDistanceMeters(speed, spinFrac, kaboom) {
        const base = Math.max(0, speed - 8) * 1.35;
        return Math.round(base * (1 + spinFrac * 0.5) * (kaboom ? 1.25 : 1) * 10) / 10;
      }
      window.showYeetFlight = (cat, speed, spinFrac, kaboom) => {
        const preview = document.querySelector('.house-preview');
        if (!preview || state.mode !== 'portrait' || state.subTab !== 'house') return;
        document.querySelectorAll('.yeet-field').forEach(n => n.remove());
        const dist = yeetDistanceMeters(speed, spinFrac, kaboom);
        const best = state.bestYeet || 0;
        const scaleMax = Math.max(40, Math.ceil(Math.max(dist, best) / 20) * 20 + 10);
        const pct = m => 6 + (m / scaleMax) * 86;
        const marks = [];
        // At most ~6 markers, on round steps (10, 20, 25, 50, 100 m...)
        const markStep = [10, 20, 25, 50, 100, 200, 250, 500, 1000].find(st => scaleMax / st <= 6) || Math.ceil(scaleMax / 6);
        for (let m = 0; m <= scaleMax; m += markStep) marks.push(`<span class="yf-mark" style="left:${pct(m)}%">${m}m</span>`);
        const field = document.createElement('div');
        field.className = 'yeet-field';
        field.innerHTML = `
          <div class="yf-title">📏 YEET DISTANCE · ${getCatName(cat)}${kaboom ? ' · 💥 KABOOM BONUS' : ''}</div>
          <div class="yf-sky">
            ${best > 0 ? `<span class="yf-best" style="left:${pct(best)}%">🚩 BEST ${best}m</span>` : ''}
            <div class="yf-cat">${catSVG(cat, 'happy', 52)}</div>
            <div class="yf-ground">${marks.join('')}</div>
          </div>
          <div class="yf-result" id="yfResult">🚀 WHEEEEE...</div>`;
        field.onclick = () => field.remove();
        preview.appendChild(field);
        const catEl = field.querySelector('.yf-cat');
        const sky = field.querySelector('.yf-sky');
        const H = sky.clientHeight - 64;
        const peak = Math.min(H, 30 + dist * 2.2);
        const dur = 1100 + Math.min(900, dist * 14);
        const x1 = pct(dist);
        const t0 = performance.now();
        const spinDir = Math.random() < 0.5 ? -1 : 1;
        const step = (now) => {
          if (!field.isConnected) return;
          const t = Math.min(1, (now - t0) / dur);
          const x = 6 + (x1 - 6) * t;
          const y = 4 * peak * t * (1 - t);
          catEl.style.left = x + '%';
          catEl.style.bottom = (18 + y) + 'px';
          catEl.style.transform = `translateX(-50%) rotate(${spinDir * t * (360 + spinFrac * 720)}deg)`;
          if (t < 1) { requestAnimationFrame(step); return; }
          catEl.style.transform = 'translateX(-50%) rotate(0deg) scale(1.1, 0.8)';
          setTimeout(() => { catEl.style.transform = 'translateX(-50%)'; }, 160);
          const dust = document.createElement('span');
          dust.className = 'yf-dust'; dust.textContent = '💨'; dust.style.left = x1 + '%';
          sky.appendChild(dust);
          playSfx('squish');
          const isRecord = dist > best;
          if (isRecord) { state.bestYeet = dist; saveState(); playSfx('ding'); }
          CH.yeeted(cat.id, dist, kaboom, isRecord);
          window.ECON && ECON.recordEvent && ECON.recordEvent('yeets', 1);
          const res = field.querySelector('#yfResult');
          if (res) {
            res.textContent = isRecord ? `🏆 ${dist}m · NEW RECORD!` : `📏 ${dist}m · best ${best}m`;
            res.classList.add(isRecord ? 'record' : 'done');
          }
          setTimeout(() => { field.classList.add('fade'); setTimeout(() => field.remove(), 400); }, 2600);
        };
        requestAnimationFrame(step);
      };

      window.startHouseCatInteract = (e, cid) => {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        const el = document.getElementById('hcat-' + cid);
        const em = document.getElementById('hemote-' + cid);
        const svgWrap = document.getElementById('hsvg-' + cid);
        const stage = document.getElementById('houseStage');
        const cat = CATS.find(c => c.id === cid) || CATS[0];
        if (!el || !stage) return;

        const startX = e.clientX, startY = e.clientY;
        const rect = stage.getBoundingClientRect();
        let moved = false;
        let lastSquishSound = 0;
        let prevX = e.clientX, prevY = e.clientY, prevT = Date.now();
        let velX = 0, velY = 0;
        let lastSpinAngle = null, spinSpeed = 0, totalSpinDeg = 0, lastWhirlSound = 0;
        // Spin-Yeet KABOOM needs 720° of spin progress, then a fast fling out of the house.
        const KABOOM_SPIN_DEG = 720;
        // The cat's on-screen rotation is a fraction of the spin progress, so it turns slower than your finger.
        const CAT_VISUAL_SPIN_RATIO = 0.4;
        let spinMeter = null, spinReadyAnnounced = false;
        const updateSpinMeter = (deg) => {
          const prog = Math.min(1, Math.abs(deg) / KABOOM_SPIN_DEG);
          if (!spinMeter) {
            spinMeter = document.createElement('div');
            spinMeter.className = 'spin-meter';
            spinMeter.innerHTML = '<div class="spin-meter-fill"></div><span class="spin-meter-txt"></span>';
            stage.appendChild(spinMeter);
          }
          spinMeter.querySelector('.spin-meter-fill').style.width = Math.round(prog * 100) + '%';
          spinMeter.querySelector('.spin-meter-txt').textContent = prog >= 1 ? '💥 READY! FLING IT OUT!' : `🌀 KABOOM ${Math.round(prog * 100)}%`;
          spinMeter.classList.toggle('ready', prog >= 1);
          const glow = 4 + prog * 16;
          const g = Math.round(210 - prog * 150);
          if (svgWrap) svgWrap.style.filter = `drop-shadow(0 0 ${glow.toFixed(1)}px rgba(255,${g},40,${(0.35 + prog * 0.6).toFixed(2)}))`;
          el.classList.toggle('spin-charging', prog > 0.05 && prog < 1);
          el.classList.toggle('spin-ready', prog >= 1);
          if (prog >= 1 && !spinReadyAnnounced) {
            spinReadyAnnounced = true;
            playSfx('ding');
            try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch (e) {}
          }
        };
        const clearSpinFx = () => {
          if (spinMeter) { spinMeter.remove(); spinMeter = null; }
          if (svgWrap) { svgWrap.style.filter = ''; svgWrap.style.transform = ''; }
          el.classList.remove('spin-charging', 'spin-ready');
        };

        el.classList.add('petting');
        playSfx('purr');
        const hand = document.createElement('div');
        hand.className = 'pet-hand';
        hand.textContent = '👋';
        el.appendChild(hand);
        if (em) em.textContent = '♥ PETTING...';
        if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'petting', HOUSE_CAT_PX);
        // show a move for a moment, then settle back
        const flash = (mood, ms) => { if (!svgWrap) return; svgWrap.innerHTML = catSVG(cat, mood, HOUSE_CAT_PX); setTimeout(() => { svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX); }, ms); };

        const petTick = setInterval(() => {
          if (moved) return;
          playSfx('purr');
          state.needs.cozy = Math.min(100, state.needs.cozy + 3);
          state.needs.amused = Math.min(100, state.needs.amused + 2);
          ['cozy', 'amused'].forEach(k => {
            const t = document.getElementById('need-txt-' + k);
            const b = document.getElementById('need-bar-' + k);
            if (t) t.textContent = `${Math.round(state.needs[k])}%`;
            if (b) b.style.width = `${state.needs[k]}%`;
          });
        }, 420);

        const onMove = (ev) => {
          const dx = ev.clientX - startX;
          const dy = ev.clientY - startY;
          const now = Date.now();
          const dt = Math.max(10, now - prevT);
          velX = (ev.clientX - prevX) / dt * 16;
          velY = (ev.clientY - prevY) / dt * 16;
          prevX = ev.clientX; prevY = ev.clientY; prevT = now;
          if (!moved && Math.hypot(dx, dy) > 12) {
            moved = true;
            el.classList.remove('petting');
            hand.remove();
            el.classList.add('dragging');
            const dragLines = ['🙀 UNHAND ME!', '✨ WHEEE!', '😾 PUT ME DOWN!'];
            if (em) em.textContent = dragLines[Math.floor(Math.random() * dragLines.length)];
            if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'held', HOUSE_CAT_PX);
          }
          if (moved) {
            const catW = el.offsetWidth || HOUSE_CAT_PX;
            const catH = el.offsetHeight || HOUSE_CAT_PX;
            const maxPct = Math.max(10, 100 - (catW / rect.width) * 100);
            const rawPctX = ((ev.clientX - rect.left - catW / 2) / rect.width) * 100;
            const rawBottom = rect.bottom - ev.clientY - catH / 2;
            const pctX = Math.max(0, Math.min(maxPct, rawPctX));
            const pxBottom = Math.max(2, Math.min(rect.height - catH, rawBottom));
            el.style.left = pctX + '%';
            el.style.bottom = pxBottom + 'px';

            // Track circular angular spin velocity around stage center for Spin-a-Cat! (0.28x decimal ratio)
            const cx = rect.left + rect.width / 2;
            const cy = rect.top + rect.height / 2;
            const ang = Math.atan2(ev.clientY - cy, ev.clientX - cx);
            if (lastSpinAngle !== null) {
              let da = ang - lastSpinAngle;
              if (da > Math.PI) da -= Math.PI * 2;
              if (da < -Math.PI) da += Math.PI * 2;
              const dampedDa = Math.max(-0.35, Math.min(0.35, da)) * 0.28;
              spinSpeed = spinSpeed * 0.78 + Math.abs(dampedDa) * 14;
              totalSpinDeg += dampedDa * (180 / Math.PI);
              if (spinSpeed > 1.2) {
                const wob = Math.abs(totalSpinDeg) >= KABOOM_SPIN_DEG ? Math.sin(now * 0.05) * 4 : 0;
                el.style.transform = 'scale(1.1)';
                if (svgWrap) svgWrap.style.transform = `rotate(${Math.round(totalSpinDeg * CAT_VISUAL_SPIN_RATIO + wob)}deg)`;
                updateSpinMeter(totalSpinDeg);
                if (em) em.textContent = Math.abs(totalSpinDeg) >= KABOOM_SPIN_DEG ? '😵‍💫 SUPER DIZZY!! YEET ME!' : '💫 WHEEE!';
                if (now - lastWhirlSound > 320) {
                  lastWhirlSound = now;
                  playSfx('whirl');
                }
              }
            }
            lastSpinAngle = ang;

            // Anchor squish directly against whichever wall/edge is hit + swap to panicked squished face!
            const hitLeft = rawPctX <= 1;
            const hitRight = rawPctX >= maxPct - 1;
            const hitBottom = rawBottom <= 4;
            const hitTop = rawBottom >= rect.height - catH - 2;
            const anyHit = hitLeft || hitRight || hitBottom || hitTop;
            el.classList.toggle('squish-left', hitLeft);
            el.classList.toggle('squish-right', hitRight);
            el.classList.toggle('squish-bottom', !hitLeft && !hitRight && hitBottom);
            el.classList.toggle('squish-top', !hitLeft && !hitRight && hitTop);
            if (anyHit) {
              if (svgWrap && svgWrap.dataset.squished !== '1') {
                svgWrap.dataset.squished = '1';
                svgWrap.innerHTML = catSVG(cat, 'squished', HOUSE_CAT_PX);
              }
              if (Date.now() - lastSquishSound > 360) {
                lastSquishSound = Date.now();
                playSfx('squish');
                if (em) em.textContent = '🙀 SQUISH!!';
              }
            } else if (svgWrap && svgWrap.dataset.squished === '1') {
              svgWrap.dataset.squished = '0';
              svgWrap.innerHTML = catSVG(cat, 'held', HOUSE_CAT_PX);
            }
          }
        };

        const onUp = () => {
          clearInterval(petTick);
          clearSpinFx();
          el.classList.remove('petting', 'squish-left', 'squish-right', 'squish-top', 'squish-bottom');
          if (svgWrap) svgWrap.dataset.squished = '0';
          hand.remove();
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          if (moved) {
            el.classList.remove('dragging');
            const speed = Math.hypot(velX, velY);
            const curLeft = parseFloat(el.style.left) || 30;
            const curBottom = parseFloat(el.style.bottom) || 30;

            if (speed > 10) {
              const targetLeft = curLeft + (velX / rect.width) * 100 * 11;
              const targetBottom = curBottom - velY * 11;
              const yeetedOut = targetLeft < -15 || targetLeft > 98 || targetBottom > rect.height + 30;

              if (yeetedOut) {
                const earnedKaboom = Math.abs(totalSpinDeg) >= KABOOM_SPIN_DEG && speed > 14;
                if (earnedKaboom) {
                  triggerSpinYeetExplosion(cat);
                } else {
                  playSfx('flip');
                }
                const spinFrac = Math.min(1, Math.abs(totalSpinDeg) / KABOOM_SPIN_DEG);
                setTimeout(() => showYeetFlight(cat, speed, spinFrac, earnedKaboom), earnedKaboom ? 650 : 250);
                if (em) em.textContent = earnedKaboom ? '💥 KABOOM!!' : '🙀 BYEEEE!!';
                el.style.transition = 'left 0.55s ease-out, bottom 0.55s ease-out, transform 0.55s ease-out, opacity 0.5s';
                el.style.left = (targetLeft < 0 ? -45 : targetLeft > 95 ? 125 : targetLeft) + '%';
                el.style.bottom = Math.min(rect.height + 90, Math.max(10, targetBottom)) + 'px';
                el.style.transform = `rotate(${velX >= 0 ? 720 : -720}deg) scale(0.6)`;
                el.style.opacity = '0';

                setTimeout(() => {
                  const returnSide = targetLeft < 0 ? -25 : 108;
                  el.style.transition = 'none';
                  el.style.left = returnSide + '%';
                  el.style.bottom = '18px';
                  el.style.transform = 'rotate(0deg) scale(1)';
                  el.style.opacity = '1';
                  if (em) em.textContent = '😾 *crawling back in*';
                  if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'angry', HOUSE_CAT_PX);
                  requestAnimationFrame(() => {
                    el.style.transition = 'left 1.6s ease-in-out, bottom 1.2s ease-in-out';
                    el.style.left = (returnSide < 0 ? 8 : Math.min(60, houseCatMaxLeftPct() - 4)) + '%';
                  });
                  playSfx('meow');
                  setTimeout(() => {
                    if (em) em.textContent = '💢 RUDE.';
                    if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX);
                  }, 1700);
                }, 1150);
              } else {
                playSfx('squish');
                if (em) em.textContent = '✨ WHEEE!';
                el.style.transition = 'left 0.45s cubic-bezier(.2,.9,.3,1), bottom 0.45s cubic-bezier(.2,.9,.3,1), transform 0.45s';
                el.style.left = Math.max(2, Math.min(houseCatMaxLeftPct(), targetLeft)) + '%';
                el.style.bottom = Math.max(10, Math.min(rect.height - 60, targetBottom)) + 'px';
                el.style.transform = `rotate(${velX >= 0 ? 360 : -360}deg)`;
                setTimeout(() => {
                  el.style.transition = 'left 1.4s ease-in-out, transform 0.3s ease';
                  el.style.transform = 'rotate(0deg)';
                  if (em) em.textContent = '🐾 BONK!';
                  if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX);
                }, 460);
              }
            } else {
              playSfx('squish');
              if (em) em.textContent = '🐾 PLOP!';
              if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX);
              showToast(`🐾 Dropped ${getCatName(cat)} in a new spot!`);
            }
          } else {
            const roll = CH.tapRoll(cid);
            if (roll < 0.45) {
              playSfx('purr');
              if (em) em.textContent = Math.random() > 0.5 ? '♥ PURR!' : '🧶 PLAY!';
              flash('petting', 1600);
              showToast(`♥ ${cat.name} purrs & plays with you!`);
            } else if (roll < 0.65) {
              playSfx('flip');
              if (em) em.textContent = '💨 ZOOM!';
              flash('ch_zoom', 1100);
              el.style.left = houseCatRandLeft() + '%';
              el.style.bottom = (10 + Math.floor(Math.random() * 38)) + 'px';
              showToast(`💨 ${cat.name} got the zoomies and bolted!`);
            } else if (roll < 0.80) {
              playSfx('hiss');
              if (em) em.textContent = '💢 HISS!';
              if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'angry', HOUSE_CAT_PX);
              el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake');
              showToast(`💢 ${cat.name} hissed! "Do not pet without a permit!"`);
              setTimeout(() => { if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX); }, 1100);
            } else {
              if (em) em.textContent = '🐾 ATTACK!';
              if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX);
              triggerFullscreenCatAttack(cat);
            }
          }
        };

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      };

      window.petHouseCat = (cid) => {
        const cat = CATS.find(c => c.id === cid) || CATS[0];
        const el = document.getElementById('hcat-' + cid);
        const em = document.getElementById('hemote-' + cid);
        const svgWrap = document.getElementById('hsvg-' + cid);
        const preview = document.querySelector('.house-preview');
        const roll = Math.random();

        if (roll < 0.45) {
          // Purr & Play!
          state.needs.cozy = Math.min(100, state.needs.cozy + 8);
          state.needs.amused = Math.min(100, state.needs.amused + 5);
          if (em) em.textContent = Math.random() > 0.5 ? '♥ PURR!' : '🧶 PLAY!';
          if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX);
          showToast(`♥ ${cat.name} purrs & plays with you! (+Cozy, +Amused)`);
        } else if (roll < 0.65) {
          // Zoomies / Run Away!
          if (em) em.textContent = '💨 ZOOM!';
          if (el) {
            el.style.left = houseCatRandLeft() + '%';
            el.style.bottom = (10 + Math.floor(Math.random() * 38)) + 'px';
          }
          showToast(`💨 ${cat.name} got the zoomies and bolted!`);
        } else if (roll < 0.85) {
          // Hiss!
          if (em) em.textContent = '💢 HISS!';
          if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'angry', HOUSE_CAT_PX);
          if (el) { el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
          showToast(`💢 ${cat.name} hissed! "Do not pet without a permit!"`);
          setTimeout(() => { if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX); }, 1100);
        } else {
          // Random Comedic Cat Attack (-HP, no real effect!)
          const dmg = Math.random() > 0.75 ? 15 : 5 + Math.floor(Math.random() * 6);
          const crit = dmg >= 15 ? ' CRIT!' : '';
          if (em) em.textContent = '🐾 SCRATCH!';
          if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'angry', HOUSE_CAT_PX);
          if (preview) {
            preview.classList.remove('shake'); void preview.offsetWidth; preview.classList.add('shake');
            const fx = document.createElement('div');
            fx.className = 'hp-float';
            fx.style.left = el ? el.style.left : '50%';
            fx.style.bottom = '60px';
            fx.textContent = `-${dmg} HP!${crit}`;
            preview.appendChild(fx);
            setTimeout(() => fx.remove(), 1100);
          }
          showToast(`🐾 ${cat.name} attacked you! (-${dmg} HP${crit} — purely emotional damage)`);
          setTimeout(() => { if (svgWrap) svgWrap.innerHTML = catSVG(cat, 'happy', HOUSE_CAT_PX); }, 1200);
        }

        ['cozy', 'amused'].forEach(k => {
          const t = document.getElementById('need-txt-' + k);
          const b = document.getElementById('need-bar-' + k);
          if (t) t.textContent = `${Math.round(state.needs[k])}%`;
          if (b) b.style.width = `${state.needs[k]}%`;
        });
      };

      window.claimMemo = (id) => {
        const m = state.memos.find(x => x.id === id);
        if (!m || m.claimed || m.progress < m.goal) return;
        m.claimed = true;
        state.vouchers += m.vouchers;
        state.chips += m.chips;
        showToast(`🎟️ Claimed +${m.vouchers} Voucher & +${m.chips} Fish-Chips!`);
        saveState();
        renderScreen();
      };

      window.refreshMemos = () => {
        state.memos = createDefaultMemos();
        saveState();
        renderScreen();
      };

      // === COOKING MAMA MINIGAMES (ARTISAN OVERCLOCK) ===
      // === RIDICULOUS RANDOM CHAOS MINIGAMES (CAN TRIGGER WHEN COOKING ANY DISH!) ===
      let activeChaosDish = null;

      function finishChaosGame(title, emoji, quality) {
        if (activeChaosDish) {
          const dish = activeChaosDish;
          activeChaosDish = null;
          showMamaStamp(dish, quality);
          return;
        }
        closeCooking();
        updateShiftLiveDOM();
      }

      // 1. MULTI-CHECKPOINT WINDING FIRE TRACE (STAY ON GREEN PATH — AVOID 🔥 & FLAME VENTS!)
      function startFireTraceGame() {
        const total = lv(12000, 9500, 8000), flame = lv(0.6, 1, 1.45);
        let timeLeft = total, burns = 0, dragging = false, stage = 0, done = false;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🔥 STAY ON THE GREEN PATH — AVOID 🔥!</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout" style="color:#1B5E20">Drag through ⭐ CP1 → ⭐ CP2 → 🏁 GOAL! (Ring is above finger)</div>
          <div class="board" id="traceArena" style="height:270px;min-height:270px;touch-action:none;overflow:hidden;padding:0;background:#3B2C24">
            <!-- Winding bright green bordered safe corridor (3 connected segments) -->
            <div style="position:absolute;left:12px;top:175px;width:42%;height:68px;background:rgba(118,200,147,0.38);border:3px solid #52B788;border-radius:14px;pointer-events:none"></div>
            <div style="position:absolute;left:34%;top:32px;width:32%;height:210px;background:rgba(118,200,147,0.38);border:3px solid #52B788;border-radius:14px;pointer-events:none"></div>
            <div style="position:absolute;left:56%;top:32px;width:41%;height:68px;background:rgba(118,200,147,0.38);border:3px solid #52B788;border-radius:14px;pointer-events:none"></div>

            <div style="position:absolute;left:18px;top:194px;font-size:13px;font-weight:900;background:#C8E6D5;border:2px solid var(--ink);border-radius:8px;padding:4px 8px;pointer-events:none">🟢 START</div>
            <div id="cp1" style="position:absolute;left:44%;top:194px;font-size:14px;font-weight:900;background:#FCE39D;border:2px solid var(--ink);border-radius:8px;padding:4px 8px;pointer-events:none">⭐ CP1</div>
            <div id="cp2" style="position:absolute;left:44%;top:48px;font-size:14px;font-weight:900;background:#EFE6D5;border:2px solid var(--ink);border-radius:8px;padding:4px 8px;opacity:0.6;pointer-events:none">⭐ CP2</div>
            <div id="goalZone" style="position:absolute;right:14px;top:48px;font-size:13px;font-weight:900;background:#FCE39D;border:2px solid var(--ink);border-radius:8px;padding:5px 8px;opacity:0.6;pointer-events:none">🏁 GOAL</div>

            <!-- Patrolling fireballs -->
            <div id="fire1" style="position:absolute;font-size:26px;left:30%;top:160px;pointer-events:none;z-index:5">🔥</div>
            <div id="fire2" style="position:absolute;font-size:26px;left:64%;top:40px;pointer-events:none;z-index:5">🔥</div>
            <!-- Telegraphed flame vent in the vertical corridor -->
            <div id="vent1" style="position:absolute;left:46%;top:116px;font-size:26px;pointer-events:none;z-index:5;opacity:0.35">🕳️</div>

            <!-- Faint finger tether dot + Translucent hollow glowing ring 54px ABOVE finger -->
            <div id="fingerDot" style="position:absolute;left:36px;top:212px;width:10px;height:10px;border-radius:50%;background:rgba(255,255,255,0.45);border:1.5px solid rgba(255,255,255,0.8);pointer-events:none;z-index:7"></div>
            <div id="tracer" style="position:absolute;left:22px;top:196px;width:30px;height:30px;border-radius:50%;background:rgba(246,168,150,0.18);border:3.5px solid #FFE66D;box-shadow:0 0 12px #FFE66D, inset 0 0 6px #FFE66D;pointer-events:none;z-index:8"></div>
          </div>
        `;
        const arena = document.getElementById('traceArena');
        const tracer = document.getElementById('tracer');
        const fingerDot = document.getElementById('fingerDot');
        const fire1 = document.getElementById('fire1');
        const fire2 = document.getElementById('fire2');
        const vent1 = document.getElementById('vent1');
        const cp1 = document.getElementById('cp1');
        const cp2 = document.getElementById('cp2');
        const goalZone = document.getElementById('goalZone');
        const tFill = document.getElementById('tFill');
        const shout = document.getElementById('shout');

        let f1y = 140, dir1 = 1, f2y = 20, dir2 = 1, ventState = 'idle', ventTick = 0;

        function resetToStart(reason) {
          burns++;
          dragging = false;
          stage = 0;
          cp1.style.background = '#FCE39D'; cp1.style.opacity = '1';
          cp2.style.background = '#EFE6D5'; cp2.style.opacity = '0.6';
          goalZone.style.opacity = '0.6';
          tracer.style.left = '22px'; tracer.style.top = '196px';
          arena.classList.remove('shake'); void arena.offsetWidth; arena.classList.add('shake');
          playSfx('bonk');
          shout.style.color = '#D93829';
          shout.textContent = `${reason} Reset to START! (${burns} burns)`;
        }

        function isOnSafePath(cx, cy, w) {
          const px = cx / w;
          const seg1 = px >= 0.02 && px <= 0.48 && cy >= 165 && cy <= 252;
          const seg2 = px >= 0.32 && px <= 0.68 && cy >= 24 && cy <= 250;
          const seg3 = px >= 0.54 && px <= 0.98 && cy >= 24 && cy <= 110;
          return seg1 || seg2 || seg3;
        }

        activeMinigameTimer = setInterval(() => {
          if (done) return;
          timeLeft -= 40;
          tFill.style.width = Math.max(0, (timeLeft / total) * 100) + '%';
          f1y += dir1 * 3.2 * flame; if (f1y > 235 || f1y < 140) dir1 *= -1;
          f2y += dir2 * 3.6 * flame; if (f2y > 105 || f2y < 12) dir2 *= -1;
          fire1.style.top = f1y + 'px';
          fire2.style.top = f2y + 'px';

          // Telegraphed flame vent cycle: idle -> warn (0.7s) -> burst (0.8s)
          ventTick++;
          if (ventState === 'idle' && ventTick >= lv(Infinity, 28, 18)) {
            ventState = 'warn'; ventTick = 0;
            vent1.textContent = '⚠️'; vent1.style.opacity = '1';
          } else if (ventState === 'warn' && ventTick >= lv(18, 18, 13)) {
            ventState = 'burst'; ventTick = 0;
            vent1.textContent = '🔥'; vent1.style.opacity = '1';
            playSfx('sizzle');
          } else if (ventState === 'burst' && ventTick >= 20) {
            ventState = 'idle'; ventTick = 0;
            vent1.textContent = '🕳️'; vent1.style.opacity = '0.35';
          }

          if (timeLeft <= 0) {
            done = true;
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            finishChaosGame('Fire Trace', '🔥', 'Bad');
          }
        }, 40);

        arena.addEventListener('pointerdown', (e) => {
          if (done) return;
          dragging = true;
          arena.setPointerCapture?.(e.pointerId);
        });
        window.addEventListener('pointerup', () => { dragging = false; });
        arena.addEventListener('pointermove', (e) => {
          if (!dragging || done) return;
          const r = arena.getBoundingClientRect();
          const fx = Math.max(10, Math.min(r.width - 10, e.clientX - r.left));
          const fy = Math.max(10, Math.min(r.height - 10, e.clientY - r.top));
          fingerDot.style.left = (fx - 5) + 'px';
          fingerDot.style.top = (fy - 5) + 'px';

          // Translucent ring offset 54px ABOVE finger!
          const cx = Math.max(16, Math.min(r.width - 16, fx));
          const cy = Math.max(16, Math.min(r.height - 16, fy - 54));
          tracer.style.left = (cx - 15) + 'px';
          tracer.style.top = (cy - 15) + 'px';

          if (!isOnSafePath(cx, cy, r.width)) {
            resetToStart('🚫 OFF THE GREEN PATH!');
            return;
          }

          const f1x = r.width * 0.30 + 13, f2x = r.width * 0.64 + 13;
          const vx = r.width * 0.46 + 13, vy = 128;
          const hitFire = Math.hypot(cx - f1x, cy - (f1y + 13)) < 25 || Math.hypot(cx - f2x, cy - (f2y + 13)) < 25;
          const hitVent = ventState === 'burst' && Math.hypot(cx - vx, cy - vy) < 28;
          if (hitFire || hitVent) {
            resetToStart(hitVent ? '💥 FLAME VENT BURST!' : '🔥 SINGED BY FIREBALL!');
            return;
          }

          if (stage === 0 && cx > r.width * 0.38 && cy > 170) {
            stage = 1;
            cp1.style.background = '#76C893';
            cp2.style.background = '#FCE39D'; cp2.style.opacity = '1';
            playSfx('ding');
            shout.style.color = '#1B5E20';
            shout.textContent = '⭐ CP1 CLEARED! Head UP to ⭐ CP2 (watch the vent!)';
          } else if (stage === 1 && cx > r.width * 0.36 && cy < 95) {
            stage = 2;
            cp2.style.background = '#76C893';
            goalZone.style.opacity = '1';
            playSfx('ding');
            shout.style.color = '#1B5E20';
            shout.textContent = '⭐ CP2 CLEARED! Dash RIGHT to 🏁 GOAL!';
          } else if (stage === 2 && cx > r.width - 74 && cy < 105) {
            done = true;
            dragging = false;
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            const q = burns === 0 && timeLeft > 2800 ? 'Perfect' : burns <= 1 ? 'Good' : 'Fair';
            finishChaosGame('Fire Trace', '🔥', q);
          }
        });
      }

      // 2. FISH-DELIVERY KART DRIFT (3-LANE CAR STEERING!)
      function startFishKartGame() {
        let lane = 1, timeLeft = 6500, fishCaught = 0, hits = 0, fishSent = 0;
        let obstacles = [];
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🏎️ Tuna Kart Drift (Tap/Drag Lanes!)</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">Grab 🐟 Fish, dodge 🚧 Cones!</div>
          <div class="board" id="road" style="height:270px;min-height:270px;background:#55504D;padding:0;overflow:hidden;touch-action:none">
            <div style="position:absolute;left:33.3%;top:0;bottom:0;border-left:2px dashed #FAF3E6;opacity:0.4"></div>
            <div style="position:absolute;left:66.6%;top:0;bottom:0;border-left:2px dashed #FAF3E6;opacity:0.4"></div>
            <div id="roadItems"></div>
            <div id="kart" style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);font-size:42px;line-height:1;transition:left 0.1s">🏎️</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:8px">
            <button type="button" style="min-height:46px;font-size:15px" onpointerdown="document.getElementById('kart').dataset.lane='0'">⬅️ Left</button>
            <button type="button" style="min-height:46px;font-size:15px" onpointerdown="document.getElementById('kart').dataset.lane='1'">⬆️ Mid</button>
            <button type="button" style="min-height:46px;font-size:15px" onpointerdown="document.getElementById('kart').dataset.lane='2'">➡️ Right</button>
          </div>
        `;
        const road = document.getElementById('road');
        const kart = document.getElementById('kart');
        const itemsEl = document.getElementById('roadItems');
        const tFill = document.getElementById('tFill');
        const laneX = [16.6, 50, 83.3];
        let tick = 0;
        // Measured from the real road: where the car sits, and a speed that gives the same time to react.
        const roadH = road.clientHeight, kartTop = kart.offsetTop, speed = lv(0.72, 1, 1.35) * 7 * (kartTop + 10) / 121;

        const steer = (e) => {
          const r = road.getBoundingClientRect();
          const rel = (e.clientX - r.left) / r.width;
          lane = rel < 0.33 ? 0 : rel < 0.66 ? 1 : 2;
          kart.dataset.lane = lane;
          kart.style.left = laneX[lane] + '%';
        };
        road.addEventListener('pointerdown', steer);
        road.addEventListener('pointermove', (e) => { if (e.buttons) steer(e); });

        activeMinigameTimer = setInterval(() => {
          if (kart.dataset.lane !== undefined) {
            lane = Number(kart.dataset.lane);
            kart.style.left = laneX[lane] + '%';
          }
          timeLeft -= 45; tick++;
          tFill.style.width = Math.max(0, (timeLeft / 6500) * 100) + '%';
          if (tick % lv(14, 11, 8) === 0 && timeLeft > 900) {
            const kind = Math.random() < lv(0.45, 0.55, 0.65) ? 'cone' : 'fish';
            if (kind === 'fish') fishSent++;
            obstacles.push({ lane: Math.floor(Math.random() * 3), y: -10, kind });
          }
          obstacles.forEach(o => { o.y += speed; });
          const next = [];
          for (const o of obstacles) {
            if (o.y > kartTop - 8 && o.y < kartTop + 30 && o.lane === lane) {
              if (o.kind === 'fish') {
                fishCaught++;
                document.getElementById('shout').textContent = `🐟 FISH CAUGHT: ${fishCaught} | CRASHES: ${hits}`;
              } else {
                hits++;
                road.classList.remove('shake'); void road.offsetWidth; road.classList.add('shake');
                document.getElementById('shout').textContent = `💥 BONKED A CONE! (${hits} hits)`;
              }
              continue;
            }
            if (o.y < roadH) next.push(o);
          }
          obstacles = next;
          itemsEl.innerHTML = obstacles.map(o =>
            `<div style="position:absolute;left:${laneX[o.lane]}%;top:${o.y}px;transform:translateX(-50%);font-size:32px;line-height:1">${o.kind === 'fish' ? '🐟' : '🚧'}</div>`
          ).join('');

          if (timeLeft <= 0) {
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            const got = fishSent ? fishCaught / fishSent : 1;
            const q = hits === 0 && got >= 0.6 ? 'Perfect' : hits <= 1 && got >= 0.3 ? 'Good' : hits <= 2 ? 'Fair' : 'Bad';
            finishChaosGame('Fish Kart Drift', '🏎️', q);
          }
        }, 45);
      }

      // 3. PAPER-MEMO TOSS: flick complaint memos into the Ministry shredder.
      function startPaperTossGame() {
        const total = lv(15000, 14000, 13000), flight = 0.75;
        const boss = CATS.find(c => c.id === 'albus') || CATS[0];
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🗑️ Memo Toss (0/3)</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout"></div>
          <div class="board mini-arena" id="tossArena" style="height:320px;min-height:320px;background:linear-gradient(180deg,#B9B3C6 0 70%,#8C7F6E 70% 100%)">
            <div class="mini-poster" style="left:8px;top:96px">👁️<br>SHRED<br>QUIETLY</div>
            <div id="tossBin">
              <div class="toss-boss">${catSVG(boss, 'happy', 58)}</div>
              <svg width="78" height="62" viewBox="0 0 78 62"><path d="M6 12 H72 L65 60 H13 Z" fill="#7B8794" stroke="#4A3728" stroke-width="3" stroke-linejoin="round"/><rect x="2" y="4" width="74" height="12" rx="5" fill="#596372" stroke="#4A3728" stroke-width="3"/><path d="M14 10 l5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5 5 5 5-5" fill="none" stroke="#FAF3E6" stroke-width="2"/><text x="39" y="42" text-anchor="middle" font-size="10" font-weight="900" fill="#FAF3E6">SHRED</text></svg>
            </div>
            <div id="tossDots"></div>
            <div id="tossBall"><svg width="44" height="44" viewBox="0 0 44 44"><path d="M9 9 L20 3 L31 6 L41 17 L37 31 L27 41 L13 38 L3 27 L5 15 Z" fill="#FFFDF9" stroke="#4A3728" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 14 L24 18 L33 12 M10 27 L20 23 L31 31 M22 6 L19 16" fill="none" stroke="#B0A598" stroke-width="2"/><rect x="17" y="27" width="13" height="4" fill="#D9534F"/></svg></div>
          </div>`;
        const arena = document.getElementById('tossArena');
        const binEl = document.getElementById('tossBin');
        const ballEl = document.getElementById('tossBall');
        const dotsEl = document.getElementById('tossDots');
        const shout = document.getElementById('shout');
        const tFill = document.getElementById('tFill');
        const banner = content.querySelector('.mama-banner strong');

        const W = arena.clientWidth, H = arena.clientHeight;
        const startX = W / 2, startY = H - 42, mouthY = 86;
        const half = lv(44, 34, 27);
        const amp = W / 2 - 46;
        let clock = 0, binPhase = Math.random() * 6.28, wind = 0, scores = 0, misses = 0;
        let fly = null, drag = null, rest = 0, done = false;
        const binAt = t => W / 2 + amp * Math.sin(binPhase + t * lv(0.8, 1.35, 2.2));

        const newWind = () => {
          wind = (Math.random() > 0.5 ? 1 : -1) * (0.35 + Math.random() * 0.65);
          const gusts = Math.abs(wind) > 0.75 ? 3 : Math.abs(wind) > 0.5 ? 2 : 1;
          return `WIND ${wind > 0 ? '➡️'.repeat(gusts) : '⬅️'.repeat(gusts)}`;
        };
        const windPx = () => wind * lv(28, 55, 90) * W / 360;
        // Position along a throw, p from 0 (hand) to 1 (shredder mouth).
        const at = (p, aimPx, drift) => ({
          x: startX + aimPx * p + drift * p * p,
          y: startY + (mouthY - startY) * p - 4 * 110 * p * (1 - p),
        });
        const place = (el, x, y, extra = '') => { el.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) ${extra}`; };
        const aimOf = e => {
          const dx = e.clientX - drag.x, up = drag.y - e.clientY;
          if (up < 24) return null;
          return Math.max(-1.2, Math.min(1.2, dx / up)) * (startY - mouthY);
        };
        const showDots = aimPx => {
          const upTo = lv(1, 0.5, 0);
          if (aimPx === null || !upTo) { dotsEl.innerHTML = ''; return; }
          let html = '';
          for (let i = 1; i <= 8; i++) {
            const p = upTo * i / 8, q = at(p, aimPx, activeDiff.key === 'easy' ? windPx() : 0);
            html += `<i style="left:${q.x}px;top:${q.y}px"></i>`;
          }
          dotsEl.innerHTML = html;
        };
        const reload = () => { fly = null; place(ballEl, startX, startY); ballEl.style.opacity = '1'; };

        arena.addEventListener('pointerdown', e => {
          if (done || fly) return;
          arena.setPointerCapture?.(e.pointerId);
          drag = { x: e.clientX, y: e.clientY };
        });
        arena.addEventListener('pointermove', e => { if (drag && !fly) showDots(aimOf(e)); });
        arena.addEventListener('pointerup', e => {
          if (!drag || fly || done) return;
          const aimPx = aimOf(e);
          drag = null; dotsEl.innerHTML = '';
          if (aimPx === null) { shout.textContent = 'Flick UP to throw.'; return; }
          playSfx('flip');
          fly = { p: 0, aimPx, drift: windPx(), landed: false };
        });
        arena.addEventListener('pointercancel', () => { drag = null; dotsEl.innerHTML = ''; });

        const finish = () => {
          done = true;
          const q = scores >= 3 ? (misses <= 1 ? 'Perfect' : 'Good') : scores === 2 ? 'Good' : scores === 1 ? 'Fair' : 'Bad';
          setTimeout(() => { if (arena.isConnected && state.cookingOpen) finishChaosGame('Paper-Memo Toss', '🗑️', q); }, 380);
        };

        shout.textContent = `${newWind()}. Flick UP!`;
        reload();
        place(binEl, binAt(0), mouthY + 24);
        runMiniLoop(arena, dt => {
          if (done) return false;
          clock += dt;
          const left = total - clock * 1000;
          tFill.style.width = Math.max(0, left / total * 100) + '%';
          const binX = binAt(clock);
          place(binEl, binX, mouthY + 24);
          if (rest > 0) { rest -= dt; if (rest <= 0) reload(); }
          if (fly && !fly.landed) {
            fly.p = Math.min(1, fly.p + dt / flight);
            const q = at(fly.p, fly.aimPx, fly.drift);
            place(ballEl, q.x, q.y, `rotate(${fly.p * 620}deg) scale(${1 - fly.p * 0.35})`);
            if (fly.p >= 1) {
              fly.landed = true;
              const off = q.x - binX;
              if (Math.abs(off) <= half) {
                scores++; playSfx('ding'); ballEl.style.opacity = '0';
                binEl.classList.remove('chomp'); void binEl.offsetWidth; binEl.classList.add('chomp');
                banner.textContent = `🗑️ Memo Toss (${scores}/3)`;
                shout.textContent = `SHREDDED! ${newWind()}`;
              } else {
                misses++; playSfx('bonk');
                const rim = Math.abs(off) <= half + 16;
                place(ballEl, q.x + (off > 0 ? 22 : -22), rim ? q.y + 10 : H - 30, 'rotate(200deg) scale(0.65)');
                shout.textContent = rim ? 'Clunk, off the rim!' : off > 0 ? 'Missed to the right.' : 'Missed to the left.';
              }
              rest = 0.3;
              if (scores >= 3) { finish(); return false; }
            }
          }
          if (left <= 0) { finish(); return false; }
        });
      }

      function _oldPaperToss() {
        let timeLeft = 8000, scores = 0, binX = 50, binDir = 1, wind = (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 1.6);
        let ball = { x: 50, y: 125, vx: 0, vy: 0, flying: false };
        let dragStart = null;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🗑️ Paper-Memo Toss (0/3 Baskets)</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">Wind: ${wind > 0 ? '💨 → RIGHT' : '💨 ← LEFT'} — Flick 🗞️ UP into 🗑️!</div>
          <div class="board" id="tossArena" style="height:160px;padding:0;overflow:hidden;touch-action:none">
            <div id="bin" style="position:absolute;top:14px;left:50%;transform:translateX(-50%);font-size:32px">🗑️</div>
            <div id="paperBall" style="position:absolute;top:122px;left:50%;transform:translateX(-50%);font-size:26px;cursor:grab">🗞️</div>
          </div>
        `;
        const arena = document.getElementById('tossArena');
        const binEl = document.getElementById('bin');
        const ballEl = document.getElementById('paperBall');
        const tFill = document.getElementById('tFill');
        const banner = content.querySelector('.mama-banner strong');

        arena.addEventListener('pointerdown', (e) => {
          if (ball.flying) return;
          dragStart = { x: e.clientX, y: e.clientY };
        });
        window.addEventListener('pointerup', (e) => {
          if (!dragStart || ball.flying) return;
          const dx = e.clientX - dragStart.x;
          const dy = e.clientY - dragStart.y;
          dragStart = null;
          if (dy < -18) {
            ball.flying = true;
            ball.vx = dx * 0.06;
            ball.vy = Math.max(-14, dy * 0.12);
          }
        });

        activeMinigameTimer = setInterval(() => {
          timeLeft -= 40;
          tFill.style.width = Math.max(0, (timeLeft / 8000) * 100) + '%';
          binX += binDir * 1.9;
          if (binX > 84 || binX < 16) binDir *= -1;
          binEl.style.left = binX + '%';

          if (ball.flying) {
            ball.x += ball.vx + wind * 0.55;
            ball.y += ball.vy;
            ball.vy += 0.35;
            ballEl.style.left = ball.x + '%';
            ballEl.style.top = ball.y + 'px';

            if (ball.y <= 34 && Math.abs(ball.x - binX) < 14) {
              scores++;
              banner.textContent = `🗑️ Paper-Memo Toss (${scores}/3 Baskets)`;
              wind = (Math.random() > 0.5 ? 1 : -1) * (1.2 + Math.random() * 1.8);
              document.getElementById('shout').textContent = `✨ SWISH! New Wind: ${wind > 0 ? '💨 → RIGHT' : '💨 ← LEFT'}`;
              ball = { x: 50, y: 122, vx: 0, vy: 0, flying: false };
              ballEl.style.left = '50%'; ballEl.style.top = '122px';
              if (scores >= 3) {
                clearInterval(activeMinigameTimer); activeMinigameTimer = null;
                finishChaosGame('Paper-Memo Toss', '🗑️', timeLeft > 3000 ? 'Perfect' : 'Good');
              }
            } else if (ball.y < -10 || ball.y > 155 || ball.x < 0 || ball.x > 100) {
              ball = { x: 50, y: 122, vx: 0, vy: 0, flying: false };
              ballEl.style.left = '50%'; ballEl.style.top = '122px';
            }
          }

          if (timeLeft <= 0) {
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            const q = scores >= 2 ? 'Good' : scores === 1 ? 'Fair' : 'Bad';
            finishChaosGame('Paper-Memo Toss', '🗑️', q);
          }
        }, 40);
      }

      // 4. REDACT THE SUBVERSIVE MENU! (TAP/SWIPE 3 CONTRABAND DOG WORDS)
      // 4. CAT MARIO CURFEW RUN: one of your cats sprints past cones and surveillance drones.
      function startRedactMenuGame() {
        const total = lv(9000, 11000, 13000);
        const runner = miniCat();
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🍄 Cat Mario Curfew Run</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">Hop the cones, grab the 🐟</div>
          <div class="board mini-arena" id="marioStage" style="height:270px;min-height:270px;background:linear-gradient(180deg,#8E86A8 0%,#D9A79A 76%,#6E5A4E 76%,#6E5A4E 100%)">
            <div class="run-city" id="runCity"></div>
            <div class="run-ground" id="runGround"></div>
            <div id="marioItems"></div>
            <div id="marioCat">${catSVG(runner, 'happy', 62)}</div>
          </div>
          <button type="button" id="marioJumpBtn" style="width:100%;min-height:64px;margin-top:8px;background:var(--mustard);font-size:17px">⬆️ JUMP (hold = higher)</button>`;
        const stageEl = document.getElementById('marioStage');
        const catEl = document.getElementById('marioCat');
        const itemsEl = document.getElementById('marioItems');
        const jumpBtn = document.getElementById('marioJumpBtn');
        const city = document.getElementById('runCity');
        const road = document.getElementById('runGround');
        const tFill = document.getElementById('tFill');
        const shout = document.getElementById('shout');

        const W = stageEl.clientWidth, ground = Math.round(stageEl.clientHeight * 0.24);
        const CAT_X = 34, CAT_W = 62, GRAVITY = 1900;
        // Seconds an obstacle takes to reach the cat, so wide and narrow screens play the same.
        const speed = (W - CAT_X - CAT_W / 2) / lv(1.7, 1.35, 1.08);
        let y = 0, vy = 0, jumps = 0, holding = 0, buffered = 0, safe = 0;
        let clock = 0, nextSpawn = 0.5, fish = 0, hits = 0, done = false, sinceDrone = 2;
        let things = [];

        const jumpNow = () => {
          if (done) return;
          if (jumps >= 2) { buffered = 0.14; return; }
          vy = jumps ? 520 : 600; jumps++; holding = 0.17; playSfx('flip');
        };
        const release = () => { holding = 0; };
        [stageEl, jumpBtn].forEach(t => {
          t.addEventListener('pointerdown', e => { e.preventDefault(); t.setPointerCapture?.(e.pointerId); jumpNow(); });
          t.addEventListener('pointerup', release);
          t.addEventListener('pointercancel', release);
        });

        const add = (kind, x, h) => {
          const el = document.createElement('div');
          el.className = 'run-thing';
          el.textContent = kind === 'fish' ? '🐟' : kind === 'drone' ? '🛸' : kind === 'stack' ? '🚧\n🚧' : '🚧';
          if (kind === 'drone') el.innerHTML = '🛸<span>👁️</span>';
          itemsEl.appendChild(el);
          things.push({ kind, x, h, el });
        };
        const spawn = () => {
          const r = Math.random(), x = W + 30;
          const drones = lv(0, 0.22, 0.32), stacks = lv(0, 0.25, 0.28);
          if (r < drones && sinceDrone > 1) { add('drone', x, 92); sinceDrone = 0; }
          else if (r < drones + stacks) add('stack', x, 0);
          else add('cone', x, 0);
          // A fish to jump for, set between this obstacle and the next one.
          if (Math.random() < 0.7) add('fish', x + speed * 0.5, 40 + Math.random() * 70);
          nextSpawn = lv(1.35, 1.12, 0.95) + Math.random() * 0.35;
        };
        // Where each thing hurts (or feeds) the cat: feet height range that counts as a touch.
        const touches = o => o.kind === 'cone' ? y < 24 : o.kind === 'stack' ? y < 40
          : o.kind === 'drone' ? (y > 42 && y < 122) : (o.h > y - 26 && o.h < y + 58);

        const finish = () => {
          done = true;
          const q = hits === 0 && fish >= lv(2, 3, 4) ? 'Perfect' : hits <= 1 ? 'Good' : hits === 2 ? 'Fair' : 'Bad';
          finishChaosGame('Cat Mario Run', '🍄', q);
        };

        catEl.style.bottom = ground - 4 + 'px';
        runMiniLoop(stageEl, dt => {
          if (done) return false;
          clock += dt; sinceDrone += dt;
          const left = total - clock * 1000;
          tFill.style.width = Math.max(0, left / total * 100) + '%';

          // Holding the button keeps the climb light for a moment, which makes a taller jump.
          vy -= GRAVITY * (holding > 0 ? 0.55 : 1) * dt;
          holding = Math.max(0, holding - dt);
          y += vy * dt;
          if (y <= 0) { y = 0; vy = 0; jumps = 0; if (buffered > 0) { buffered = 0; jumpNow(); } }
          const ceiling = stageEl.clientHeight - ground - CAT_W;
          if (y > ceiling) { y = ceiling; vy = Math.min(vy, 0); }
          buffered = Math.max(0, buffered - dt);
          safe = Math.max(0, safe - dt);
          const bob = y > 0 ? (vy > 0 ? -10 : 8) : Math.sin(clock * 18) * 4;
          catEl.style.transform = `translateY(${-y}px) rotate(${bob}deg)`;
          catEl.style.opacity = safe > 0 && Math.floor(clock * 14) % 2 ? '0.35' : '1';
          city.style.backgroundPositionX = -(clock * speed * 0.25) + 'px';
          road.style.backgroundPositionX = -(clock * speed) + 'px';

          nextSpawn -= dt;
          // Nothing new right at the end, so the run does not stop with a cone in your face.
          if (nextSpawn <= 0 && left > 1400) spawn();

          things = things.filter(o => {
            o.x -= speed * dt;
            const near = o.x > CAT_X + 6 && o.x < CAT_X + CAT_W - 8;
            if (near && touches(o)) {
              if (o.kind === 'fish') {
                fish++; playSfx('ding'); shout.textContent = `🐟 ${fish} · bonks ${hits}`; o.el.remove(); return false;
              }
              if (safe <= 0) {
                hits++; safe = 0.7; playSfx('bonk');
                stageEl.classList.remove('shake'); void stageEl.offsetWidth; stageEl.classList.add('shake');
                shout.textContent = o.kind === 'drone' ? `📸 The drone got your face! (${hits})` : `💥 Bonked a cone! (${hits})`;
              }
            }
            if (o.x < -40) { o.el.remove(); return false; }
            o.el.style.transform = `translate(${o.x}px,${-o.h}px) translateX(-50%)`;
            o.el.style.bottom = ground - 4 + 'px';
            return true;
          });

          if (left <= 0) { finish(); return false; }
        });
      }

      function _oldRedactMenu() {
        let timeLeft = 6000, redacted = 0, mistakes = 0, finished = false;
        const words = [
          { text: 'HOT DOG', bad: true },
          { text: 'BARK-B-Q', bad: true },
          { text: 'PUPPY ROLL', bad: true },
          { text: 'TUNA', bad: false },
          { text: 'OBEY', bad: false },
          { text: 'SALMON', bad: false },
        ].sort(() => Math.random() - 0.5);

        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🖍️ Redact the Subversive Menu! (0/3)</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">Tap or swipe the 3 contraband DOG words! Avoid approved words!</div>
          <div class="board" id="redactBoard" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding:12px;touch-action:none">
            ${words.map((w, i) => `
              <button type="button" class="redact-word" data-idx="${i}" data-bad="${w.bad ? '1' : '0'}" style="padding:12px 8px;font-size:13px;font-weight:900;border:2.5px solid var(--ink);border-radius:10px;background:#FFFDF9;color:var(--ink);cursor:pointer;transition:background 0.12s,color 0.12s">
                ${w.text}
              </button>
            `).join('')}
          </div>
        `;
        const tFill = document.getElementById('tFill');
        const board = document.getElementById('redactBoard');
        const shout = document.getElementById('shout');
        const banner = content.querySelector('.mama-banner strong');

        const handleWord = (btn) => {
          if (finished || btn.dataset.done === '1') return;
          if (btn.dataset.bad === '1') {
            btn.dataset.done = '1';
            btn.style.background = '#1A1A1A';
            btn.style.color = '#1A1A1A';
            btn.style.textDecoration = 'line-through';
            playSfx('slice');
            redacted++;
            banner.textContent = `🖍️ Redact the Subversive Menu! (${redacted}/3)`;
            shout.textContent = redacted >= 3 ? '✨ MENU PURIFIED! GLORY TO THE LOAF!' : `🖍️ REDACTED ${redacted}/3 CONTRABAND WORDS!`;
            if (redacted >= 3) {
              finished = true;
              clearInterval(activeMinigameTimer); activeMinigameTimer = null;
              const q = mistakes === 0 && timeLeft > 1800 ? 'Perfect' : mistakes <= 1 ? 'Good' : 'Fair';
              setTimeout(() => finishChaosGame('Redact Menu', '🖍️', q), 260);
            }
          } else {
            mistakes++;
            playSfx('bonk');
            board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake');
            shout.textContent = `🚨 THAT WORD IS STATE-APPROVED! (${mistakes} mistake${mistakes > 1 ? 's' : ''})`;
          }
        };

        board.querySelectorAll('.redact-word').forEach(btn => {
          btn.addEventListener('pointerdown', () => handleWord(btn));
          btn.addEventListener('pointerenter', (e) => { if (e.buttons) handleWord(btn); });
        });

        activeMinigameTimer = setInterval(() => {
          timeLeft -= 40;
          tFill.style.width = Math.max(0, (timeLeft / 6000) * 100) + '%';
          if (timeLeft <= 0) {
            finished = true;
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            const q = redacted === 2 && mistakes === 0 ? 'Fair' : 'Bad';
            finishChaosGame('Redact Menu', '🖍️', q);
          }
        }, 40);
      }

      // Shared live feedback for HOLD-and-release gauges: lights up the gauge, readout and button
      // the moment the fill is inside the target, so you always know when to let go.
      // good/perfect are [min, max] in %, matching each game's scoring.
      function updateHoldGauge(ui, value, good, perfect) {
        const v = Math.max(0, Math.min(100, value));
        const inPerf = !!perfect && v >= perfect[0] && v <= perfect[1];
        const inGood = !!good && v >= good[0] && v <= good[1];
        const over = !!good && v > good[1];
        const zone = inPerf ? 'perfect' : inGood ? 'good' : over ? 'over' : 'under';
        if (ui.gauge) {
          ui.gauge.classList.toggle('in-perfect', inPerf);
          ui.gauge.classList.toggle('in-zone', inGood && !inPerf);
          ui.gauge.classList.toggle('over-zone', over);
        }
        if (ui.readout) {
          ui.readout.textContent = `${Math.round(v)}%`;
          ui.readout.className = `now ${zone === 'under' ? '' : zone}`;
        }
        if (ui.btn) ui.btn.classList.toggle('hold-btn-ready', inPerf || inGood);
        if (ui.lastZone !== zone) {
          if (zone === 'perfect' || (zone === 'good' && ui.lastZone === 'under')) {
            try { navigator.vibrate && navigator.vibrate(35); } catch (e) {}
          }
          ui.lastZone = zone;
        }
        return zone;
      }

      // 5. WASABI DETONATION! (HOLD & RELEASE ACCELERATING GAUGE BEFORE 100%)
      function startWasabiDetonationGame() {
        const v0 = lv(1.0, 1.2, 1.4), accel = lv(0.07, 0.11, 0.16);
        const good = lv([55, 90], [60, 88], [64, 84]), perf = lv([66, 82], [70, 80], [71, 78]);
        let charge = 0, vel = v0, exploded = false, released = false;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🟢 Wasabi Detonation!</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="mama-shout" id="shout">Hold & release in the GOLD/GREEN band — DO NOT HIT 100%!</div>
          <div class="board" id="wasabiBoard" style="transition:background 0.15s">
            <div style="text-align:center;font-size:36px;transition:transform 0.06s" id="wasabiIcon">🟢</div>
            <div class="gauge" id="wasabiGauge">
              <div class="sweet" style="left:${good[0]}%;width:${good[1] - good[0]}%;background:#9EE37D"></div>
              <div class="sweet-perfect" style="left:${perf[0]}%;width:${perf[1] - perf[0]}%"></div>
              <span class="zone-tag" style="left:75%">★</span>
              <div class="charge" id="wasabiFill" style="background:#52B788"></div>
            </div>
            <div class="gauge-readout"><span style="font-size:10px">GOAL: GREEN ${good[0]}–${good[1]}% · ★ ${perf[0]}–${perf[1]}%</span><span class="now" id="wasabiRead">0%</span></div>
            <button id="wasabiBtn" style="width:100%;padding:14px;margin-top:8px;background:#A8D5BA">HOLD TO SQUEEZE WASABI</button>
          </div>
        `;
        const board = document.getElementById('wasabiBoard');
        const fill = document.getElementById('wasabiFill');
        const icon = document.getElementById('wasabiIcon');
        const btn = document.getElementById('wasabiBtn');
        const shout = document.getElementById('shout');
        const wUi = { gauge: document.getElementById('wasabiGauge'), readout: document.getElementById('wasabiRead'), btn };

        btn.addEventListener('pointerdown', () => {
          if (exploded || released || activeMinigameTimer) return;
          charge = 0; vel = v0;
          activeMinigameTimer = setInterval(() => {
            vel += accel;
            charge = Math.min(100, charge + vel);
            fill.style.width = charge + '%';
            icon.style.transform = `scale(${1 + charge * 0.008})`;
            const wz = updateHoldGauge(wUi, charge, good, perf);
            shout.textContent = wz === 'perfect' ? '⭐ PERFECT ZONE — LET GO NOW!'
              : wz === 'good' ? '✅ IN THE GREEN — RELEASE!'
              : wz === 'over' ? '⚠️ TOO MUCH! IT\'S GONNA BLOW!'
              : '🟢 Squeezing... wait for the green band';
            if (charge >= 100) {
              exploded = true;
              clearInterval(activeMinigameTimer); activeMinigameTimer = null;
              playSfx('splat');
              board.style.background = '#7CFF3A';
              board.classList.remove('shake'); void board.offsetWidth; board.classList.add('shake');
              icon.textContent = '💥';
              shout.textContent = '💥 WASABI DETONATION! NEON GREEN EVERYWHERE!';
              setTimeout(() => finishChaosGame('Wasabi Detonation', '🟢', 'Bad'), 520);
            }
          }, 26);
        });

        const onRelease = () => {
          if (exploded || released || !activeMinigameTimer) return;
          released = true;
          clearInterval(activeMinigameTimer); activeMinigameTimer = null;
          let q = 'Bad';
          if (charge >= perf[0] && charge <= perf[1]) q = 'Perfect';
          else if (charge >= good[0] && charge <= good[1]) q = 'Good';
          else if (charge >= good[0] - 15 && charge < good[0]) q = 'Fair';
          playSfx(q === 'Perfect' || q === 'Good' ? 'ding' : 'bonk');
          finishChaosGame('Wasabi Detonation', '🟢', q);
        };
        btn.addEventListener('pointerup', onRelease);
        btn.addEventListener('pointerleave', onRelease);
      }

      // 6. TEMPURA OIL-DODGE! (DRAG SHRIMP LEFT/RIGHT FOR 6s DODGING RISING OIL BUBBLES)
      function startTempuraDodgeGame() {
        let timeLeft = 6000, splashes = 0, shrimpX = 50, invuln = 0, spawnTick = 0, done = false;
        let bubbles = [];
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🍤 Tempura Oil-Dodge!</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">Slide the thumb bar below (🍤 floats 42px above your finger!) (Splashes: 0)</div>
          <div class="board" id="tempuraPot" style="position:relative;height:190px;overflow:hidden;touch-action:none;user-select:none;background:linear-gradient(180deg,#FFF3C4 0%,#F9C74F 55%,#F3722C 100%);border:3px solid #8D5524;border-radius:12px;cursor:ew-resize">
            <div id="tempuraShrimp" style="position:absolute;top:24px;left:50%;transform:translate(-50%,-42px);margin-top:42px;pointer-events:none;z-index:3;transition:filter 0.1s"><img src="${BMW_ASSETS['prop_tempura']}" alt="Tempura" style="width:48px;height:48px;object-fit:contain;display:block" /></div>
            <div id="bubbleLayer" style="position:absolute;inset:0;pointer-events:none;z-index:2"></div>
          </div>
          <div id="tempuraThumbBar" style="margin-top:6px;height:44px;background:#EFE6D5;border:2.5px solid var(--ink);border-radius:99px;display:flex;align-items:center;justify-content:center;font-family:monospace;font-size:12px;font-weight:900;touch-action:none;user-select:none;cursor:ew-resize">
            👈 SLIDE THUMB HERE TO DODGE 👉
          </div>
        `;
        const pot = document.getElementById('tempuraPot');
        const thumbBar = document.getElementById('tempuraThumbBar');
        const shrimpEl = document.getElementById('tempuraShrimp');
        const bubbleLayer = document.getElementById('bubbleLayer');
        const shout = document.getElementById('shout');
        const tFill = document.getElementById('tFill');

        const moveShrimp = (e, refEl) => {
          if (done) return;
          const rect = (refEl || pot).getBoundingClientRect();
          const pct = ((e.clientX - rect.left) / rect.width) * 100;
          shrimpX = Math.max(10, Math.min(90, pct));
          shrimpEl.style.left = shrimpX + '%';
        };
        [pot, thumbBar].forEach(ctrl => {
          if (!ctrl) return;
          ctrl.addEventListener('pointerdown', (e) => {
            ctrl.setPointerCapture?.(e.pointerId);
            moveShrimp(e, ctrl);
          });
          ctrl.addEventListener('pointermove', (e) => {
            if (e.buttons > 0 || e.pointerType === 'touch') moveShrimp(e, ctrl);
          });
        });

        activeMinigameTimer = setInterval(() => {
          if (done) return;
          timeLeft -= 30;
          if (invuln > 0) invuln -= 30;
          tFill.style.width = Math.max(0, (timeLeft / 6000) * 100) + '%';

          spawnTick += 30;
          if (spawnTick >= lv(540, 360, 250)) {
            spawnTick = 0;
            const angry = Math.random() < 0.35;
            bubbles.push({
              x: 10 + Math.random() * 80,
              y: 102,
              speed: ((angry ? 2.8 : 2.0) + Math.random() * 1.1) * lv(0.7, 1, 1.2),
              icon: angry ? '💥' : '🫧',
              hit: false
            });
          }

          let html = '';
          for (const b of bubbles) {
            b.y -= b.speed;
            if (!b.hit && b.y >= 8 && b.y <= 30 && Math.abs(b.x - shrimpX) < 12) {
              b.hit = true;
              if (invuln <= 0) {
                splashes++;
                invuln = 360;
                playSfx('splat');
                pot.classList.remove('shake'); void pot.offsetWidth; pot.classList.add('shake');
                shout.textContent = `💥 HOT OIL SPLASH! (Splashes: ${splashes})`;
              }
            }
            if (b.y > -12 && !b.hit) {
              html += `<div style="position:absolute;left:${b.x}%;top:${b.y}%;transform:translate(-50%,-50%);font-size:26px">${b.icon}</div>`;
            }
          }
          bubbles = bubbles.filter(b => b.y > -12 && !b.hit);
          bubbleLayer.innerHTML = html;
          shrimpEl.style.filter = invuln > 0 ? 'brightness(1.6) drop-shadow(0 0 6px #FF4D4D)' : 'none';

          if (timeLeft <= 0) {
            done = true;
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            const q = splashes === 0 ? 'Perfect' : splashes === 1 ? 'Good' : splashes === 2 ? 'Fair' : 'Bad';
            playSfx(q === 'Perfect' || q === 'Good' ? 'ding' : 'bonk');
            finishChaosGame('Tempura Oil-Dodge', '🍤', q);
          }
        }, 30);
      }

      // 7. MISO STIR-VORTEX! (TARGET RPM SPEED METER + MID-STIR DIRECTION REVERSALS!)
      function startMisoStirGame() {
        // Tuned easier: 10s, green zone scored exactly as drawn (24–76), gentler wrong-way penalty,
        // slower reversals with a short grace period right after each switch.
        const MISO_TIME = 10000, MISO_SWITCH_MS = lv(4600, 3400, 2600), MISO_GRACE_MS = lv(900, 600, 350);
        const ZONE = lv([18, 82], [24, 76], [32, 68]);
        let timeLeft = MISO_TIME, progress = 0, rotation = 0, nextMilestone = 25;
        let sinceSwitch = 9999;
        let dragging = false, lastAngle = null, done = false;
        let targetDir = 1; // 1 = clockwise, -1 = counter-clockwise
        let rpm = 0, dirTimer = 0, spills = 0;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🌀 Miso Stir-Vortex!</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout" style="color:#1B5E20">↻ STIR CLOCKWISE! Keep RPM in the GREEN zone!</div>
          <div class="board" style="text-align:center">
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:900;margin-bottom:4px">
              <span>🐌 CLUMPS</span>
              <span id="misoDirBadge" style="background:#C8E6D5;border:2px solid var(--ink);border-radius:99px;padding:1px 10px">↻ CLOCKWISE!</span>
              <span>💥 SPILL!</span>
            </div>
            <div class="gauge" style="height:22px;margin:4px 0 10px">
              <div style="position:absolute;left:${ZONE[0]}%;width:${ZONE[1] - ZONE[0]}%;top:0;bottom:0;background:#C8E6D5;border-left:2px solid var(--ink);border-right:2px solid var(--ink)"></div>
              <div class="needle" id="rpmNeedle" style="left:4%"></div>
            </div>
            <div id="misoBowl" style="position:relative;width:186px;height:186px;margin:4px auto 10px;border-radius:50%;background:radial-gradient(circle,#E9B872 0%,#C97B36 62%,#5C3A21 100%);border:6px solid #3D2314;touch-action:none;user-select:none;cursor:grab;display:flex;align-items:center;justify-content:center">
              <div id="misoSwirl" style="font-size:58px;pointer-events:none;transition:transform 0.04s linear">🌀</div>
              <div style="position:absolute;bottom:6px;pointer-events:none"><img src="${BMW_ASSETS['prop_miso_bowl']}" alt="Miso Bowl" style="width:36px;height:36px;object-fit:contain;display:block" /></div>
            </div>
            <div class="gauge" style="height:24px;margin:4px 0">
              <div class="charge" id="misoFill" style="background:#E09F3E;width:0%"></div>
            </div>
            <div id="misoPct" style="font-weight:900;font-size:14px;margin-top:2px">0%</div>
          </div>
        `;
        const bowl = document.getElementById('misoBowl');
        const swirl = document.getElementById('misoSwirl');
        const fill = document.getElementById('misoFill');
        const pctEl = document.getElementById('misoPct');
        const shout = document.getElementById('shout');
        const tFill = document.getElementById('tFill');
        const rpmNeedle = document.getElementById('rpmNeedle');
        const dirBadge = document.getElementById('misoDirBadge');

        const getAngle = (e) => {
          const rect = bowl.getBoundingClientRect();
          return Math.atan2(e.clientY - (rect.top + rect.height / 2), e.clientX - (rect.left + rect.width / 2));
        };

        bowl.addEventListener('pointerdown', (e) => {
          if (done) return;
          dragging = true;
          bowl.setPointerCapture?.(e.pointerId);
          lastAngle = getAngle(e);
        });
        bowl.addEventListener('pointermove', (e) => {
          if (!dragging || done) return;
          const angle = getAngle(e);
          if (lastAngle !== null) {
            let da = angle - lastAngle;
            if (da > Math.PI) da -= Math.PI * 2;
            if (da < -Math.PI) da += Math.PI * 2;
            const absDa = Math.abs(da);
            if (absDa > 0.015 && absDa < 1.5) {
              const correctDir = (da * targetDir) > 0 || sinceSwitch < MISO_GRACE_MS;
              if (correctDir) {
                rpm = Math.min(100, rpm + absDa * 16);
                rotation += da * (180 / Math.PI) * 0.35;
                swirl.style.transform = `rotate(${rotation}deg) scale(${1 + progress * 0.0025})`;
              } else {
                rpm = Math.max(0, rpm - 2.5);
                shout.style.color = '#D93829';
                shout.textContent = targetDir === 1 ? '⚠️ WRONG WAY! STIR ↻ CLOCKWISE!' : '⚠️ WRONG WAY! STIR ↺ REVERSE!';
              }
            }
          }
          lastAngle = angle;
        });
        const stopDrag = () => { dragging = false; lastAngle = null; };
        bowl.addEventListener('pointerup', stopDrag);
        bowl.addEventListener('pointercancel', stopDrag);

        activeMinigameTimer = setInterval(() => {
          if (done) return;
          timeLeft -= 40;
          dirTimer += 40;
          sinceSwitch += 40;
          rpm = Math.max(0, rpm - 1.2);
          rpmNeedle.style.left = Math.min(94, Math.max(2, rpm)) + '%';
          tFill.style.width = Math.max(0, (timeLeft / MISO_TIME) * 100) + '%';
          if (dirTimer >= MISO_SWITCH_MS - 700 && dirTimer < MISO_SWITCH_MS - 660) {
            dirBadge.textContent = targetDir === 1 ? '↻ ...SWITCH SOON!' : '↺ ...SWITCH SOON!';
          }

          // Mid-stir direction reversal (with a short grace period)
          if (dirTimer >= MISO_SWITCH_MS) {
            dirTimer = 0;
            sinceSwitch = 0;
            targetDir *= -1;
            playSfx('ding');
            dirBadge.textContent = targetDir === 1 ? '↻ CLOCKWISE!' : '↺ REVERSE!';
            dirBadge.style.background = targetDir === 1 ? '#C8E6D5' : '#FCE39D';
            shout.style.color = '#9A6300';
            shout.textContent = targetDir === 1 ? '🔄 SWITCH! STIR ↻ CLOCKWISE!' : '🔄 SWITCH! STIR ↺ REVERSE!';
          }

          if (rpm >= ZONE[0] && rpm <= ZONE[1]) {
            progress = Math.min(100, progress + 1.25);
          } else if (rpm > ZONE[1] + 4) {
            spills++;
            progress = Math.max(0, progress - 0.65);
            if (spills % 8 === 1) {
              bowl.classList.remove('shake'); void bowl.offsetWidth; bowl.classList.add('shake');
              shout.style.color = '#D93829';
              shout.textContent = '💥 TOO FAST! MISO SPILLING!';
            }
          } else if (rpm < 15 && progress > 5) {
            progress = Math.max(0, progress - 0.25);
          }

          fill.style.width = progress + '%';
          pctEl.textContent = Math.floor(progress) + '%';
          while (progress >= nextMilestone && nextMilestone <= 100) {
            playSfx('ding');
            nextMilestone += 25;
          }
          if (progress >= 100) {
            done = true;
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            const q = spills <= 14 && timeLeft >= 1500 ? 'Perfect' : 'Good';
            shout.style.color = '#1B5E20';
            shout.textContent = q === 'Perfect' ? '🌀 MASTER MISO VORTEX!' : '🌀 Smoothly stirred!';
            setTimeout(() => finishChaosGame('Miso Stir-Vortex', '🌀', q), 220);
          } else if (timeLeft <= 0) {
            done = true;
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            const q = progress >= 80 ? 'Good' : progress >= 50 ? 'Fair' : 'Bad';
            playSfx('bonk');
            finishChaosGame('Miso Stir-Vortex', '🌀', q);
          }
        }, 40);
      }

      // 8. SHOO THE HAIRBALL! (TAP OR SWIPE THEM AWAY FROM THE SUSHI PLATTER)
      function startHairballFlickGame() {
        const total = lv(3, 5, 8), flightSecs = lv(1.7, 1.25, 1.0), gap = lv(1.15, 0.75, 0.5);
        let spawned = 0, shooed = 0, resolved = 0, cooldown = 0.25, done = false;
        const hairballs = [];
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>💨 Shoo the Hairball! (0/${total})</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="mama-shout" id="shout">Tap or swipe each 🟤 before it hits the sushi!</div>
          <div class="board mini-arena" id="hairballArena" style="height:300px;min-height:300px;background:linear-gradient(180deg,#FDF6EC 0%,#F3E1C8 100%)">
            <div style="position:absolute;bottom:10px;left:50%;transform:translateX(-50%);font-size:38px;pointer-events:none;z-index:1;white-space:nowrap">🍣🍱🍤</div>
            <div id="splatMark" style="position:absolute;bottom:18px;left:50%;transform:translateX(-50%);font-size:34px;pointer-events:none;z-index:4;opacity:0;transition:opacity 0.2s">💥</div>
          </div>`;
        const arena = document.getElementById('hairballArena');
        const shout = document.getElementById('shout');
        const bannerTitle = content.querySelector('.mama-banner strong');
        const splatMark = document.getElementById('splatMark');

        const spawnHairball = () => {
          spawned++;
          const startX = [14, 86, 50][(spawned - 1) % 3] + (Math.random() * 10 - 5);
          const el = document.createElement('div');
          el.textContent = '🟤';
          el.style.cssText = 'position:absolute;font-size:34px;padding:8px;transform:translate(-50%,-50%);pointer-events:none;z-index:3;transition:transform 0.22s,opacity 0.22s';
          arena.appendChild(el);
          hairballs.push({ el, startX, t: 0, x: startX, y: 10, secs: flightSecs * (0.9 + Math.random() * 0.2), sway: Math.random() * 6.28, active: true });
        };
        const shoo = hb => {
          hb.active = false; shooed++; resolved++;
          playSfx('ding');
          hb.el.textContent = '💨';
          hb.el.style.transform = `translate(${hb.startX < 50 ? '-140%' : '60%'}, -160%) scale(1.3)`;
          hb.el.style.opacity = '0';
          bannerTitle.textContent = `💨 Shoo the Hairball! (${shooed}/${total})`;
          shout.textContent = `💨 Shooed ${shooed}/${total}!`;
        };
        // Hit-tested on the arena so a swipe that starts on empty floor still catches them.
        // A fast swipe reports points far apart, so the whole line between two points counts.
        let lastPt = null;
        const swat = e => {
          if (done) return;
          const r = arena.getBoundingClientRect(), px = e.clientX - r.left, py = e.clientY - r.top;
          const from = lastPt || { x: px, y: py }, dx = px - from.x, dy = py - from.y, len2 = dx * dx + dy * dy;
          hairballs.forEach(hb => {
            if (!hb.active) return;
            const hx = hb.x / 100 * r.width, hy = hb.y / 100 * r.height;
            const t = len2 ? Math.max(0, Math.min(1, ((hx - from.x) * dx + (hy - from.y) * dy) / len2)) : 0;
            if (Math.hypot(from.x + dx * t - hx, from.y + dy * t - hy) < 36) shoo(hb);
          });
          lastPt = { x: px, y: py };
        };
        arena.addEventListener('pointerdown', e => { arena.setPointerCapture?.(e.pointerId); lastPt = null; swat(e); });
        arena.addEventListener('pointermove', e => { if (e.buttons > 0) swat(e); });
        arena.addEventListener('pointerup', () => { lastPt = null; });

        runMiniLoop(arena, dt => {
          if (done) return false;
          if (spawned < total) {
            cooldown -= dt;
            if (cooldown <= 0) { spawnHairball(); cooldown = gap; }
          }
          for (const hb of hairballs) {
            if (!hb.active) continue;
            hb.t += dt / hb.secs;
            const wobble = lv(0, 0, 11) * Math.sin(hb.sway + hb.t * 9) * (1 - hb.t);
            hb.x = hb.startX + (50 - hb.startX) * hb.t + wobble;
            hb.y = 10 + 74 * hb.t - Math.sin(hb.t * Math.PI) * 20;
            hb.el.style.left = hb.x + '%';
            hb.el.style.top = hb.y + '%';
            if (hb.t >= 1) {
              hb.active = false; resolved++;
              playSfx('splat'); hb.el.remove();
              splatMark.style.opacity = '1';
              setTimeout(() => { splatMark.style.opacity = '0'; }, 360);
              arena.classList.remove('shake'); void arena.offsetWidth; arena.classList.add('shake');
              shout.textContent = '🤢 SPLAT! On the deluxe sushi!';
            }
          }
          if (resolved >= total) {
            done = true;
            const missed = total - shooed;
            const q = missed === 0 ? 'Perfect' : missed === 1 ? 'Good' : missed === 2 ? 'Fair' : 'Bad';
            setTimeout(() => { if (arena.isConnected && state.cookingOpen) finishChaosGame('Shoo the Hairball', '💨', q); }, 420);
            return false;
          }
        });
      }

      // === INGREDIENT COMBINING, COOKBOOK, DIFFICULTY & CHEF METRICS ===
      const RECIPES = [
        { dishId: 'salmon', name: 'Salmon Nigiri', combo: ['rice', 'salmon'], unlockAt: 0, tier: 'Starter', desc: 'Classic state-approved salmon over rice.' },
        { dishId: 'tamago', name: 'Tamago Block',  combo: ['rice', 'egg', 'nori'], unlockAt: 0, tier: 'Starter', desc: 'Sweet egg brick bound in regulation nori.' },
        { dishId: 'tuna',   name: 'Tuna Maki',     combo: ['rice', 'tuna', 'nori'], unlockAt: 0, tier: 'Starter', desc: 'Tightly rolled tuna maki.' },
        { dishId: 'salmon', artKey: 'salmon_double', name: 'Double-Meat Salmon', combo: ['rice', 'salmon', 'salmon'], unlockAt: 0, tier: 'Double-Filling (Harder)', desc: 'Double-meat salmon! Kitchen game is Normal or Hard only.', hardBias: true },
        { dishId: 'tamago', artKey: 'tamago_double', name: 'Double-Egg Tamago', combo: ['rice', 'egg', 'egg'], unlockAt: 0, tier: 'Double-Filling (Harder)', desc: 'Double-egg tower! Kitchen game is Normal or Hard only.', hardBias: true },
        { dishId: 'tuna',   artKey: 'tuna_double', name: 'Double-Tuna Executive', combo: ['rice', 'tuna', 'tuna'], unlockAt: 0, tier: 'Double-Filling (Harder)', desc: 'Double ruby tuna! Kitchen game is Normal or Hard only.', hardBias: true },
        { dishId: 'tuna',   artKey: 'politburo_deluxe', name: 'Politburo Deluxe Roll', combo: ['rice', 'tuna', 'salmon'], unlockAt: 3, tier: 'Master (3 Perfects)', desc: 'Elite two-fish roll! Wildcard craving & huge payout.', hardBias: true, wildcard: true },
        { dishId: 'uni',    artKey: 'uni', name: 'Black Market Uni', combo: ['rice', 'uni', 'nori'], unlockAt: 0, tier: 'Contraband (Any Cat!)', desc: 'Satisfies ANY craving on the belt for huge tips!', hardBias: true, wildcard: true },
      ];

      let prepMat = [];
      // === MINI GAME LEVELS: you pick one before every kitchen game ===
      const MINI_LEVELS = {
        easy:   { key: 'easy',   label: 'EASY',   rank: 'Citizen',   payMult: 1.0,  bg: '#C8E6D5' },
        normal: { key: 'normal', label: 'NORMAL', rank: 'Officer',   payMult: 1.35, bg: '#FCE39D' },
        hard:   { key: 'hard',   label: 'HARD',   rank: 'Politburo', payMult: 1.8,  bg: '#F6A896' },
      };
      let activeDiff = MINI_LEVELS.normal;
      // Picks the value for the level being played.
      const lv = (easy, normal, hard) => activeDiff.key === 'easy' ? easy : activeDiff.key === 'hard' ? hard : normal;

      // why: the joke, how: the controls, levels: what changes on Easy / Normal / Hard.
      const MINI_GAMES = {
        fire:     { name: 'Fire Trace', why: 'The Ministry kitchen is on fire again. This is normal.', how: 'Drag the ring along the green path to the flag.', levels: ['Slow flames, no vent', 'Flames and a flame vent', 'Fast flames, short fuse'], start: () => startFireTraceGame() },
        kart:     { name: 'Tuna Kart Drift', why: 'The delivery cat has no licence. Nobody checked.', how: 'Tap a lane. Grab fish, dodge cones.', levels: ['Slow road, few cones', 'Regulation traffic', 'Fast road, mostly cones'], start: () => startFishKartGame() },
        toss:     { name: 'Paper-Memo Toss', why: 'Shred the complaints before Big Whisker reads them.', how: 'Flick up toward the shredder. Mind the wind.', levels: ['Full aim line, lazy shredder', 'Half aim line, more wind', 'No aim line, gale, twitchy shredder'], start: () => startPaperTossGame() },
        mario:    { name: 'Cat Mario Curfew Run', why: 'Curfew started. Run, loaf.', how: 'Tap to hop, hold to jump higher, tap again in the air.', levels: ['Cones only, strolling', 'Cone stacks and drones', 'Sprinting, more drones'], start: () => startRedactMenuGame() },
        wasabi:   { name: 'Wasabi Detonation', why: 'Ration paste must be dispensed obediently.', how: 'Hold, then let go inside the green band.', levels: ['Slow fill, wide band', 'Speeding fill', 'Violent fill, thin band'], start: () => startWasabiDetonationGame() },
        tempura:  { name: 'Tempura Oil-Dodge', why: 'Do not fry the citizen.', how: 'Slide your thumb to dodge the bubbles.', levels: ['A gentle simmer', 'Rolling boil', 'Grease riot'], start: () => startTempuraDodgeGame() },
        miso:     { name: 'Miso Stir-Vortex', why: 'Stir until the clumps confess.', how: 'Circle the bowl. Keep the needle in the green.', levels: ['Wide green, slow switches', 'Regulation green', 'Thin green, quick switches'], start: () => startMisoStirGame() },
        hairball: { name: 'Shoo the Hairball', why: 'Unapproved hairballs inbound.', how: 'Tap or swipe them before they reach the sushi.', levels: ['3 lazy hairballs', '5 brisk hairballs', '8 fast, wobbly hairballs'], start: () => startHairballFlickGame() },
        laser:    { name: 'Laser Crowd Control', why: 'Keep the loafs off the official lunch.', how: 'Drag the red dot. Cats chase it.', levels: ['2 dopey cats', '3 cats, bored if the dot stops', '4 cats who bore quickly'], start: () => startLaserHerdGame() },
        shrink:   { name: 'Nori Shrink-Wrap Squeeze', why: 'All rations must fit the regulation box.', how: 'Hold to squeeze, let go inside the green.', levels: ['1 cube, wide green', '2 cubes, narrow green', '3 cubes, no warning light'], start: () => startShrinkWrapGame() },
        gong:     { name: 'Curfew Gong', why: 'Ring on time. The drone is counting.', how: 'Tap the moment the cat pops out.', levels: ['Relaxed reflexes', 'Sharp reflexes', 'Very sharp, with decoy drones'], start: () => startCurfewGongGame() },
        salmon:   { name: 'Salmon Nigiri', why: 'Cut straight. The camera is watching.', how: 'Slice the dashed lines, then press the rice.', levels: ['4 slow cuts', '5 cuts', '6 quick cuts'], start: dish => startSalmonStep1(dish) },
        tamago:   { name: 'Tamago Pan-Flip', why: 'Dropped eggs go on your permanent file.', how: 'Tap FLIP when the needle is over the zone.', levels: ['3 slow flips, big zone', '4 flips', '4 fast flips, small zone'], start: dish => startTamagoFlip(dish) },
        tuna:     { name: 'Red Light Roll', why: 'Big Whisker does not permit visible rolling.', how: 'Swipe up to roll. Freeze when watched.', levels: ['Long warning', 'Short warning', 'Blink and you are caught'], start: dish => startTunaMakiRoll(dish) },
      };

      const MINI_LEVEL_KEY = 'bmw_mini_levels';
      function savedMiniLevels() {
        try { return JSON.parse(localStorage.getItem(MINI_LEVEL_KEY)) || {}; } catch (e) { return {}; }
      }

      // A derpy cat from your own roster, for the ready screen and the games.
      function miniCat() {
        const ids = (state.unlocked && state.unlocked.length) ? state.unlocked : ['mochi'];
        return CATS.find(c => c.id === ids[Math.floor(Math.random() * ids.length)]) || CATS[0];
      }

      // Ready screen: what the game is, how to play it, and three levels. Tapping a level starts it.
      function showMiniReady(gameId, dish, needsNormal) {
        const g = MINI_GAMES[gameId];
        let last = savedMiniLevels()[gameId] || 'normal';
        if (needsNormal && last === 'easy') last = 'normal';
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>${g.name}</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="mini-brief">
            <div class="mini-brief-cat">${catSVG(miniCat(), 'happy', 76)}</div>
            <div><div class="mini-why">${g.why}</div><div class="mini-how">${g.how}</div></div>
          </div>
          <div class="mini-levels">
            ${Object.values(MINI_LEVELS).map((L, i) => {
              const locked = needsNormal && L.key === 'easy';
              return `<button type="button" class="mini-level${L.key === last ? ' last' : ''}" data-level="${L.key}" style="background:${L.bg}"${locked ? ' disabled' : ''}>
                <span class="ml-name">${L.label}<small>${L.rank}</small></span>
                <span class="ml-what">${locked ? 'Double filling: Normal or Hard' : g.levels[i]}</span>
                <span class="ml-pay">${L.payMult}× 🐟</span>
              </button>`;
            }).join('')}
          </div>`;
        content.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => {
          activeDiff = MINI_LEVELS[b.dataset.level];
          const all = savedMiniLevels(); all[gameId] = activeDiff.key;
          try { localStorage.setItem(MINI_LEVEL_KEY, JSON.stringify(all)); } catch (e) {}
          playSfx('flip');
          g.start(dish);
        }));
      }

      // Frame loop for the kitchen games. It stops by itself once the game is closed or replaced.
      function runMiniLoop(root, step) {
        let last = null;
        const frame = now => {
          if (!root.isConnected || !state.cookingOpen) return;
          const dt = last === null ? 0 : Math.min(0.05, (now - last) / 1000);
          last = now;
          if (step(dt) === false) return;
          requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
      }

      let cookNeedsNormal = false;

      function ensureMetrics() {
        if (!state.metrics) state.metrics = { cooked: 0, perfects: 0, hardClears: 0, bestStreak: 0 };
        if (typeof state.metrics.bestStreak !== 'number') state.metrics.bestStreak = 0;
        return state.metrics;
      }

      function updatePrepMatUI() {
        const el = document.getElementById('prepMatText');
        if (!el) return;
        const icons = ING_ICONS;
        if (prepMat.length === 0) {
          el.textContent = 'PREP MAT: (Tap ingredients in the pantry!)';
          const cb = document.getElementById('cookComboBtn');
          if (cb) cb.classList.remove('cook-ready');
          renderOrderBoard();
          return;
        }
        const match = findMatchingRecipe(prepMat);
        el.innerHTML = `PREP MAT: ${prepMat.map(i => icons[i]).join(' + ')}${match ? ` → ${match.name}! Tap COOK` : ''}`;
        const cb = document.getElementById('cookComboBtn');
        if (cb) cb.classList.toggle('cook-ready', !!match);
        renderOrderBoard();
      }

      function findMatchingRecipe(ings) {
        const m = ensureMetrics();
        const sorted = [...ings].sort().join(',');
        return RECIPES.find(r => m.perfects >= r.unlockAt && [...r.combo].sort().join(',') === sorted) || null;
      }

      // The starter recipe used to make each dish (what the 🎯 SUSHI GOAL board shows).
      function recipeForDish(dishId) {
        const m = ensureMetrics();
        return RECIPES.find(r => r.dishId === dishId && r.tier === 'Starter' && m.perfects >= r.unlockAt)
          || RECIPES.find(r => r.dishId === dishId) || null;
      }

      // Active orders at the sushi bar, in seat order: [{ seatIdx, cat, dishes, mega }]
      function getActiveOrders() {
        const out = [];
        const unlockedSeats = seatCount();
        (state.seats || []).forEach((s, i) => {
          if (i >= unlockedSeats || s.empty) return;
          const list = (s.cravings && s.cravings.length) ? s.cravings : [s.craving];
          out.push({ seatIdx: i, cat: CATS.find(c => c.id === s.catId) || CATS[0], dishes: list, mega: !!s.mega, patience: s.patience });
        });
        return out;
      }

      // Ingredients needed for the next dish of every active order (highlighted ★ on the belts).
      // Recipes are for players to memorize (📖 Recipes still has them), so no ingredient hints on screen.
      const SHOW_RECIPE_HINTS = false;
      function getNeededIngredients() {
        const set = new Set();
        if (!SHOW_RECIPE_HINTS) return set;
        getActiveOrders().forEach(o => {
          const r = recipeForDish(o.dishes[0]);
          if (!r) return;
          const matLeft = [...prepMat];
          r.combo.forEach(i => {
            const k = matLeft.indexOf(i);
            if (k !== -1) matLeft.splice(k, 1); else set.add(i);
          });
        });
        return set;
      }

      // Dark strip above the ingredient belts: what the factory sends and what drops next.
      function renderChuteFeed() {
        const el = document.getElementById('chuteFeed');
        if (!el) return;
        const html = FAC.chuteHtml(), dropping = window._chuteLastDrop && Date.now() - window._chuteLastDrop < 900;
        el.classList.toggle('dropping', !!dropping);
        if (el._h !== html) { el._h = html; el.innerHTML = html; }
      }

      function renderOrderBoard() {
        const el = document.getElementById('orderBoard');
        if (!el) return;
        const icons = ING_ICONS;
        const orders = getActiveOrders();
        const matMatch = findMatchingRecipe(prepMat);
        const key = JSON.stringify([orders.map(o => [o.seatIdx, o.cat.id, o.dishes, o.mega]), prepMat, matMatch ? matMatch.name : '']);
        if (el.dataset.key === key) return;
        el.dataset.key = key;
        const rows = orders.map(o => {
          const dish = o.dishes[0];
          const r = recipeForDish(dish);
          const matLeft = [...prepMat];
          const ingHtml = r ? r.combo.map(ing => {
            const k = matLeft.indexOf(ing);
            const have = k !== -1;
            if (have) matLeft.splice(k, 1);
            return `<span class="ob-ing ${have ? 'have' : ''}">${icons[ing]}</span>`;
          }).join('+') : '';
          const ready = !!(matMatch && matMatch.dishId === dish);
          const more = o.dishes.length > 1 ? `<span class="ob-tag">${o.mega ? '👑 MEGA · ' : ''}${o.dishes.length} left</span>` : '';
          return `<div class="ob-row ${o.mega ? 'mega' : ''}">
            <span class="ob-name">${getCatName(o.cat).split(' ').slice(-1)[0]}:</span>
            ${pixelDishSVG(dish, 22)}
            <span class="ob-recipe">wants ${DISHES[dish] ? DISHES[dish].name : dish}${SHOW_RECIPE_HINTS ? ` = ${ingHtml}` : ''}</span>
            ${ready ? '<span class="ob-tag ready">✓ COOK!</span>' : more}
          </div>`;
        }).join('');
        el.innerHTML = `
          <div class="ob-head"><span>🎯 SUSHI GOAL</span><span style="font-size:9px;opacity:0.75">memorize the recipes!</span></div>
          <div class="ob-steps">① Tap the right ingredients in the 🧺 pantry (forgot? 📖 Recipes) ▸ ② 🔪 COOK SUSHI ▸ ③ plate rides the top 🍣 belt to the cat. ⚙️ Factory Sushi Makers send plates too.</div>
          ${rows || '<div class="ob-row" style="opacity:0.7">Waiting for a hungry cat to sit down…</div>'}`;
      }

      // Put ingredients onto the free spots of Ingredient Belts A/B (used by Quick Drop and the belt cat).
      function dropIngredientsOnBelts(list) {
        if (!state.beltIngs) state.beltIngs = [];
        let placed = 0;
        list.forEach((ingId, i) => {
          const pref = i % 2;
          for (const lane of [pref, 1 - pref]) {
            let spot = -1;
            for (let x = 6; x <= 76; x += 14) {
              if (!state.beltIngs.some(b => (b.lane || 0) === lane && Math.abs(b.x - x) < 13)) { spot = x; break; }
            }
            if (spot !== -1) {
              state.beltIngs.push({ uid: 'drop-' + Date.now() + '-' + i + '-' + Math.floor(Math.random() * 1e6), ingId, x: spot, lane });
              placed++;
              return;
            }
          }
        });
        return placed;
      }

      // Tapping the sleeping belt cat: +5 🐟 and 6 ingredients into the pantry (one of each, plus an extra rice).
      const BELT_CAT_GIFT = ['rice', 'salmon', 'rice', 'tuna', 'egg', 'nori'];
      window.wakeBeltSleeper = () => {
        if (!state.beltSleeper) return;
        const sc = CATS.find(c => c.id === state.beltSleeper.catId) || CATS[0];
        const atX = state.beltSleeper.x;
        state.beltSleeper = null;
        state.chips += 5;
        let placed = 0;
        BELT_CAT_GIFT.forEach(k => { if ((state.stock[k] || 0) < state.stockCap) { state.stock[k] = (state.stock[k] || 0) + 1; placed++; } });
        updateStockUI();
        playSfx('purr');
        setTimeout(() => playSfx('ding'), 160);
        const beltEl = document.getElementById('beltDishes')?.parentElement;
        if (beltEl) {
          beltEl.style.position = 'relative';
          const icons = ING_ICONS;
          BELT_CAT_GIFT.forEach((ing, i) => {
            const fx = document.createElement('span');
            fx.className = 'ing-pop';
            fx.innerHTML = icons[ing];
            fx.style.left = Math.max(6, Math.min(94, atX)) + '%';
            fx.style.setProperty('--dx', ((i - 2.5) * 22) + 'px');
            fx.style.animationDelay = (i * 0.06) + 's';
            beltEl.appendChild(fx);
            setTimeout(() => fx.remove(), 1400);
          });
        }
        showToast(placed > 0
          ? `😻 Petted ${sc.name} off the belt! +5 🐟 and ${placed} ingredients into your pantry!`
          : `😻 Petted ${sc.name} off the belt! +5 🐟 (pantry is full!)`);
        saveState();
        updateShiftLiveDOM();
      };

      window.grabBeltIngredient = (uid) => {
        if (!state.beltIngs) return;
        const idx = state.beltIngs.findIndex(b => b.uid === uid);
        if (idx === -1) return;
        if (prepMat.length >= 3) {
          playSfx('bonk');
          showToast('🔪 Chef\'s Mat is full (max 3)! Tap COOK SUSHI or Clear.');
          return;
        }
        const [item] = state.beltIngs.splice(idx, 1);
        prepMat.push(item.ingId);
        playSfx('ding');
        updatePrepMatUI();
        saveState();
        updateShiftLiveDOM();
      };

      window.quickDropBeltIng = () => {
        if (!state.beltIngs) state.beltIngs = [];
        dropIngredientsOnBelts(['rice', 'salmon', 'egg', 'tuna', 'nori']);
        playSfx('ding');
        showToast('📦 Emergency Factory Drop sent onto both ingredient belts!');
        updateShiftLiveDOM();
      };

      // Randomly send a sleeping cat riding across the conveyor belt & move both ingredient belts with zero-collision 14% spacing per lane!
      setInterval(() => {
        if (state.mode !== 'landscape' || state.landscapeTab !== 'shift' || state.cookingOpen) return;
        if (state.beltIngs && state.beltIngs.length > 0) {
          [0, 1].forEach(lane => {
            const laneItems = state.beltIngs.filter(bi => (bi.lane || 0) === lane);
            laneItems.sort((a, b) => b.x - a.x);
            for (let i = 0; i < laneItems.length; i++) {
              const bi = laneItems[i];
              let nextX = bi.x + 1.25;
              if (i > 0) {
                const ahead = laneItems[i - 1];
                if (ahead.x - nextX < 14) nextX = Math.max(bi.x, ahead.x - 14);
              }
              bi.x = nextX;
            }
          });
          state.beltIngs = state.beltIngs.filter(bi => bi.x <= 104);
        }
        if (state.beltSleeper) {
          state.beltSleeper.x += 1.25;
          if (state.beltSleeper.x > 105) state.beltSleeper = null;
        } else {
          const napMult = (window.ECON && typeof ECON.bonuses === 'function' && ECON.bonuses().napMult) || 1;
          if (Math.random() < 0.008 * napMult) {
            const cid = state.unlocked[Math.floor(Math.random() * state.unlocked.length)] || 'mochi';
            state.beltSleeper = { catId: cid, x: 0 };
          }
        }
      }, 90);

      function updateStockUI() {
        ['rice', 'salmon', 'egg', 'tuna', 'nori', 'uni'].forEach(k => {
          const el = document.getElementById('stk-' + k);
          if (el) el.textContent = state.stock[k] ?? 0;
        });
      }

      window.restockAllIngredients = () => {
        if (state.chips < 10) { playSfx('bonk'); showToast('Need 🐟 10 to restock all bowls!'); return; }
        state.chips -= 10;
        ['rice', 'salmon', 'egg', 'tuna', 'nori'].forEach(k => { state.stock[k] = state.stockCap; });
        playSfx('ding');
        saveState();
        updateHud();
        updateStockUI();
        showToast(`📦 All ingredient bowls restocked to ${state.stockCap}!`);
      };

      window.upgradeStockCap = () => {
        const cost = 35 + Math.max(0, state.stockCap - 10) * 5;
        if (state.chips < cost) { playSfx('bonk'); showToast(`Need 🐟 ${cost} to upgrade supply cap!`); return; }
        state.chips -= cost;
        state.stockCap += 5;
        playSfx('fanfare');
        saveState();
        renderScreen();
        showToast(`📦 Supply bowl capacity upgraded to ${state.stockCap}!`);
      };

      let lastPhotoTime = 0;
      window.snapHousePhoto = () => {
        const now = Date.now();
        if (now - lastPhotoTime < 8000) {
          const left = Math.ceil((8000 - (now - lastPhotoTime)) / 1000);
          showToast(`📸 Camera recharging... (${left}s)`);
          return;
        }
        lastPhotoTime = now;
        playSfx('shutter');
        const hp = document.querySelector('.house-preview');
        if (hp) {
          const flash = document.createElement('div');
          flash.style.cssText = 'position:absolute;inset:0;background:#fff;opacity:0.92;z-index:50;pointer-events:none;transition:opacity 0.32s ease-out';
          hp.appendChild(flash);
          requestAnimationFrame(() => { flash.style.opacity = '0'; });
          setTimeout(() => flash.remove(), 340);
        }
        const cid = state.unlocked[Math.floor(Math.random() * state.unlocked.length)] || 'mochi';
        const cat = CATS.find(c => c.id === cid) || CATS[0];
        const poses = ['loafing', 'napping on duty', 'staring at the CCTV', 'inspecting a cardboard box', 'plotting extra salmon'];
        const pose = poses[Math.floor(Math.random() * poses.length)];
        state.chips += 5;
        saveState();
        updateHud();
        showToast(`📸 Snapped ${getCatName(cat)} ${pose}! Saved to Ministry Archives (+5 🐟)`);
      };

      window.addIngredient = (ing) => {
        if (prepMat.length >= 3) { showToast('Prep Mat is full (max 3 ingredients)!'); return; }
        if ((state.stock[ing] ?? 0) <= 0) {
          playSfx('bonk');
          showToast(`⚠️ Out of ${ing}! Wait for Factory restock or tap + Restock All!`);
          return;
        }
        state.stock[ing]--;
        prepMat.push(ing);
        playSfx('ding');
        updateStockUI();
        updatePrepMatUI();
        saveState();
      };

      window.clearPrepMat = () => {
        if (prepMat.length > 0) {
          prepMat = [];
          state.quota = Math.max(0, state.quota - 4);
          window.ECON && ECON.recordEvent && ECON.recordEvent('wasted', 1);
          playSfx('bonk');
          showToast('⚠️ MINISTRY WASTE VIOLATION (-4% Quota)');
          saveState();
          updateShiftLiveDOM();
        }
        updatePrepMatUI();
      };

      window.cookFromPrepMat = () => {
        const rec = findMatchingRecipe(prepMat);
        if (!rec) {
          playSfx('bonk');
          showToast('❌ Unknown combo! Check 📖 Cookbook for valid recipes.');
          return;
        }
        prepMat = [];
        updatePrepMatUI();
        cookNeedsNormal = !!rec.hardBias;
        openCooking(rec.dishId, false, rec.artKey || null, !!(rec.wildcard || rec.dishId === 'uni' || rec.artKey === 'politburo_deluxe'));
      };

      window.openCookbook = () => {
        const m = ensureMetrics();
        const icons = ING_ICONS;
        document.getElementById('modalBg').classList.add('open');
        document.getElementById('modalContent').innerHTML = `
          <div class="mama-banner">
            <strong>📖 Ministry Sushi Cookbook & Metrics</strong>
            <button onclick="closeCooking()">CLOSE</button>
          </div>
          <div style="display:flex;justify-content:space-around;background:#EFE6D5;border:2px solid var(--ink);border-radius:10px;padding:6px;margin-bottom:8px;font-family:monospace;font-size:10px;font-weight:800">
            <span>🍣 Cooked: ${m.cooked}</span>
            <span>⭐ Perfects: ${m.perfects}</span>
            <span>🏆 Best Streak: x${m.bestStreak}</span>
          </div>
          <div style="max-height:240px;overflow-y:auto">
            ${RECIPES.map(r => {
              const unlocked = m.perfects >= r.unlockAt;
              return `<div class="card" style="display:flex;align-items:center;justify-content:space-between;gap:8px;opacity:${unlocked?1:0.6}">
                <div style="display:flex;align-items:center;gap:8px">
                  ${pixelDishSVG(r.dishId, 30, r.artKey || null)}
                  <div>
                    <div style="font-size:11px;font-weight:900">${r.name} <span class="pill" style="font-size:9px">${r.tier}</span></div>
                    <div style="font-family:monospace;font-size:10px;font-weight:800">${r.combo.map(i => icons[i]).join(' + ')}</div>
                    <div style="font-size:10px;opacity:0.8">${unlocked ? r.desc : `🔒 Unlock at ${r.unlockAt} Perfect dishes`}</div>
                  </div>
                </div>
                ${unlocked ? `<button style="font-size:10px;background:var(--mint)" onclick="quickLoadRecipe('${r.combo.join(',')}')">Load</button>` : ''}
              </div>`;
            }).join('')}
          </div>
        `;
      };

      window.quickLoadRecipe = (csv) => {
        const needed = csv.split(',');
        const counts = {};
        needed.forEach(k => { counts[k] = (counts[k] || 0) + 1; });
        for (const [k, cnt] of Object.entries(counts)) {
          if ((state.stock[k] ?? 0) < cnt) {
            playSfx('bonk');
            showToast(`⚠️ Not enough ${k} in stock! Tap + Restock All!`);
            return;
          }
        }
        needed.forEach(k => { state.stock[k]--; });
        prepMat = needed;
        closeCooking();
        updateStockUI();
        updatePrepMatUI();
        saveState();
        showToast('📖 Ingredients loaded onto Prep Mat! Click 🔪 COOK!');
      };

      // 9. 🔴 LASER-POINTER CROWD CONTROL: lure your own cats away from the VIP sashimi.
      function startLaserHerdGame() {
        const total = lv(6500, 7500, 8500), boredAfter = lv(Infinity, 0.9, 0.6);
        let done = false, hits = 0, clock = 0, still = 0, bored = false;
        let laser = { x: 20, y: 20 };
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🔴 Laser Crowd Control</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">Drag the 🔴 to pull the cats off the 🍣</div>
          <div class="board mini-arena" id="laserArena" style="height:300px;min-height:300px;background:radial-gradient(circle,#FFFDF9 0%,#F5E6D3 75%,#E6D2B8 100%);cursor:crosshair">
            <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:#FCE39D;border:3px dashed #D93829;display:flex;align-items:center;justify-content:center;font-size:30px;pointer-events:none;z-index:2">🍣</div>
            <div id="laserDot" style="position:absolute;left:20%;top:20%;transform:translate(-50%,-50%);font-size:24px;pointer-events:none;z-index:5;filter:drop-shadow(0 0 8px #FF2A2A)">🔴</div>
          </div>`;
        const arena = document.getElementById('laserArena');
        const dotEl = document.getElementById('laserDot');
        const shout = document.getElementById('shout');
        const tFill = document.getElementById('tFill');
        const cats = [[18, 22], [82, 24], [50, 86], [16, 80]].slice(0, lv(2, 3, 4)).map(([x, y]) => {
          const el = document.createElement('div');
          el.style.cssText = 'position:absolute;pointer-events:none;z-index:3;transform:translate(-50%,-50%)';
          el.innerHTML = catSVG(miniCat(), 'happy', 46);
          el.style.left = x + '%'; el.style.top = y + '%';
          arena.appendChild(el);
          return { x, y, cd: 0, el };
        });

        const moveLaser = e => {
          if (done) return;
          const r = arena.getBoundingClientRect();
          const x = Math.max(6, Math.min(94, (e.clientX - r.left) / r.width * 100));
          const y = Math.max(8, Math.min(92, (e.clientY - r.top) / r.height * 100));
          if (Math.hypot(x - laser.x, y - laser.y) > 1.2) { still = 0; if (bored) { bored = false; shout.textContent = '👀 The dot moved! They are interested again.'; } }
          laser = { x, y };
          dotEl.style.left = x + '%';
          dotEl.style.top = y + '%';
        };
        arena.addEventListener('pointerdown', e => { arena.setPointerCapture?.(e.pointerId); moveLaser(e); });
        arena.addEventListener('pointermove', e => { if (e.buttons > 0 || e.pointerType === 'touch') moveLaser(e); });

        runMiniLoop(arena, dt => {
          if (done) return false;
          clock += dt; still += dt;
          const left = total - clock * 1000, k = dt / 0.03;
          tFill.style.width = Math.max(0, left / total * 100) + '%';
          if (!bored && still > boredAfter) { bored = true; shout.textContent = '😾 Bored! Keep the dot moving.'; }
          for (const c of cats) {
            if (c.cd > 0) c.cd -= dt;
            // Cats chase the dot with a sneaky drift toward the platter. A still dot bores them.
            const dlx = laser.x - c.x, dly = laser.y - c.y, dLaser = Math.hypot(dlx, dly) || 1;
            const dcx = 50 - c.x, dcy = 50 - c.y, dCenter = Math.hypot(dcx, dcy) || 1;
            const pull = bored ? 0 : lv(1.6, 1.45, 1.35), drift = bored ? 0.95 : lv(0.3, 0.46, 0.62);
            const step = Math.min(pull, dLaser);
            c.x = Math.max(6, Math.min(94, c.x + ((dlx / dLaser) * step + (dcx / dCenter) * drift) * k));
            c.y = Math.max(8, Math.min(92, c.y + ((dly / dLaser) * step + (dcy / dCenter) * drift) * k));
            if (c.cd <= 0 && Math.hypot(c.x - 50, c.y - 50) < 13) {
              hits++; c.cd = 0.9;
              c.x = c.x < 50 ? 12 : 88; c.y = c.y < 50 ? 12 : 88;
              playSfx('bonk');
              arena.classList.remove('shake'); void arena.offsetWidth; arena.classList.add('shake');
              shout.textContent = `😼 CHOMP! VIP sashimi nibbled! (${hits})`;
            }
            c.el.style.left = c.x + '%'; c.el.style.top = c.y + '%';
          }
          if (left <= 0) {
            done = true;
            const q = hits === 0 ? 'Perfect' : hits === 1 ? 'Good' : hits === 2 ? 'Fair' : 'Bad';
            playSfx(q === 'Perfect' || q === 'Good' ? 'ding' : 'bonk');
            finishChaosGame('Laser-Pointer Crowd Control', '🔴', q);
            return false;
          }
        });
      }

      // 10. 🤏 NORI SHRINK-WRAP SQUEEZE: hold to squeeze each ration cube into its regulation box.
      function startShrinkWrapGame() {
        const cubes = lv(1, 2, 3), perfW = lv(12, 8, 6), goodPad = lv(7, 4, 3);
        const v0 = lv(28, 38, 46), accel = lv(30, 50, 68), total = lv(7000, 9000, 11000);
        const warn = activeDiff.key !== 'hard';
        let squeeze = 0, held = 0, holding = false, done = false, clock = 0, pause = 0;
        let cubeNo = 1, scores = [], PERF, GOOD;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🤏 Shrink-Wrap (1/${cubes})</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">HOLD to squeeze, let go in the GREEN. It speeds up!</div>
          <div class="board mini-arena" id="sqBoard" style="padding:12px;text-align:center;display:block">
            <div style="position:relative;height:130px;display:flex;align-items:center;justify-content:center">
              <div id="rationCube" style="width:128px;height:128px;border-radius:18px;background:linear-gradient(135deg,#3A3533 0%,#222 100%);border:3px solid var(--ink);display:flex;align-items:center;justify-content:center;font-size:38px;color:#fff">🍙</div>
              <div id="sqTargetBox" style="position:absolute;border:3px dashed #2E7D32;background:rgba(200,230,213,0.18);border-radius:12px;pointer-events:none"></div>
              <div id="sqTargetTag" style="position:absolute;top:2px;right:6px;font-family:monospace;font-size:10px;font-weight:900;background:#C8E6D5;border:2px solid #2E7D32;border-radius:99px;padding:1px 7px">TARGET ⬚</div>
            </div>
            <div class="gauge" id="sqGauge" style="height:26px;margin:8px 0">
              <div id="sqGood" style="position:absolute;top:0;bottom:0;background:#EAF5D9"></div>
              <div id="sqPerf" style="position:absolute;top:0;bottom:0;background:#A8D5BA;border-left:2px solid #2E7D32;border-right:2px solid #2E7D32"></div>
              <div style="position:absolute;left:96%;width:4%;top:0;bottom:0;background:#F6A896"></div>
              <div class="charge" id="sqFill" style="background:var(--mustard);width:0%"></div>
            </div>
            <div class="gauge-readout"><span style="font-size:10px">DARK GREEN = ⭐ PERFECT · 💥 at 96%</span><span class="now" id="sqRead">0%</span></div>
            <button id="sqBtn" style="width:100%;padding:18px;margin-top:10px;font-size:15px;font-weight:900;background:var(--salmon);touch-action:none">🤏 HOLD TO SQUEEZE!</button>
          </div>`;
        const cube = document.getElementById('rationCube');
        const sqFill = document.getElementById('sqFill');
        const sqBtn = document.getElementById('sqBtn');
        const shout = document.getElementById('shout');
        const tFill = document.getElementById('tFill');
        const sqBoard = document.getElementById('sqBoard');
        const sqBox = document.getElementById('sqTargetBox');
        const sqTag = document.getElementById('sqTargetTag');
        const banner = content.querySelector('.mama-banner strong');
        const sqUi = { gauge: document.getElementById('sqGauge'), readout: document.getElementById('sqRead'), btn: sqBtn };

        // Every cube gets its own box size, so you cannot learn one rhythm.
        const newCube = () => {
          const start = 52 + Math.floor(Math.random() * (32 - perfW));
          PERF = [start, start + perfW];
          GOOD = [start - goodPad, start + perfW + goodPad];
          squeeze = 0; held = 0; holding = false;
          document.getElementById('sqPerf').style.cssText += `;left:${PERF[0]}%;width:${perfW}%`;
          document.getElementById('sqGood').style.cssText += `;left:${GOOD[0]}%;width:${GOOD[1] - GOOD[0]}%`;
          const px = Math.round(128 * (1 - ((start + perfW / 2) / 100) * 0.48));
          sqBox.style.width = sqBox.style.height = px + 'px';
          banner.textContent = `🤏 Shrink-Wrap (${cubeNo}/${cubes})`;
          cube.textContent = '🍙'; cube.style.transform = 'scale(1)';
          paint('under');
        };
        const paint = z => {
          const on = warn && z === 'perfect', over = warn && z === 'over';
          sqFill.style.width = Math.min(100, squeeze) + '%';
          sqBox.style.borderStyle = on ? 'solid' : 'dashed';
          sqBox.style.borderColor = on ? '#1B5E20' : over ? 'var(--alert)' : '#2E7D32';
          sqBox.style.boxShadow = on ? '0 0 0 4px #76C893, 0 0 22px 6px rgba(118,200,147,0.95)' : 'none';
          sqTag.textContent = on ? '✅ IN TARGET!' : over ? '⚠️ TOO TIGHT' : 'TARGET ⬚';
          sqTag.style.background = on ? '#FCE39D' : over ? '#F6A896' : '#C8E6D5';
          sqBoard.style.background = on ? '#DFF3E5' : over ? '#FBE3DC' : '#EFE4D2';
          sqBtn.textContent = on ? '✅ LET GO NOW!' : over ? '⚠️ LET GO!!' : holding ? '🤏 SQUEEZING...' : '🤏 HOLD TO SQUEEZE!';
          if (warn) updateHoldGauge(sqUi, squeeze, GOOD, PERF);
          else { sqUi.readout.textContent = `${Math.round(squeeze)}%`; sqBtn.classList.remove('hold-btn-ready'); }
        };
        const finish = () => {
          done = true;
          while (scores.length < cubes) scores.push(0);
          const q = scores.every(s => s === 3) ? 'Perfect' : scores.every(s => s >= 2) ? 'Good'
            : scores.reduce((a, b) => a + b, 0) >= cubes ? 'Fair' : 'Bad';
          playSfx(q === 'Perfect' || q === 'Good' ? 'ding' : 'bonk');
          setTimeout(() => { if (sqBoard.isConnected && state.cookingOpen) finishChaosGame('Nori Shrink-Wrap Squeeze', '🤏', q); }, 450);
        };
        const score = popped => {
          holding = false;
          const s = popped ? 0 : (squeeze >= PERF[0] && squeeze <= PERF[1]) ? 3
            : (squeeze >= GOOD[0] && squeeze <= GOOD[1]) ? 2 : (squeeze >= GOOD[0] - 14) ? 1 : 0;
          scores.push(s);
          if (popped) { playSfx('splat'); cube.textContent = '💥'; }
          else playSfx(s >= 2 ? 'ding' : 'bonk');
          shout.textContent = popped ? '💥 IT BURST!' : s === 3 ? '⭐ PERFECT WRAP!' : s === 2 ? '👍 GOOD WRAP' : squeeze < PERF[0] ? '🫧 Too loose' : '😵 Too tight';
          pause = 0.55;
        };

        sqBtn.addEventListener('pointerdown', e => {
          if (done || pause > 0) return;
          holding = true;
          sqBtn.setPointerCapture?.(e.pointerId);
          shout.textContent = '🤏 Squeezing...';
        });
        const onRelease = () => { if (holding && !done) score(false); };
        sqBtn.addEventListener('pointerup', onRelease);
        sqBtn.addEventListener('pointercancel', onRelease);

        newCube();
        runMiniLoop(sqBoard, dt => {
          if (done) return false;
          clock += dt;
          const left = total - clock * 1000;
          tFill.style.width = Math.max(0, left / total * 100) + '%';
          if (pause > 0) {
            pause -= dt;
            if (pause <= 0) {
              if (scores.length >= cubes) { finish(); return false; }
              cubeNo++; newCube(); shout.textContent = `Next cube! ${cubeNo} of ${cubes}`;
            }
          } else if (holding) {
            held += dt;
            squeeze = v0 * held + accel * held * held / 2;
            const wig = Math.sin(clock * 40) * (squeeze > 75 ? 5 : 2);
            cube.style.transform = `scale(${Math.max(0.48, 1 - (squeeze / 100) * 0.48)}) rotate(${wig}deg)`;
            paint(squeeze > GOOD[1] ? 'over' : squeeze >= PERF[0] && squeeze <= PERF[1] ? 'perfect' : 'under');
            if (squeeze >= 96) score(true);
          }
          if (left <= 0) { if (holding) score(false); finish(); return false; }
        });
      }

      // 11. 🔔 FISH-BELL CURFEW GONG (3 ROUNDS: TAP WITHIN 380ms WHEN CUCKOO-CAT POPS OUT!)
      function startCurfewGongGame() {
        const limit = lv(600, 430, 300), decoys = lv(0, 0, 0.6);
        let round = 0, wins = 0, phase = 'wait', popAt = 0, done = false;
        let roundTimeout = null;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🔔 Fish-Bell Curfew Gong (0/3)</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="mama-shout" id="shout">Wait for the cuckoo-cat, then tap within ${limit}ms!</div>
          <div class="board" style="text-align:center;user-select:none">
            <div id="cuckooStage" style="height:126px;display:flex;align-items:center;justify-content:center;font-size:38px;font-weight:900;background:#FAF3E6;border:3px solid var(--ink);border-radius:12px;margin-bottom:10px">
              🚪 ...
            </div>
            <button id="gongBtn" style="width:100%;padding:18px;font-size:16px;font-weight:900;background:var(--mustard)">🔔 RING GONG!</button>
          </div>
        `;
        const stage = document.getElementById('cuckooStage');
        const gongBtn = document.getElementById('gongBtn');
        const shout = document.getElementById('shout');
        const banner = content.querySelector('.mama-banner strong');

        const clearRoundTimers = () => {
          if (roundTimeout) { clearTimeout(roundTimeout); roundTimeout = null; }
        };

        const nextRound = () => {
          if (done || !stage.isConnected || !state.cookingOpen) return;
          clearRoundTimers();
          if (round >= 3) {
            done = true;
            const q = wins === 3 ? 'Perfect' : wins === 2 ? 'Good' : wins === 1 ? 'Fair' : 'Bad';
            playSfx(q === 'Perfect' || q === 'Good' ? 'ding' : 'bonk');
            finishChaosGame('Fish-Bell Curfew Gong', '🔔', q);
            return;
          }
          round++;
          banner.textContent = `🔔 Fish-Bell Curfew Gong (${round}/3)`;
          phase = 'wait';
          stage.style.background = '#FAF3E6';
          stage.textContent = '🚪 ...';
          shout.textContent = `Round ${round}/3: Hold steady... wait for 🐱🔔 NOW!`;

          const delay = 800 + Math.floor(Math.random() * 1200);
          const popOut = () => {
            if (done || !stage.isConnected || !state.cookingOpen) return;
            phase = 'go';
            popAt = performance.now();
            stage.style.background = '#FCE39D';
            stage.textContent = '🐱🔔 NOW!';
            playSfx('ding');
            roundTimeout = setTimeout(() => {
              if (done || phase !== 'go') return;
              phase = 'cooldown';
              playSfx('bonk');
              stage.style.background = '#FBE3DC';
              stage.textContent = '💤 TOO SLOW!';
              shout.textContent = `Too slow (>${limit}ms)! Next round...`;
              roundTimeout = setTimeout(nextRound, 650);
            }, limit);
          };
          roundTimeout = setTimeout(() => {
            if (done) return;
            if (Math.random() >= decoys) return popOut();
            // A decoy drone: tapping now is a false start.
            stage.style.background = '#E8E2F0';
            stage.textContent = '🛸👁️ ...';
            shout.textContent = 'Just a drone. Do NOT ring!';
            roundTimeout = setTimeout(() => {
              stage.style.background = '#FAF3E6';
              stage.textContent = '🚪 ...';
              roundTimeout = setTimeout(popOut, 500 + Math.random() * 700);
            }, 650);
          }, delay);
        };

        gongBtn.addEventListener('pointerdown', () => {
          if (done || phase === 'cooldown') return;
          if (phase === 'wait') {
            clearRoundTimers();
            phase = 'cooldown';
            playSfx('bonk');
            stage.style.background = '#FBE3DC';
            stage.textContent = '🚨 TOO EARLY!';
            shout.textContent = 'False start! Wait for 🐱🔔 NOW!';
            roundTimeout = setTimeout(nextRound, 650);
          } else if (phase === 'go') {
            const rt = Math.round(performance.now() - popAt);
            clearRoundTimers();
            phase = 'cooldown';
            if (rt <= limit) {
              wins++;
              playSfx('flip');
              stage.style.background = '#C8E6D5';
              stage.textContent = `🔔 GONG! (${rt}ms)`;
              shout.textContent = `✨ Sharp reflexes! (${rt}ms) — ${wins}/${round} hit`;
            } else {
              playSfx('bonk');
              stage.style.background = '#FBE3DC';
              stage.textContent = `💤 ${rt}ms`;
              shout.textContent = `Too slow (>${limit}ms)!`;
            }
            roundTimeout = setTimeout(nextRound, 650);
          }
        });

        nextRound();
      }

      let chaosBag = [];
      let isPracticeMode = false;
      let currentMinigameDish = null;
      let currentMinigameArtKey = null;
      let currentMinigameWildcard = false;

      window.startPracticeToggle = () => {
        if (!currentMinigameDish) return;
        isPracticeMode = !isPracticeMode;
        if (activeMinigameTimer) { clearInterval(activeMinigameTimer); activeMinigameTimer = null; }
        showToast(isPracticeMode ? '🧪 Practice Mode ON (Timer Paused!)' : '🔥 Starting Real Run!');
        openCooking(currentMinigameDish.id, true, currentMinigameArtKey, currentMinigameWildcard);
      };

      window.openCooking = (dishId, keepMode = false, artKey = null, wildcard = false) => {
        if (activeMinigameTimer) { clearInterval(activeMinigameTimer); activeMinigameTimer = null; }
        state.cookingOpen = true;
        if (!keepMode) isPracticeMode = false;
        const dish = DISHES[dishId];
        currentMinigameDish = dish;
        if (!keepMode) {
          currentMinigameArtKey = artKey || null;
          currentMinigameWildcard = !!(wildcard || dishId === 'uni' || artKey === 'politburo_deluxe' || (dish && dish.wildcard));
        } else {
          if (artKey !== null) currentMinigameArtKey = artKey;
          if (wildcard) currentMinigameWildcard = true;
        }
        document.getElementById('modalBg').classList.add('open');

        // Shuffle-bag prevents back-to-back repeats across all 11 chaos minigames!
        if (!keepMode && Math.random() < 0.55) {
          activeChaosDish = dish;
          if (chaosBag.length === 0) {
            chaosBag = ['fire', 'kart', 'toss', 'mario', 'wasabi', 'tempura', 'miso', 'hairball', 'laser', 'shrink', 'gong']
              .sort(() => Math.random() - 0.5);
          }
          showMiniReady(chaosBag.pop(), dish, cookNeedsNormal);
          return;
        }

        activeChaosDish = null;
        // Switching practice on or off restarts the slice at the level already picked.
        if (keepMode) startSalmonStep1(dish);
        else showMiniReady(MINI_GAMES[dishId] ? dishId : 'tuna', dish, cookNeedsNormal);
      };

      function _oldOpenCooking(dishId) {
        if (activeMinigameTimer) { clearInterval(activeMinigameTimer); activeMinigameTimer = null; }
        state.cookingOpen = true;
        const dish = DISHES[dishId];
        document.getElementById('modalBg').classList.add('open');

        // 50% chance to trigger a random chaotic WarioWare-style minigame for this dish!
        if (Math.random() < 0.5) {
          activeChaosDish = dish;
          const chaosPool = ['fire', 'kart', 'toss', 'redact', 'wasabi', 'tempura', 'miso', 'hairball'];
          const chaos = chaosPool[Math.floor(Math.random() * chaosPool.length)];
          if (chaos === 'fire') startFireTraceGame();
          else if (chaos === 'kart') startFishKartGame();
          else if (chaos === 'toss') startPaperTossGame();
          else if (chaos === 'redact') startRedactMenuGame();
          else if (chaos === 'wasabi') startWasabiDetonationGame();
          else if (chaos === 'tempura') startTempuraDodgeGame();
          else if (chaos === 'miso') startMisoStirGame();
          else startHairballFlickGame();
          return;
        }

        activeChaosDish = null;
        if (dishId === 'salmon') startSalmonStep1(dish);
        else if (dishId === 'tamago') startTamagoFlip(dish);
        else startTunaMakiRoll(dish);
      };

      function startSalmonStep1(dish) {
        const total = lv(10000, 8200, 8000), lineMs = lv(1900, 1350, 1000);
        let hits = 0, misses = 0, timeLeft = total, spawnTimer = null, lineVisible = true, curAngle = 0;
        const shapes = [
          { name: 'Classic Fillet', css: 'border-radius:18px;width:270px;height:106px;' },
          { name: 'Belly Wedge',    css: 'clip-path:polygon(6% 18%, 96% 4%, 100% 96%, 0% 82%);width:280px;height:112px;' },
          { name: 'Sashimi Arc',    css: 'border-radius:60px 60px 14px 14px;width:276px;height:108px;' },
          { name: 'Diamond Cut',    css: 'clip-path:polygon(12% 0%, 88% 0%, 100% 50%, 88% 100%, 12% 100%, 0% 50%);width:276px;height:110px;' },
          { name: 'Tail Strip',     css: 'clip-path:polygon(0% 25%, 100% 6%, 94% 94%, 4% 76%);width:284px;height:104px;' },
        ];
        const shape = shapes[Math.floor(Math.random() * shapes.length)];
        const totalCuts = lv(4, 5, 6);
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🔪 ${shape.name} (0/${totalCuts})</strong>
            <div style="display:flex;gap:5px">
              <button type="button" style="background:${isPracticeMode ? 'var(--mint)' : '#FCE39D'};font-size:11px;padding:4px 8px" onclick="startPracticeToggle()">${isPracticeMode ? '▶ Real Run' : '🧪 Practice'}</button>
              <button onclick="closeCooking()">ESC</button>
            </div>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">${isPracticeMode ? '🧪 PRACTICE (Timer Paused) — Slice angled lines!' : `Slice ${totalCuts} angled lines! Off-line taps cost time!`}</div>
          <div class="board">
            <div class="fish-block" id="fishBlock" style="background:${dish.color};display:block;cursor:crosshair;${shape.css}">
              <button class="cut-btn" id="movingCut" style="position:absolute;top:-12px;left:20%;width:50px;transition:opacity 0.14s,transform 0.14s"><span></span></button>
            </div>
          </div>
        `;
        const tFill = document.getElementById('tFill');
        const fishBlock = document.getElementById('fishBlock');
        const cutEl = document.getElementById('movingCut');
        const banner = content.querySelector('.mama-banner strong');

        function moveLine() {
          curAngle = Math.floor(Math.random() * 68) - 34;
          cutEl.style.left = (12 + Math.floor(Math.random() * 72)) + '%';
          cutEl.style.transform = `rotate(${curAngle}deg)`;
          cutEl.style.opacity = '1';
          cutEl.style.pointerEvents = 'auto';
          lineVisible = true;
        }
        moveLine();
        spawnTimer = setInterval(() => {
          if (lineVisible) {
            cutEl.style.opacity = '0'; cutEl.style.pointerEvents = 'none'; lineVisible = false;
            setTimeout(() => { if (hits < totalCuts && (isPracticeMode || timeLeft > 0)) moveLine(); }, 220);
          }
        }, lineMs);

        activeMinigameTimer = setInterval(() => {
          if (isPracticeMode) return;
          timeLeft -= 50;
          tFill.style.width = Math.max(0, (timeLeft / total) * 100) + '%';
          if (timeLeft <= 0) {
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            clearInterval(spawnTimer);
            const pts = Math.max(0, (hits >= totalCuts - 1 ? 1 : 0) - misses);
            startSalmonStep2(dish, pts);
          }
        }, 50);

        fishBlock.addEventListener('pointerdown', (e) => {
          if (e.target === cutEl || cutEl.contains(e.target)) return;
          misses++;
          if (!isPracticeMode) timeLeft = Math.max(200, timeLeft - 650);
          fishBlock.classList.remove('shake'); void fishBlock.offsetWidth; fishBlock.classList.add('shake');
          document.getElementById('shout').textContent = `😬 SLIPPED OFF THE LINE! (${misses} miss${misses > 1 ? 'es' : ''}, -0.65s)`;
        });

        const onSlice = (e) => {
          if (e) e.stopPropagation();
          if (!lineVisible) return;
          playSfx('slice');
          hits++; lineVisible = false;
          cutEl.style.opacity = '0'; cutEl.style.pointerEvents = 'none';
          fishBlock.classList.remove('shake'); void fishBlock.offsetWidth; fishBlock.classList.add('shake');
          const fx = document.createElement('div');
          fx.className = 'slash-fx'; fx.style.left = cutEl.style.left; fx.style.transform = `rotate(${curAngle}deg)`;
          fishBlock.appendChild(fx); setTimeout(() => fx.remove(), 300);
          const seam = document.createElement('div');
          seam.style.cssText = `position:absolute;top:-6px;bottom:-6px;left:${cutEl.style.left};width:5px;background:#EFE4D2;border-left:2px solid #4A3728;border-right:2px solid #4A3728;pointer-events:none;transform:rotate(${curAngle}deg);transition:width 0.2s ease`;
          fishBlock.appendChild(seam);
          requestAnimationFrame(() => { seam.style.width = '9px'; });
          banner.textContent = `🔪 ${shape.name} (${hits}/${totalCuts})`;
          document.getElementById('shout').textContent = hits >= totalCuts ? '✨ CLEAN CUTS!' : `🔪 SLICE ${hits}/${totalCuts}!`;
          if (hits >= totalCuts) {
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            clearInterval(spawnTimer);
            if (isPracticeMode) {
              document.getElementById('shout').textContent = '🧪 Practice Complete! Tap ▶ Real Run to play for real!';
              return;
            }
            const rawPts = timeLeft > 2800 ? 2 : 1;
            setTimeout(() => startSalmonStep2(dish, Math.max(0, rawPts - misses)), 320);
          } else {
            setTimeout(() => { if (isPracticeMode || timeLeft > 0) moveLine(); }, 200);
          }
        };
        cutEl.addEventListener('pointerdown', onSlice);
        cutEl.addEventListener('pointerenter', (e) => { if (e.buttons) onSlice(e); });
      }

      function _oldSalmonStep1(dish) {
        let hits = 0, misses = 0, timeLeft = 8500, spawnTimer = null, lineVisible = true;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🔪 STEP 1/2: Precision Salmon Slice (0/4)</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">Aim carefully! Clicking off the line penalizes you!</div>
          <div class="board">
            <div class="fish-block" id="fishBlock" style="background:${dish.color};display:block;cursor:crosshair">
              <button class="cut-btn" id="movingCut" style="position:absolute;top:-12px;left:20%;width:64px;transition:opacity 0.15s"><span></span></button>
            </div>
          </div>
        `;
        const tFill = document.getElementById('tFill');
        const fishBlock = document.getElementById('fishBlock');
        const cutEl = document.getElementById('movingCut');
        const banner = content.querySelector('.mama-banner strong');

        let currentAngle = 0;
        function moveLine() {
          currentAngle = Math.floor(Math.random() * 65) - 32; // -32deg to +32deg
          cutEl.style.left = (12 + Math.floor(Math.random() * 72)) + '%';
          cutEl.style.transform = `rotate(${currentAngle}deg)`;
          cutEl.style.opacity = '1';
          cutEl.style.pointerEvents = 'auto';
          lineVisible = true;
        }
        moveLine();
        spawnTimer = setInterval(() => {
          if (lineVisible) {
            cutEl.style.opacity = '0'; cutEl.style.pointerEvents = 'none'; lineVisible = false;
            setTimeout(() => { if (hits < 4 && timeLeft > 0) moveLine(); }, 260);
          }
        }, 1850);

        activeMinigameTimer = setInterval(() => {
          timeLeft -= 50;
          tFill.style.width = Math.max(0, (timeLeft / 8500) * 100) + '%';
          if (timeLeft <= 0) {
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            clearInterval(spawnTimer);
            const pts = Math.max(0, (hits >= 3 ? 1 : 0) - misses);
            startSalmonStep2(dish, pts);
          }
        }, 50);

        // Penalty for clicking the fillet OFF the slice line!
        fishBlock.addEventListener('pointerdown', (e) => {
          if (e.target === cutEl || cutEl.contains(e.target)) return;
          misses++;
          timeLeft = Math.max(200, timeLeft - 600);
          fishBlock.classList.remove('shake'); void fishBlock.offsetWidth; fishBlock.classList.add('shake');
          document.getElementById('shout').textContent = `😬 SLIPPED OFF THE LINE! (${misses} miss${misses > 1 ? 'es' : ''}, -0.6s)`;
        });

        const onSlice = (e) => {
          if (e) e.stopPropagation();
          if (!lineVisible) return;
          playSfx('slice');
          hits++; lineVisible = false;
          cutEl.style.opacity = '0'; cutEl.style.pointerEvents = 'none';
          fishBlock.classList.remove('shake'); void fishBlock.offsetWidth; fishBlock.classList.add('shake');
          const fx = document.createElement('div');
          fx.className = 'slash-fx'; fx.style.left = cutEl.style.left;
          fx.style.transform = `rotate(${currentAngle}deg)`;
          fishBlock.appendChild(fx); setTimeout(() => fx.remove(), 300);
          // Leave a permanent physical angled cut seam splitting the salmon fillet!
          const seam = document.createElement('div');
          seam.style.cssText = `position:absolute;top:-6px;bottom:-6px;left:${cutEl.style.left};width:5px;background:#EFE4D2;border-left:2px solid #4A3728;border-right:2px solid #4A3728;pointer-events:none;transform:rotate(${currentAngle}deg);transform-origin:center center;transition:width 0.2s ease`;
          fishBlock.appendChild(seam);
          requestAnimationFrame(() => { seam.style.width = '9px'; });
          fishBlock.style.width = (250 + hits * 8) + 'px';
          banner.textContent = `🔪 STEP 1/2: Precision Salmon Slice (${hits}/4)`;
          document.getElementById('shout').textContent = hits >= 4 ? '✨ CLEAN CUTS! NOW SHAPE RICE!' : `🔪 CLEAN SLICE ${hits}/4!`;
          if (hits >= 4) {
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            clearInterval(spawnTimer);
            const rawPts = timeLeft > 3000 ? 2 : 1;
            const finalPts = Math.max(0, rawPts - misses);
            setTimeout(() => startSalmonStep2(dish, finalPts), 320);
          } else {
            setTimeout(() => { if (timeLeft > 0) moveLine(); }, 220);
          }
        };
        cutEl.addEventListener('pointerdown', onSlice);
        cutEl.addEventListener('pointerenter', (e) => { if (e.buttons) onSlice(e); });
      }

      function startSalmonStep2(dish, slicePts) {
        let charge = 0;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🍙 STEP 2/2: Press the Nigiri!</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="mama-shout" id="shout">Release in GOLD for Perfect (don't squish!)</div>
          <div class="board">
            <div style="text-align:center;font-size:32px;transition:transform 0.08s" id="riceBall">🍙</div>
            <div class="gauge" id="pressGauge">
              <div class="sweet" style="left:58%;width:32%"></div>
              <div class="sweet-perfect"></div>
              <span class="zone-tag" style="left:75%">★</span>
              <div class="charge" id="chargeFill"></div>
            </div>
            <div class="gauge-readout"><span style="font-size:10px">GREEN 58–90% · ★ GOLD 70–80%</span><span class="now" id="pressRead">0%</span></div>
            <button id="pressBtn" style="width:100%;padding:14px;margin-top:8px;background:var(--mustard)">HOLD TO SHAPE NIGIRI</button>
          </div>
        `;
        const btn = document.getElementById('pressBtn');
        const fill = document.getElementById('chargeFill');
        const rice = document.getElementById('riceBall');
        const pUi = { gauge: document.getElementById('pressGauge'), readout: document.getElementById('pressRead'), btn };
        const pShout = document.getElementById('shout');
        btn.addEventListener('pointerdown', () => {
          charge = 0;
          activeMinigameTimer = setInterval(() => {
            charge = Math.min(100, charge + lv(2.3, 3.1, 4.3));
            fill.style.width = charge + '%';
            const pz = updateHoldGauge(pUi, charge, [58, 90], [70, 80]);
            if (pShout) pShout.textContent = pz === 'perfect' ? '⭐ GOLD! LET GO NOW!' : pz === 'good' ? '✅ Green, release!' : pz === 'over' ? '⚠️ SQUISHED! Let go!' : 'Pressing...';
            rice.style.transform = `scale(${1 + charge * 0.002}, ${1 - charge * 0.004})`;
          }, 26);
        });
        const release = () => {
          if (!activeMinigameTimer) return;
          clearInterval(activeMinigameTimer); activeMinigameTimer = null;
          const pressPts = (charge >= 70 && charge <= 80) ? 2 : (charge >= 58 && charge <= 90) ? 1 : 0;
          const total = slicePts + pressPts;
          showMamaStamp(dish, total >= 4 ? 'Perfect' : total === 3 ? 'Good' : total >= 1 ? 'Fair' : 'Bad');
        };
        btn.addEventListener('pointerup', release);
        btn.addEventListener('pointerleave', release);
      }

      const EGG_PAN_SRC = BMW_ASSETS['prop_tamago_pan'];
      function startTamagoFlip(dish) {
        const rounds = lv(3, 4, 4), widthAt = f => lv(36, 32 - f * 2, 26 - f * 3), perfAt = lv(16, 12, 8);
        let speed = lv(48, 66, 110); // percent of the bar per second
        let pos = 5, dir = 1, flips = 0, score = 0, hold = 0, done = false;
        let zoneStart = 0, zoneWidth = 0, perf = null;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🍳 Tamago Pan-Flip (0/${rounds})</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="mama-shout" id="shout">The zone moves each flip. Aim for GOLD!</div>
          <div class="board mini-arena" style="padding:16px">
            <div style="text-align:center" id="eggIcon"><img src="${EGG_PAN_SRC}" alt="Tamago Pan" style="width:84px;height:84px;object-fit:contain;display:inline-block" /></div>
            <div class="gauge">
              <div class="sweet" id="goodZone"></div>
              <div class="sweet-perfect" id="perfZone"></div>
              <div class="needle" id="needle" style="left:5%;transform:translateX(-50%)"></div>
            </div>
            <button id="flipBtn" style="width:100%;padding:20px;font-size:17px;background:var(--mustard);touch-action:none">🔥 FLIP THE EGG!</button>
          </div>`;
        const needle = document.getElementById('needle');
        const goodZone = document.getElementById('goodZone');
        const perfZone = document.getElementById('perfZone');
        const shout = document.getElementById('shout');
        const eggIcon = document.getElementById('eggIcon');
        const banner = content.querySelector('.mama-banner strong');

        const randomizeZone = () => {
          zoneWidth = widthAt(flips);
          zoneStart = 12 + Math.floor(Math.random() * (80 - zoneWidth));
          const start = zoneStart + (zoneWidth - perfAt) / 2;
          goodZone.style.left = zoneStart + '%'; goodZone.style.width = zoneWidth + '%';
          perfZone.style.left = start + '%'; perfZone.style.width = perfAt + '%';
          perf = [start, start + perfAt];
        };
        randomizeZone();

        // pointerdown, not click: click waits for the finger to lift, and the needle moves on meanwhile.
        document.getElementById('flipBtn').addEventListener('pointerdown', () => {
          if (done || hold > 0) return;
          flips++;
          eggIcon.classList.remove('flipping', 'splatting');
          void eggIcon.offsetWidth;
          const inPerf = pos >= perf[0] - 1 && pos <= perf[1] + 1;
          const inGood = pos >= zoneStart - 2 && pos <= zoneStart + zoneWidth + 2;
          score += inPerf ? 2 : inGood ? 1 : 0;
          if (inGood) {
            playSfx('flip'); eggIcon.classList.add('flipping');
            shout.textContent = inPerf ? '⭐ GOLDEN PERFECT FLIP!' : '✨ NICE SIZZLE!';
          } else {
            playSfx('splat'); eggIcon.classList.add('splatting');
            shout.textContent = '💥 SPLAT! It is on the floor now.';
          }
          banner.textContent = `🍳 Tamago Pan-Flip (${flips}/${rounds})`;
          speed += lv(7, 9, 20);
          hold = 0.45; // the needle stops a moment so you can see where you hit
        });

        runMiniLoop(needle, dt => {
          if (done) return false;
          if (hold > 0) {
            hold -= dt;
            if (hold <= 0) {
              eggIcon.classList.remove('splatting');
              if (flips >= rounds) {
                done = true;
                const max = rounds * 2;
                const q = score >= max - 2 ? 'Perfect' : score >= rounds ? 'Good' : score >= 2 ? 'Fair' : 'Bad';
                showMamaStamp(dish, q);
                return false;
              }
              randomizeZone();
            }
            return;
          }
          pos += dir * speed * dt;
          if (pos >= 96) { pos = 96; dir = -1; }
          if (pos <= 4)  { pos = 4;  dir = 1; }
          needle.style.left = pos + '%';
        });
      }

      function startTunaMakiRoll(dish) {
        startTunaStep2(dish, 2);
      }

      function _unusedTunaStep1(dish) {
        let placed = 0, timeLeft = 5200, spawnTimer = null, spotVisible = true;
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🐟 STEP 1/2: Place Tuna Cubes (0/3)</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout">Tap the tuna spot before it moves!</div>
          <div class="board">
            <div class="fish-block" id="noriSheet" style="background:#3B423F;display:block">
              <button id="tunaSpot" style="position:absolute;top:18px;left:20%;width:44px;height:44px;border-radius:10px;background:#E57A77;color:#fff;font-size:18px;padding:0">🐟</button>
            </div>
          </div>
        `;
        const tFill = document.getElementById('tFill');
        const spot = document.getElementById('tunaSpot');
        const sheet = document.getElementById('noriSheet');
        const banner = content.querySelector('.mama-banner strong');

        function moveSpot() {
          spot.style.left = (8 + Math.floor(Math.random() * 72)) + '%';
          spot.style.opacity = '1'; spot.style.pointerEvents = 'auto'; spotVisible = true;
        }
        moveSpot();
        spawnTimer = setInterval(() => {
          spot.style.opacity = '0'; spot.style.pointerEvents = 'none'; spotVisible = false;
          setTimeout(() => { if (placed < 3 && timeLeft > 0) moveSpot(); }, 200);
        }, 900);

        activeMinigameTimer = setInterval(() => {
          timeLeft -= 50;
          tFill.style.width = Math.max(0, (timeLeft / 5200) * 100) + '%';
          if (timeLeft <= 0) {
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            clearInterval(spawnTimer);
            startTunaStep2(dish, placed >= 2 ? 1 : 0);
          }
        }, 50);

        spot.addEventListener('pointerdown', () => {
          if (!spotVisible) return;
          placed++; spotVisible = false;
          spot.style.opacity = '0'; spot.style.pointerEvents = 'none';
          sheet.classList.remove('shake'); void sheet.offsetWidth; sheet.classList.add('shake');
          banner.textContent = `🐟 STEP 1/2: Place Tuna Cubes (${placed}/3)`;
          document.getElementById('shout').textContent = placed >= 3 ? '✨ LOADED! NOW ROLL CAREFULLY!' : `🐟 PLACED ${placed}/3!`;
          if (placed >= 3) {
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            clearInterval(spawnTimer);
            setTimeout(() => startTunaStep2(dish, timeLeft > 2200 ? 2 : 1), 300);
          } else {
            setTimeout(() => { if (timeLeft > 0) moveSpot(); }, 180);
          }
        });
      }

      function startTunaStep2(dish, placePts) {
        const total = lv(10500, 8500, 8000), twitch = lv(620, 380, 240), penalty = lv(5, 8, 12);
        let progress = 0, dragging = false, lastY = 0, timeLeft = total, isRed = false, rips = 0;
        let lastRollTime = Date.now();
        let lightTimeout = null, done = false;
        const bossCat = CATS.find(c => c.id === 'albus') || CATS[0];
        const content = document.getElementById('modalContent');
        content.innerHTML = `
          <div class="mama-banner">
            <strong>🍙 SQUID-CAT: Red Light / Green Light Roll!</strong>
            <button onclick="closeCooking()">ESC</button>
          </div>
          <div class="timer-bar"><div class="timer-fill" id="tFill"></div></div>
          <div class="mama-shout" id="shout" style="color:#1B5E20">🟢 GREEN LIGHT! Roll firmly UP ↑</div>
          <div class="board" style="padding:10px">
            <div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:8px;position:relative">
              <div id="squidCatWrap" style="transition:transform 0.18s ease, filter 0.18s ease;transform:scaleX(-1);filter:brightness(0.8);position:relative">
                ${catSVG(bossCat, 'waiting', 82)}
                <div id="squidEyes" style="display:none;position:absolute;top:28px;left:50%;transform:translateX(-50%);font-size:18px;letter-spacing:4px;filter:drop-shadow(0 0 6px #FF1E1E)">🔴🔴</div>
              </div>
              <div id="squidStatus" class="pill" style="background:#C8E6D5;font-size:13px">🟢 BACK TURNED</div>
            </div>
            <div class="roll-mat" id="rollMat">
              <div class="roll-log" id="rollLog">🍣 ROLL UP ↑ — 0%</div>
            </div>
          </div>
        `;
        const mat = document.getElementById('rollMat');
        const log = document.getElementById('rollLog');
        const tFill = document.getElementById('tFill');
        const shout = document.getElementById('shout');
        const squidWrap = document.getElementById('squidCatWrap');
        const squidEyes = document.getElementById('squidEyes');
        const squidStatus = document.getElementById('squidStatus');

        function scheduleLight() {
          if (done || !mat.isConnected || !state.cookingOpen) return;
          const dur = isRed ? (900 + Math.random() * 650) * lv(0.8, 1, 1.15) : (1200 + Math.random() * 850) * lv(1.25, 1, 0.8);
          lightTimeout = setTimeout(() => {
            if (done) return;
            if (!isRed) {
              // Brief ear-twitch warning before snapping forward!
              squidStatus.textContent = '⚠️ *EAR TWITCH!*';
              squidStatus.style.background = '#FCE39D';
              squidWrap.style.transform = 'scaleX(-1) rotate(-8deg)';
              lightTimeout = setTimeout(() => {
                if (done) return;
                isRed = true;
                squidWrap.style.transform = 'scaleX(1) scale(1.08)';
                squidWrap.style.filter = 'none';
                squidEyes.style.display = 'block';
                squidStatus.textContent = '🔴 RED LIGHT!';
                squidStatus.style.background = '#F6A896';
                shout.textContent = '🔴 FREEZE! BIG WHISKER IS STARING!';
                shout.style.color = '#D93829';
                mat.style.borderColor = '#D93829';
                playSfx('hiss');
                scheduleLight();
              }, twitch);
            } else {
              isRed = false;
              squidWrap.style.transform = 'scaleX(-1)';
              squidWrap.style.filter = 'brightness(0.8)';
              squidEyes.style.display = 'none';
              squidStatus.textContent = '🟢 BACK TURNED';
              squidStatus.style.background = '#C8E6D5';
              shout.textContent = '🟢 GREEN LIGHT! Roll firmly UP ↑';
              shout.style.color = '#1B5E20';
              mat.style.borderColor = '#4A3728';
              scheduleLight();
            }
          }, dur);
        }
        scheduleLight();

        activeMinigameTimer = setInterval(() => {
          if (done) return;
          timeLeft -= 50;
          tFill.style.width = Math.max(0, (timeLeft / total) * 100) + '%';
          // Slight unroll slip-back if you pause too long during Green Light
          if (!isRed && Date.now() - lastRollTime > 650 && progress > 4 && progress < 100) {
            progress = Math.max(0, progress - 0.55);
            log.style.transform = `translateY(${-progress * 1.15}px) scaleY(${1 + progress * 0.003})`;
            log.textContent = `🍣 SLIPPING — ${Math.round(progress)}%`;
          }
          if (timeLeft <= 0) {
            done = true;
            clearInterval(activeMinigameTimer); activeMinigameTimer = null;
            clearTimeout(lightTimeout);
            showMamaStamp(dish, progress >= 60 ? 'Fair' : 'Bad');
          }
        }, 50);

        mat.addEventListener('pointerdown', (e) => { dragging = true; lastY = e.clientY; });
        window.addEventListener('pointerup', () => { dragging = false; });
        mat.addEventListener('pointermove', (e) => {
          if (!dragging || done) return;
          const dy = lastY - e.clientY;
          if (dy > 0 && dy <= 4) return;
          if (dy > 4) {
            if (isRed) {
              rips++;
              progress = Math.max(0, progress - penalty);
              mat.classList.remove('shake'); void mat.offsetWidth; mat.classList.add('shake');
              playSfx('bonk');
              shout.textContent = `💥 CAUGHT MOVING! (-${penalty}% progress, ${rips} rips)`;
              log.style.transform = `translateY(${-progress * 1.15}px) scaleY(${1 + progress * 0.003})`;
            } else {
              lastRollTime = Date.now();
              progress = Math.min(100, progress + dy * 0.68);
              log.style.transform = `translateY(${-progress * 1.15}px) scaleY(${1 + progress * 0.003})`;
              log.textContent = `🍣 ROLLING — ${Math.round(progress)}%`;
              if (progress >= 100) {
                done = true;
                dragging = false;
                clearInterval(activeMinigameTimer); activeMinigameTimer = null;
                clearTimeout(lightTimeout);
                const rollPts = rips === 0 ? 2 : rips <= 2 ? 1 : 0;
                const total = placePts + rollPts;
                showMamaStamp(dish, total >= 4 ? 'Perfect' : total === 3 ? 'Good' : total >= 1 ? 'Fair' : 'Bad');
              }
            }
          }
          lastY = e.clientY;
        });
      }

      // Letter + star grade for each dish you cook (also shown on its plate).
      const DISH_GRADES = {
        Perfect: { letter: 'S', stars: 3, color: '#C98A00' },
        Good:    { letter: 'A', stars: 2, color: '#2E7D32' },
        Fair:    { letter: 'B', stars: 1, color: '#4A3728' },
        Bad:     { letter: 'C', stars: 0, color: '#D93829' },
      };
      function gradeStarsHtml(q) {
        const g = DISH_GRADES[q] || DISH_GRADES.Fair;
        return [0, 1, 2].map(k => `<span class="grade-star ${k < g.stars ? 'on' : ''}" style="animation-delay:${0.15 + k * 0.18}s">★</span>`).join('');
      }

      function showMamaStamp(dish, quality) {
        const m = ensureMetrics();
        m.cooked++;
        if (quality === 'Perfect') m.perfects++;
        if (activeDiff.label === 'HARD' && (quality === 'Perfect' || quality === 'Good')) m.hardClears++;
        saveState();
        if (quality === 'Perfect' || quality === 'Good') {
          bumpMemo('memo_artisan', 1);
        }
        const artKey = currentMinigameArtKey || null;
        const wildcard = !!(currentMinigameWildcard || dish.wildcard || dish.id === 'uni' || artKey === 'politburo_deluxe');
        const dishLabel = (artKey && (RECIPES.find(r => r.artKey === artKey) || {}).name) || dish.name;
        const diffBadge = `<span class="pill" style="background:${activeDiff.bg};font-size:10px">${activeDiff.label} (${activeDiff.payMult}×)</span>`;
        const meta = {
          Perfect: { msg: '⭐ ARTISAN OVERCLOCK! (2.0× Chips + Buffs)', bg: '#FCE39D' },
          Good:    { msg: '✨ STATE-APPROVED GOOD! (1.4× Chips + Buffs)', bg: '#C8E6D5' },
          Fair:    { msg: '👍 FAIR — REGULATION COMPLIANCE. (1.0× Chips)', bg: '#FAF3E6' },
          Bad:     { msg: '💀 BAD! CITATION FROM BIG WHISKER! (0.5× Chips)', bg: '#F6A896' },
        }[quality];
        document.getElementById('modalContent').innerHTML = `
          <div class="stamp" style="background:${meta.bg}">
            <div style="margin-bottom:4px">${diffBadge}${wildcard ? ' <span class="pill" style="background:#F2A65A;font-size:10px">★ WILDCARD</span>' : ''}</div>
            <div style="display:flex;justify-content:center;align-items:center;gap:14px;margin:4px 0">
              ${pixelDishSVG(dish.id, 52, artKey)}
              <div class="grade-letter" style="color:${(DISH_GRADES[quality] || DISH_GRADES.Fair).color};border-color:${(DISH_GRADES[quality] || DISH_GRADES.Fair).color}">${(DISH_GRADES[quality] || DISH_GRADES.Fair).letter}</div>
            </div>
            <div class="grade-stars">${gradeStarsHtml(quality)}</div>
            <h3 style="margin:6px 0">${quality.toUpperCase()} ${dishLabel.toUpperCase()}!</h3>
            <p style="font-family:monospace;font-weight:700;color:var(--ink);margin:4px 0 12px">${meta.msg}</p>
            <button style="background:#fff;padding:10px 18px" onclick="sendPlate('${dish.id}','${quality}','${artKey || ''}',${wildcard})">SLIDE ONTO BELT 🍣</button>
          </div>
        `;
      }

      // Each plate you send that a 👑 MEGA order wants buys that cat a little patience.
      const MEGA_PATIENCE_PER_PLATE = 12;
      window.sendPlate = (dishId, quality, artKey = '', wildcard = false) => {
        const cleanArtKey = artKey || null;
        const isWild = !!(wildcard || dishId === 'uni' || cleanArtKey === 'politburo_deluxe' || (DISHES[dishId] && DISHES[dishId].wildcard));
        state.plates.push({ dishId, quality, x: 2, auto: false, payMult: activeDiff.payMult, artKey: cleanArtKey, wildcard: isWild });
        (state.seats || []).forEach((s, i) => {
          if (!s.mega || s.empty || i >= seatCount()) return;
          const list = (s.cravings && s.cravings.length) ? s.cravings : [s.craving];
          if (!isWild && !list.includes(dishId)) return;
          s.patience = Math.min(100, s.patience + MEGA_PATIENCE_PER_PLATE);
          setTimeout(() => {
            const seatEl = document.getElementById(`seat-${i}`);
            if (!seatEl) return;
            const f = document.createElement('div');
            f.className = 'patience-float';
            f.textContent = `👑 +${MEGA_PATIENCE_PER_PLATE}% patience`;
            seatEl.appendChild(f);
            setTimeout(() => f.remove(), 1250);
          }, 120);
        });
        closeCooking();
        saveState();
        updateShiftLiveDOM();
      };

      window.closeCooking = () => {
        if (activeMinigameTimer) { clearInterval(activeMinigameTimer); activeMinigameTimer = null; }
        state.cookingOpen = false;
        document.getElementById('modalBg').classList.remove('open');
      };

      document.getElementById('modalContent').addEventListener('contextmenu', e => { if (!e.target.closest('input, textarea')) e.preventDefault(); });

      document.getElementById('modeBtn').addEventListener('click', () => {
        state.mode = state.mode === 'landscape' ? 'portrait' : 'landscape';
        renderScreen();
      });

      // === LOOP 1: KAITEN SUSHI CONVEYOR BELT & SEATED CATS ===
      setInterval(() => {
        if (state.mode !== 'landscape' || state.cookingOpen) return;
        const seatX = [17, 50, 83];
        const econB = (window.ECON && typeof ECON.bonuses === 'function') ? ECON.bonuses() : {};
        const econM = (window.ECON && typeof ECON.modifier === 'function') ? ECON.modifier() : {};
        const patienceSlow = Math.min(0.75, sumBuff('patience') + (econB.patienceBonus || 0));
        const modPatienceMult = econM.patienceMult || 1;
        const avgNeed = (state.needs.fed + state.needs.amused + state.needs.cozy) / 3;
        const sanctuaryBonus = avgNeed >= 70 ? 0.15 : 0;

        const nextPlates = [];
        for (const p of state.plates) {
          p.x += 1.45;
          if (p.x > 104) continue;
          let eaten = false;
          const unlockedSeats = seatCount();
          state.seats.forEach((s, i) => {
            if (i >= unlockedSeats) return;
            if (!eaten && !s.empty && Math.abs(p.x - seatX[i]) < 3.6 && s.mood !== 'eating' && s.mood !== 'happy') {
              const list = (s.cravings && s.cravings.length) ? s.cravings : [s.craving];
              const isWild = !!(p.wildcard || p.dishId === 'uni' || p.artKey === 'politburo_deluxe');
              const matchIdx = isWild ? 0 : list.indexOf(p.dishId);

              // 👀 Cheeky Order Stealing: occasionally an upstream cat swipes a plate meant for a downstream cat!
              if (matchIdx === -1) {
                const victim = state.seats.find((other, oi) => oi > i && !other.empty && ((other.cravings && other.cravings.includes(p.dishId)) || other.craving === p.dishId));
                if (victim && Math.random() < 0.08) {
                  eaten = true;
                  playSfx('sneak');
                  s.mood = 'eating';
                  s.customEmote = '👀 YOINK!';
                  s.timer = 26;
                  const cry = Math.random() < 0.5;
                  victim.mood = cry ? 'frustrated' : 'angry';
                  victim.customEmote = cry ? '😭 MY SUSHI!' : '💢 HISS!';
                  victim.timer = 30;
                  const thiefCat = CATS.find(c => c.id === s.catId) || CATS[0];
                  showToast(`👀 ${getCatName(thiefCat)} STOLE a sushi plate off the belt!`);
                  saveState();
                }
                return;
              }

              eaten = true;
              const isDouble = !!(p.artKey && p.artKey.includes('double'));
              const isDeluxe = p.artKey === 'politburo_deluxe';
              const isUni = p.dishId === 'uni';
              const econRes = (window.ECON && typeof ECON.onPlateServed === 'function')
                ? ECON.onPlateServed({ dishId: p.dishId, quality: p.quality, isDouble, isDeluxe, isUni })
                : null;
              const qMult = p.quality === 'Perfect' ? 2.0 : p.quality === 'Good' ? 1.4 : p.quality === 'Fair' ? 1.0 : 0.5;
              const dishBuff = sumBuff(p.dishId);
              const artisanBuff = (p.quality === 'Perfect' || p.quality === 'Good') ? sumBuff('artisan') : 0;
              const rushMult = state.quota >= 75 ? 1.25 : 1.0;
              const megaMult = s.mega ? 3.0 : 1.0;
              const artisanModMult = (p.quality === 'Perfect' || p.quality === 'Good') ? (econM.artisanMult || 1) : 1;
              const tamagoModMult = p.dishId === 'tamago' ? (econM.tamagoMult || 1) : 1;
              const fancyMult = econB.fancyPayMult || 1;
              const econPayMult = (econRes && typeof econRes.payMult === 'number') ? econRes.payMult : 1;
              const totalMult = qMult * (p.payMult || 1) * rushMult * megaMult * artisanModMult * tamagoModMult * fancyMult * econPayMult * (1 + sumBuff('all') + sumBuff('tips') + dishBuff + artisanBuff + sanctuaryBonus);

              if (p.quality === 'Bad') {
                if ((state.streak || 0) >= 2) showToast(`💔 x${state.streak} Streak broken by a Bad dish!`);
                state.streak = 0;
              } else {
                state.streak = (state.streak || 0) + 1;
                const m = ensureMetrics();
                if (state.streak > m.bestStreak) {
                  m.bestStreak = state.streak;
                  if (state.streak >= 3) showToast(`🏆 NEW BEST STREAK: x${state.streak}!`);
                }
                if (state.streak >= 3) playSfx('ding');
              }
              const streakMult = 1 + Math.min(1.0, (state.streak || 0) * 0.10);
              const basePrice = (DISHES[p.dishId] ? DISHES[p.dishId].price : 18) + (econB.chipBonus || 0);
              const earned = Math.max(1, Math.round(basePrice * totalMult * streakMult));
              const chipDelta = (econRes && econRes.chipDelta) ? econRes.chipDelta : 0;
              state.chips = Math.max(0, state.chips + earned + chipDelta);
              if (econRes && econRes.susDelta && window.DARK && typeof DARK.data === 'function') {
                const dd = DARK.data();
                dd.suspicion = Math.max(0, Math.min(100, (dd.suspicion || 0) + econRes.susDelta));
              }

              // Floating +🐟 SERVED! badge above the seat
              const seatEl = document.getElementById(`seat-${i}`);
              if (seatEl) {
                const badge = document.createElement('div');
                badge.className = 'served-float';
                badge.textContent = `+🐟${Math.max(0, earned + chipDelta)} ✓ SERVED!`;
                seatEl.appendChild(badge);
                setTimeout(() => badge.remove(), 1250);
              }
              playSfx('purr');

              const baseQuota = (p.quality === 'Perfect' ? 22 : p.quality === 'Good' ? 16 : p.quality === 'Fair' ? 10 : 4) + (p.dishId === 'tamago' ? (econM.tamagoQuotaBonus || 0) : 0);
              const quotaDelta = (econRes && econRes.quotaDelta) ? econRes.quotaDelta : 0;
              state.quota = Math.max(0, state.quota + Math.round(baseQuota * (s.mega ? 1.5 : 1) * (1 + sumBuff('quota'))) + quotaDelta);
              if (econRes && econRes.msg) showToast(econRes.msg);
              if (state.quota >= 100) {
                state.quota -= 100;
                state.vouchers++;
                showToast('🎟️ QUOTA FILLED! +1 capsule pull. Spend it in Hub ▸ Capsule.');
              }

              state.needs.fed = Math.min(100, state.needs.fed + 2.5);
              bumpMemo('memo_serve', 1);
              state.dishesServed = (state.dishesServed || 0) + 1;
              if ((state.unlockedSeats || 1) < 2 && state.dishesServed >= 3) {
                state.unlockedSeats = 2;
                showToast(state.unlocked.length >= 2 ? '🎉 SEAT 2 UNLOCKED! A second cat has joined the sushi bar!' : '🎉 SEAT 2 EARNED! Get a second cat from the Capsule to fill it.');
              } else if ((state.unlockedSeats || 1) < 3 && state.dishesServed >= 8) {
                state.unlockedSeats = 3;
                showToast(state.unlocked.length >= 3 ? '🎉 SEAT 3 UNLOCKED! Full 3-cat sushi bar is now open!' : '🎉 SEAT 3 EARNED! Get a third cat from the Capsule to fill it.');
              }

              // Satisfy this craving; roll normal, double-order, or golden 👑 MEGA ORDER!
              list.splice(matchIdx, 1);
              CH.served(s.catId);
              if (list.length > 0) {
                s.cravings = list;
                s.craving = list[0];
                s.patience = Math.min(100, s.patience + 35);
                if (seatEl) {
                  const pf = document.createElement('div');
                  pf.className = 'patience-float';
                  pf.textContent = `${s.mega ? '👑 ' : ''}+35% patience`;
                  seatEl.appendChild(pf);
                  setTimeout(() => pf.remove(), 1250);
                }
                s.mood = 'eating';
                s.customEmote = null;
                s.timer = 18;
              } else {
                if (Math.random() < 0.42 && state.unlocked.length > 0) {
                  s.catId = state.unlocked[Math.floor(Math.random() * state.unlocked.length)];
                }
                const isMega = Math.random() < 0.14;
                const isDouble = !isMega && (state.quota >= 75 || Math.random() < 0.25);
                const nextList = isMega
                  ? [randDish(), randDish(), randDish()]
                  : isDouble
                    ? (() => { const d = randDish(); return [d, d]; })()
                    : [randDish()];
                s.mega = isMega;
                s.cravings = nextList;
                s.craving = nextList[0];
                s.patience = p.quality === 'Bad' ? 38 : (isMega ? 100 : (82 + Math.floor(Math.random() * 19)));
                s.mood = p.quality === 'Bad' ? 'angry' : 'eating';
                s.customEmote = null;
                s.timer = 55 + Math.floor(Math.random() * 35);
                if (isMega) showToast('👑 GOLDEN MEGA ORDER! 3× Fish-Chips!');
              }
              saveState();
            }
          });
          if (!eaten) nextPlates.push(p);
        }
        state.plates = nextPlates;

        const activeSeatCount = seatCount();
        state.seats.forEach((s, i) => {
          if (i >= activeSeatCount) return;
          if (s.empty) {
            if (s.respawnTimer > 0) {
              s.respawnTimer--;
            } else {
              s.empty = false;
              s.catId = state.unlocked[Math.floor(Math.random() * state.unlocked.length)] || 'mochi';
              const nextD = randDish();
              s.mega = false;
              s.cravings = [nextD];
              s.craving = nextD;
              s.patience = 90;
              s.mood = 'waiting';
              s.customEmote = null;
            }
            return;
          }
          if (s.timer > 0) {
            s.timer--;
            if (s.timer === 0) { s.mood = 'waiting'; s.customEmote = null; }
          } else {
            s.patience = Math.max(0, s.patience - 0.14 * (1 - patienceSlow) * modPatienceMult);
            if (s.patience <= 0) {
              // Cat storms off at 0% patience!
              const cat = CATS.find(c => c.id === s.catId) || CATS[0];
              state.quota = Math.max(0, state.quota - 5);
              playSfx('hiss');
              showToast(`💢 ${getCatName(cat)} *storms out*! (-5% Quota)`);
              s.empty = true;
              s.mega = false;
              s.respawnTimer = 22; // ~2 seconds at 90ms tick
              saveState();
            } else if (s.patience < 22) s.mood = 'angry';
            else if (s.patience < 48) s.mood = 'frustrated';
            else s.mood = 'waiting';
          }
        });
        updateShiftLiveDOM();
      }, 90);

      // === LOOP 2: HOUSE NEEDS & PANTRY RESTOCK (the factory runs in FAC) ===
      setInterval(() => {
        if (state.cookingOpen) return;
        const { petters, lasers } = FAC.gadgets();
        updateStockUI();

        // 6. Sanctuary Needs simulation (placed toys + factory automators keep needs topped up!)
        const cozySlow = 1 - Math.min(0.4, sumBuff('cozy'));
        const cozyUp = petters * 1.1 + (state.placedFurn.includes('furn_autopetter') ? 0.6 : 0) + (state.placedFurn.includes('furn_server') ? 0.65 : 0) + (state.equipped.arch === 'arch_penthouse' ? 0.5 : 0);
        const amusedUp = lasers * 1.2 + (state.placedFurn.includes('furn_laser') ? 0.7 : 0) + (state.placedFurn.includes('furn_tower') ? 0.45 : 0);
        const fedUp = petters * 0.5 + (state.placedFurn.includes('furn_cushion') ? 0.35 : 0);

        const roomUp = CH.needsBonus();
        const econDecay = (window.ECON && typeof ECON.bonuses === 'function' && ECON.bonuses().decayMult) || 1;
        const staffDrain = (window.FAC && typeof FAC.staffCount === 'function') ? FAC.staffCount() * 0.12 : 0;
        state.needs.fed = Math.max(15, Math.min(100, state.needs.fed - 0.3 * econDecay + fedUp + roomUp.fed));
        state.needs.amused = Math.max(15, Math.min(100, state.needs.amused - (0.35 + staffDrain) * econDecay + amusedUp + roomUp.amused));
        state.needs.cozy = Math.max(15, Math.min(100, state.needs.cozy - (0.28 * cozySlow + staffDrain) * econDecay + cozyUp + roomUp.cozy));

        // 7. Periodic Factory Supply Restock (+ subtle overflow waste violation)
        if (!window._lastOverflowWaste) window._lastOverflowWaste = 0;
        const ingKeys = ['rice', 'salmon', 'egg', 'tuna', 'nori'];
        if (Math.random() < 0.42) {
          const pick = ingKeys[Math.floor(Math.random() * ingKeys.length)];
          if ((state.stock[pick] ?? 0) < state.stockCap) {
            state.stock[pick] = (state.stock[pick] ?? 0) + 1;
            updateStockUI();
          } else if (Date.now() - window._lastOverflowWaste > 28000 && state.mode === 'landscape' && state.landscapeTab === 'shift') {
            window._lastOverflowWaste = Date.now();
            state.quota = Math.max(0, state.quota - 4);
            window.ECON && ECON.recordEvent && ECON.recordEvent('wasted', 1);
            showToast('⚠️ MINISTRY WASTE VIOLATION (-4% Quota)');
          }
        }

        if (state.mode === 'landscape' && state.landscapeTab === 'shift') updateShiftLiveDOM();
      }, 3600);

      // === LOOP 3: MULTI-CAT SANCTUARY ROAMING & TOY INTERACTIONS ===
      setInterval(() => {
        if (state.mode !== 'portrait' || state.subTab !== 'house') return;
        const emotes = ['♥', 'zZz', '✨', '🐟', '🎵'];
        if (state.placedFurn.includes('furn_laser')) emotes.push('🔴');
        if (state.placedFurn.includes('furn_autopetter')) emotes.push('🫳');
        if (state.placedFurn.includes('furn_server')) emotes.push('♨️');

        CH.roam();

        // Per-cat toy animations via rigSVG so each cat keeps its own coat & accessories.
        if (CAT_TOY_ACTION_SPRITES_ENABLED) {
          const toyMoods = [];
          if (state.placedFurn.includes('furn_box') || state.placedFurn.includes('furn_cubicle')) toyMoods.push('box');
          if (state.placedFurn.includes('furn_server')) toyMoods.push('server');
          if (state.placedFurn.includes('furn_autopetter')) toyMoods.push('mitten');
          if (state.placedFurn.includes('furn_laser')) toyMoods.push('laser');
          if (state.placedFurn.includes('furn_tower')) toyMoods.push('drone');
          const stage = document.getElementById('houseStage');
          const duoActive = !!(stage && stage.querySelector('.ch-duo-bubble'));
          if (toyMoods.length > 0 && stage && !duoActive) {
            const here = getHouseCats();
            const cid = here.length ? here[Math.floor(Math.random() * here.length)] : null;
            const catEl = cid && document.getElementById('hcat-' + cid);
            const wrap = cid && document.getElementById('hsvg-' + cid);
            if (catEl && wrap && !catEl.classList.contains('dragging') && !catEl.classList.contains('petting') && catEl.style.opacity !== '0') {
              const toyMood = toyMoods[Math.floor(Math.random() * toyMoods.length)];
              const cat = CATS.find(c => c.id === cid) || CATS[0];
              wrap.innerHTML = catSVG(cat, toyMood, HOUSE_CAT_PX);
              const em = document.getElementById('hemote-' + cid);
              if (em) em.textContent = toyMood === 'box' ? '📦' : toyMood === 'server' ? '♨️' : toyMood === 'mitten' ? '🫳' : toyMood === 'laser' ? '🔴' : '🚁';
            }
          }
        }

        const laser = document.getElementById('laserDot');
        if (laser) {
          laser.style.left = (14 + Math.floor(Math.random() * 72)) + '%';
          laser.style.bottom = (16 + Math.floor(Math.random() * 44)) + 'px';
        }

        ['fed', 'amused', 'cozy'].forEach(k => {
          const t = document.getElementById(`need-txt-${k}`);
          const b = document.getElementById(`need-bar-${k}`);
          if (t) t.textContent = `${Math.round(state.needs[k])}%`;
          if (b) b.style.width = `${state.needs[k]}%`;
        });
      }, 2100);

      renderScreen();
      welcome();
