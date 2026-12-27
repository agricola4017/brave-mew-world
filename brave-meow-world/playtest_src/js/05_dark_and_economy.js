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

        // Ration Desk: remember who has been through. Names and jobs are yours to ask, one per visit.
        GAMES.desk=(()=>{
          const WHO={nori:['Nori','belt watcher'],yuzu:['Yuzu','sunbeam inspector'],ink:['Ink','minister of purr'],mochi:['Mochi','chairman'],
            biscuit:['Biscuit','auditor'],toner:['Toner','shredder intern'],soot:['Soot','boiler stoker'],disco:['Disco','groove officer']};
          const FIRST=['"Rations, please."','"I have walked a very long way. From that chair."','"Hello, ration person."','"One food, thank you."'];
          const AGAIN=['"First time here. Definitely."','"I am a different cat. Note the bag."','"My twin was just here. Not me."','"Never been in this queue in my life."'];
          const pickN=(a,n)=>[...a].sort(()=>Math.random()-.5).slice(0,n);
          let S,view,opts;
          // A morning: a few cats, some of them coming back, and rules about who they are.
          function deal(day){
            const cast=pickN(Object.keys(WHO),4),queue=[...cast];
            const repeats=[cast[0],cast[1],day>0?cast[0]:cast[2]];
            for(const id of repeats){const from=queue.lastIndexOf(id)+2;queue.splice(Math.min(queue.length,from+Math.floor(Math.random()*(queue.length-from+1))),0,id);}
            const t=pickN(cast,3),rules=[{text:'One ration per cat each day.',hit:v=>v.visit>1},
              {text:`No rations for the ${WHO[t[0]][1]}.`,hit:v=>v.cat===t[0]}];
            if(day>0)rules.push({text:`Deny anyone called ${WHO[t[1]][0]}.`,hit:v=>v.cat===t[1]});
            if(day>1)rules.push({text:`No tuna for the ${WHO[t[2]][1]}.`,hit:v=>v.cat===t[2]&&v.dish==='tuna'});
            const seen={};
            return {rules,queue:queue.map(cat=>{seen[cat]=(seen[cat]||0)+1;return {cat,visit:seen[cat],dish:pick(DIDS)};})};
          }
          // opts: {day, done(result)}
          function start(v,o){
            opts=o;view=v;applyBg(view,'bg_ration_desk');
            S={...deal(o.day),i:0,pay:0,wrong:[],mercy:0,asked:null,busy:false};
            render();
            intro('Ration Desk',['Cats queue at your door. Stamp them by the directives.','You may ask each visitor for a name or a job, never both. Nobody keeps a list but you.','Some come back. Some come back in disguise.']);
          }
          // A paper bag over part of the cat: the head end the second time, somewhere else the third.
          function bag(v){
            if(v.visit<2)return '';
            const spot=v.visit===2?'left:4%;top:-8%;width:46%;height:82%':'right:6%;top:18%;width:52%;height:86%';
            return `<svg class="bag" style="${spot}" viewBox="0 0 60 70" preserveAspectRatio="none"><path d="M6 8L14 3L22 9L30 3L38 9L46 3L54 8L58 68Q30 72 2 68Z" fill="#C8A06A" stroke="#4A3728" stroke-width="3" stroke-linejoin="round"/><path d="M12 22L20 66M46 20L42 66" stroke="#A87F4C" stroke-width="2"/>${v.visit===2?'<circle cx="22" cy="34" r="5" fill="#2B2420"/><circle cx="40" cy="34" r="5" fill="#2B2420"/>':'<text x="30" y="46" font-size="13" text-anchor="middle" fill="#4A3728">NOT ME</text>'}</svg>`;
          }
          function render(){
            const v=S.queue[S.i],line=v.visit>1?pick(AGAIN):pick(FIRST);
            view.innerHTML=header('Ration Desk',`<span class="pill marks">${S.wrong.length?'✖'.repeat(S.wrong.length):'no marks'}</span>`)+
              `<div class="play desk"><div class="paper"><h3>DIRECTIVES · DAY ${opts.day+1}</h3><ol>${S.rules.map(r=>`<li>${r.text}</li>`).join('')}</ol></div>
               <div class="idcard"><div class="face"><img src="${CAT_IMG_MAP[v.cat]}" alt="A cat">${bag(v)}</div>
               <p>${line}<br>Wants ${DISHES[v.dish].emoji} <b>${DISHES[v.dish].name}</b></p><p class="answer" id="answer">&nbsp;</p><div id="mark"></div></div>
               <div class="row" style="flex:none"><button class="grow" data-ask="0">❓ Name?</button><button class="grow" data-ask="1">💼 Job?</button></div>
               <p class="hint">${S.i+1} of ${S.queue.length} in the queue</p>
               <div class="stamps"><button class="go" data-s="1">APPROVE</button><button class="warn" data-s="0">DENY</button></div></div>`;
            S.asked=null;
            $$('[data-ask]',view).forEach(b=>b.onclick=()=>ask(+b.dataset.ask));
            $$('[data-s]',view).forEach(b=>b.onclick=()=>stamp(b.dataset.s==='1'));
          }
          function ask(k){
            if(S.asked!==null||S.busy)return;
            S.asked=k;const c=WHO[S.queue[S.i].cat];sfx('pop');
            $('#answer',view).textContent=k===0?`"${c[0]}. Mostly."`:`"I am the ${c[1]}."`;
            $$('[data-ask]',view).forEach(b=>b.disabled=true);
          }
          function stamp(ok){
            if(S.busy)return;S.busy=true;
            const v=S.queue[S.i],broken=S.rules.filter(r=>r.hit(v)),right=ok===!broken.length;
            const [name]=WHO[v.cat];
            let why='';
            if(!right){
              why=ok?(v.visit>1&&broken[0].text.startsWith('One')?'That cat already ate today.':`Against a directive: ${broken[0].text}`):'That cat was allowed to eat.';
              S.wrong.push(ok?(v.visit>1?`You fed ${name} ${v.visit===2?'twice':'three times'}.`:`You fed ${name} against a directive.`):`${name} was entitled to eat and sat in an empty bowl, loudly.`);
              if(ok)S.mercy++;
              sfx('knock');buzz([90,60,90]);
              view.insertAdjacentHTML('beforeend',`<div class="oops"><b>✖</b><span>${why}</span></div>`);
            }else{S.pay+=10;sfx('ding');}
            $('#mark',view).innerHTML=`<div class="stamp" style="color:${ok?'#2E7D57':'#C84B31'}">${ok?'APPROVED':'DENIED'}${right?' ✓':''}</div>`;
            setTimeout(()=>{
              $$('.oops',view).forEach(x=>x.remove());S.busy=false;if(!view.isConnected||!view.querySelector('#mark'))return;
              S.i++;if(S.i>=S.queue.length)gazette();else render();
            },right?700:1700);
          }
          function gazette(){
            const caught=S.wrong.length&&Math.random()<.4?1:0;const pay=Math.max(0,S.pay-caught*20);
            modal(`<div class="paper" style="text-align:left"><h3>THE DAILY PURR · DAY ${opts.day+1}</h3><p><b>${caught?'IRREGULARITIES AT THE RATION DESK':'RATIONS PLENTIFUL, ALL CONTENT'}</b></p>${S.wrong.map(l=>`<p>✖ ${l}</p>`).join('')||'<p>A perfect queue. You will be remembered, briefly.</p>'}<p>${opts.paid?'Already paid today. This shift was for the love of the queue.':`Pay today: 🐟 ${pay}`}</p></div><button class="go" data-close>Back to the house</button>`,
              ()=>opts.done({mercy:S.mercy,caught,pay}));
          }
          return {start,stop:()=>clearBg(view),debug:()=>({get S(){return S}})};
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
            intro('The Eye',['Feed your house cats to keep your Compliance up.','A stray with no papers is waiting at your back door. Tap to start slipping it a fish, and tap again to pull your paw back before the eye opens.','Feed it enough and it starts telling you things. Mostly weird things.'],()=>{stop=loop(tick);});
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
               <div class="play"><div class="kroom">${room(gifts)}</div><p class="hint" id="hint">Tap what is banned. Lift the cushion, carpet and curtain.</p><div class="row" style="flex:none"><button class="grow" id="peek">📄 Peek (costs 3s)</button><button class="grow go" id="done">✔ I am done</button></div></div>`;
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
            return (r.mercy ? `A grateful cat left you a ${giftName('leaf')}.` : 'You followed every rule. Nobody thanked you.') + (got ? ` +${got} 🐟` : '');
          },
          eye(r) {
            const got = pay('eye', r.chips);
            sus((r.caught ? r.caught * 20 : -5) + (r.loyal < 40 ? 15 : 0));
            const gifts = ['feather', 'button', 'drawing'].slice(0, r.fed);
            gifts.forEach(give);
            remember(r.fed);
            if (window.ECON && typeof ECON.onDarkResult === 'function') ECON.onDarkResult('eye', r);
            return (gifts.length ? `The stray left you: ${gifts.map(giftName).join(', ')}.` : 'The stray went hungry.') + (got ? ` +${got} 🐟` : '');
          },
          knock(r) {
            const D = data();
            let got = 0;
            if (r.left) { sus(r.left * 6); D.gifts = D.gifts.filter(k => !r.lost.includes(k)); }
            else { sus(-30); got = pay('knock', KNOCK_PAY); }
            D.day++;
            if (window.ECON && typeof ECON.onDarkResult === 'function') ECON.onDarkResult('knock', r);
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
        function houseRow() {
          ensureAuditStyle();
          const D = data();
          const audit = D.suspicion >= 65;
          const shelfStr = window.ECON && typeof ECON.shelfIcons === 'function' ? ECON.shelfIcons() : '';
          const fallbackGifts = D.gifts.map(k => giftName(k).split(' ')[0]).slice(0, 3).join('');
          const icons = shelfStr || fallbackGifts;
          const door = (id, icon, name, sub) => `<button type="button" onclick="DARK.open('${id}')" style="padding:2px;min-height:38px;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1.15;font-size:11px;white-space:nowrap;overflow:hidden"><span>${icon} ${name}</span><span style="font-size:9px;opacity:.75">${sub}${paidToday(id) ? ' ✓' : ''}</span></button>`;
          const badge = audit
            ? `<span style="display:inline-block;background:#C84B31;color:#FFFDF9;border-radius:5px;padding:0 3px;font-size:8.5px;font-weight:900;white-space:nowrap;animation:bmwAuditPulse 1.1s ease-in-out infinite">🚨 AUDIT</span>`
            : `<span style="white-space:nowrap;color:${D.suspicion >= 50 ? '#C84B31' : 'inherit'}">👁️${D.suspicion}%</span>`;
          return `<div style="grid-column:1/-1;display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) auto;gap:4px;border-top:2px dashed rgba(74,55,40,.35);padding-top:4px">
              ${door('desk', '📋', 'Ledger', 'Ration Desk')}${door('eye', '📺', 'Telescreen', 'The Eye')}${door('knock', '🚪', 'Door', 'The Knock')}
              <button type="button" onclick="ECON.openShelf()" title="${audit ? `AUDIT ACTIVE (${D.suspicion}%) — ` : `Suspicion ${D.suspicion}% — `}Tap for Keepsake Shelf, Daily Purr & Black Market" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-width:50px;max-width:64px;min-height:38px;padding:2px 3px;font-family:monospace;font-size:10px;font-weight:900;line-height:1.2;text-align:center;background:${audit ? '#FCE4DE' : '#FFFDF9'};border-color:${audit ? '#C84B31' : 'var(--ink)'}">
                ${badge}<span style="font-size:9px;line-height:1.1;white-space:nowrap;overflow:hidden;max-width:58px">${icons || '🏆'}</span></button>
            </div>`;
        }

        return { open, close, leave, houseRow, data, setSuspicion, debug: () => ({ root, current }) };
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

          const cardsHtml = KEEPSAKES.map(k => {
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
            <div class="board" style="min-height:0;max-height:46vh;overflow-y:auto;padding:8px;justify-content:flex-start">${cardsHtml}</div>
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
          if (E.editionReadDay === today()) return false;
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
