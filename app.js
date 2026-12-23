// ==========================================================================
// ไทยสอนอ่าน FANTASY MOBILE RPG (9:16 Portrait Edition)
// ไม่มี Emoji ระบบ, ไม่มีการ์ดเว็บ, ใช้ภาพ PNG พื้นหลังใสซ้อนฉากจริง 100%
// ==========================================================================

const STORAGE_KEY = 'thai_sorn_mobile_rpg_v3';

const state = {
  screen: 'setup', // 'setup' | 'lobby' | 'quests' | 'lesson' | 'battle' | 'bag' | 'shop'
  setupPick: 'mage',
  showSpeech: true,
  speechText: '',
  dailyClaimed: false,

  categoryId: 'two_syllable',
  mode: 'spell', // 'alphabet' | 'spell' | 'quiz' | 'mic'
  wordIndex: 0,
  slowMode: false,
  bagFilter: 'all',

  player: {
    created: false,
    name: '',
    heroId: 'mage',
    level: 1,
    exp: 0,
    coins: 100,
    gems: 10,
    ownedItems: ['w_wood', 'a_tunic'],
    equipped: { weapon: 'w_wood', armor: 'a_tunic', shield: null, hat: null },
    completedIds: []
  },

  quiz: { target: null, choices: [], answered: false, showHint: false },
  mic: { listening: false, heardText: '', status: 'idle' },
  battle: {
    stage: 1,
    bossIdx: 0,
    tier: 'p5', // 'p5' (ป.4-ป.5) | 'p13' (ป.1-ป.3)
    heroHp: 100,
    heroMaxHp: 100,
    bossHp: 150,
    bossMaxHp: 150,
    combo: 0,
    target: null,
    choices: [],
    showHint: false,
    locked: false,
    log: '',
    result: null // null | 'win' | 'lose'
  }
};

// ==========================================
// DATA & STATS HELPERS
// ==========================================

function expForLevel(lv) {
  return lv * 50;
}

function getHero(id = state.player.heroId) {
  return HERO_CLASSES.find(h => h.id === id) || HERO_CLASSES[0];
}

function getItem(id) {
  return RPG_ITEMS.find(i => i.id === id) || null;
}

function getStats() {
  const hero = getHero();
  const lvAdd = (state.player.level - 1) * 9;
  const s = {
    hp: hero.baseStats.hp + lvAdd * 2,
    atk: hero.baseStats.atk + lvAdd,
    def: hero.baseStats.def + lvAdd,
    mag: hero.baseStats.mag + lvAdd
  };
  Object.values(state.player.equipped).forEach(id => {
    const it = getItem(id);
    if (it && it.stats) {
      s.hp += it.stats.hp || 0;
      s.atk += it.stats.atk || 0;
      s.def += it.stats.def || 0;
      s.mag += it.stats.mag || 0;
    }
  });
  return s;
}

function getCombatPower() {
  const s = getStats();
  return Math.round(s.hp * 2.2 + s.atk * 4.5 + s.def * 3.8 + s.mag * 4.5);
}

function loadGame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved && saved.created) {
        state.player = { ...state.player, ...saved };
        state.screen = 'lobby';
        state.speechText = getHero().quote;
      }
    }
  } catch (e) {}
}

function saveGame() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.player));
  } catch (e) {}
}

function grantReward(expAdd, coinAdd, wordId = null) {
  let e = expAdd;
  let c = coinAdd;
  if (state.player.heroId === 'mage') e += 6;
  if (state.player.heroId === 'tank') c += 6;
  if (state.player.heroId === 'sword') { e += 3; c += 3; }

  state.player.exp += e;
  state.player.coins += c;

  if (wordId && !state.player.completedIds.includes(wordId)) {
    state.player.completedIds.push(wordId);
    state.player.gems += 1;
  }

  let lvUp = false;
  while (state.player.exp >= expForLevel(state.player.level)) {
    state.player.exp -= expForLevel(state.player.level);
    state.player.level += 1;
    state.player.gems += 3;
    lvUp = true;
  }
  saveGame();

  if (lvUp) {
    playSfx('levelup');
    showToast(`เลเวลอัป! เป็น Lv.${state.player.level} (+3 เพชร)`);
  } else {
    showToast(`สำเร็จ! +${e} EXP  +${c} เหรียญทอง`);
  }
}

// ==========================================
// AUDIO: SFX + THAI TTS + MIC STT
// ==========================================

let audioCtx = null;
function playSfx(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    if (type === 'levelup') {
      osc.type = 'triangle';
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => osc.frequency.setValueAtTime(f, now + i * 0.085));
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.48);
      osc.start(now);
      osc.stop(now + 0.48);
    } else if (type === 'hit') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(65, now + 0.18);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (type === 'success') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(783.99, now + 0.09);
      osc.frequency.setValueAtTime(987.77, now + 0.18);
      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.34);
    } else if (type === 'error') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.setValueAtTime(185, now + 0.12);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
      osc.start(now);
      osc.stop(now + 0.25);
    } else {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(640, now);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.06);
    }
  } catch (e) {}
}

let currentAudio = null;

function stopVoice() {
  if (currentAudio) {
    try {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch (e) {}
    currentAudio = null;
  }
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function playVoiceUrl(url, fallbackText = '') {
  stopVoice();
  if (!url) {
    if (fallbackText) speakThaiFallback(fallbackText);
    return;
  }
  const audio = new Audio(url);
  audio.preservesPitch = true;
  audio.playbackRate = state.slowMode ? 0.8 : 1.0;
  currentAudio = audio;
  audio.play().catch(() => {
    if (fallbackText) speakThaiFallback(fallbackText);
  });
}

function playWordVoice(w) {
  if (!w) return;
  const url = (typeof VOICE_MAP !== 'undefined' && VOICE_MAP.word) ? VOICE_MAP.word[w.id] : null;
  playVoiceUrl(url, w.word);
}

function playSpellVoice(w) {
  if (!w) return;
  const url = (typeof VOICE_MAP !== 'undefined' && VOICE_MAP.spell) ? VOICE_MAP.spell[w.id] : null;
  playVoiceUrl(url, w.word);
}

function playPartVoice(key, fallbackText = '') {
  const url = (typeof VOICE_MAP !== 'undefined' && VOICE_MAP.part) ? VOICE_MAP.part[key] : null;
  playVoiceUrl(url, fallbackText);
}

function playAlphaVoice(idx, item) {
  const url = (typeof VOICE_MAP !== 'undefined' && VOICE_MAP.alpha) ? VOICE_MAP.alpha[idx] : null;
  const spokenName = item ? `${item.sound} ${item.name.split(' ').slice(1).join(' ')}` : '';
  playVoiceUrl(url, spokenName);
}

function playHeroVoice(heroId, fallbackQuote = '') {
  const url = (typeof VOICE_MAP !== 'undefined' && VOICE_MAP.hero) ? VOICE_MAP.hero[heroId] : null;
  playVoiceUrl(url, fallbackQuote);
}

function speakThaiFallback(text) {
  if (!('speechSynthesis' in window) || !text) return;
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'th-TH';
  u.rate = state.slowMode ? 0.65 : 0.92;
  u.pitch = 1.05;
  const voices = window.speechSynthesis.getVoices();
  const th = voices.find(v => v.lang && v.lang.toLowerCase().startsWith('th'));
  if (th) u.voice = th;
  window.speechSynthesis.speak(u);
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById('game-toast');
  if (!el) return;
  el.textContent = msg;
  el.className = 'game-toast stroke-gold';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add('hidden'), 2200);
}

function getCat() {
  return LESSON_CATEGORIES.find(c => c.id === state.categoryId) || LESSON_CATEGORIES[0];
}

function getWord() {
  const cat = getCat();
  return cat.words[state.wordIndex] || cat.words[0];
}

function setupQuiz() {
  const cat = getCat();
  const target = getWord();
  const others = cat.words.filter(w => w.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
  state.quiz = {
    target,
    choices: [target, ...others].sort(() => Math.random() - 0.5),
    answered: false,
    showHint: false
  };
}

let recognition = null;
function startMic() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) {
    state.mic.status = 'unsupported';
    render();
    return;
  }
  if (recognition) { try { recognition.abort(); } catch (e) {} }
  recognition = new SR();
  recognition.lang = 'th-TH';
  recognition.interimResults = false;
  recognition.maxAlternatives = 3;

  state.mic = { listening: true, heardText: '', status: 'listening' };
  render();

  recognition.onresult = (ev) => {
    const list = Array.from(ev.results[0]).map(r => r.transcript.trim());
    const heard = list[0] || '';
    const w = getWord();
    const cleanRead = w.reading.replace(/-/g, '');
    const ok = list.some(t => t.includes(w.word) || w.word.includes(t) || t.includes(cleanRead));
    state.mic.listening = false;
    state.mic.heardText = heard;
    if (ok && heard.length > 0) {
      state.mic.status = 'pass';
      playSfx('success');
      grantReward(28, 22, w.id);
    } else {
      state.mic.status = 'retry';
      playSfx('error');
    }
    render();
  };

  recognition.onerror = () => {
    state.mic = { listening: false, heardText: 'ไม่ได้ยินเสียง ลองพูดใกล้ไมค์อีกครั้งนะ', status: 'retry' };
    render();
  };
  recognition.onend = () => {
    if (state.mic.listening) { state.mic.listening = false; render(); }
  };
  try { recognition.start(); } catch (e) { state.mic.listening = false; render(); }
}

// ==========================================
// SHARED HUD COMPONENTS (Top Bar & Bottom Dock)
// ==========================================

function renderTopHud() {
  const hero = getHero();
  const power = getCombatPower().toLocaleString();
  const expPct = Math.min(100, Math.round((state.player.exp / expForLevel(state.player.level)) * 100));

  return `
    <div class="hud-top">
      <button type="button" class="player-badge" data-go-screen="bag">
        <div class="avatar-ring">
          <div class="avatar-ring-inner">
            <img src="${hero.head}" alt="${hero.name}" />
          </div>
          <span class="lv-pill stroke-text">Lv.${state.player.level}</span>
        </div>
        <div class="player-plate">
          <div class="player-name">${state.player.name || 'นักผจญภัย'}</div>
          <div class="player-power">พลังรบ ${power}</div>
          <div class="player-exp-mini"><div style="width:${expPct}%"></div></div>
        </div>
      </button>

      <div class="currency-col">
        <div class="currency-pill" title="เหรียญทอง">
          <img src="assets/ic_coin.png" alt="Gold" />
          <span class="currency-val">${state.player.coins.toLocaleString()}</span>
        </div>
        <div class="currency-pill" title="เพชรเวทมนตร์">
          <img src="assets/ic_gem.png" alt="Gem" />
          <span class="currency-val">${state.player.gems.toLocaleString()}</span>
        </div>
      </div>
    </div>
  `;
}

function renderBottomDock() {
  const activeTab = (state.screen === 'lesson') ? 'quests' : state.screen;
  const items = [
    { id: 'lobby', label: 'โฮม', icon: 'assets/ic_home.png' },
    { id: 'quests', label: 'ฝึกอ่าน', icon: 'assets/ic_quest.png', dot: state.player.completedIds.length < 5 },
    { id: 'battle', label: 'สู้บอส', icon: 'assets/ic_battle.png', dot: true },
    { id: 'bag', label: 'ตัวละคร', icon: 'assets/ic_bag.png' },
    { id: 'shop', label: 'ร้านสมบัติ', icon: 'assets/ic_shop.png', dot: state.player.coins >= 60 }
  ];

  return `
    <nav class="bottom-dock">
      ${items.map(it => `
        <button type="button" class="dock-btn ${activeTab === it.id ? 'active' : ''}" data-dock="${it.id}">
          <div class="dock-icon-wrap">
            <img src="${it.icon}" alt="${it.label}" />
            ${it.dot && activeTab !== it.id ? `<span class="red-dot">!</span>` : ''}
          </div>
          <span class="dock-label ${activeTab === it.id ? 'stroke-gold' : 'stroke-text'}">${it.label}</span>
        </button>
      `).join('')}
    </nav>
  `;
}

// ==========================================
// SCREEN RENDERERS
// ==========================================

function render() {
  const vp = document.getElementById('game-viewport');
  if (!vp) return;

  if (state.screen === 'setup') {
    vp.innerHTML = renderSetupScreen();
  } else if (state.screen === 'lobby') {
    vp.innerHTML = renderLobbyScreen();
  } else if (state.screen === 'battle') {
    vp.innerHTML = renderBattleScreen();
  } else if (state.screen === 'quests') {
    vp.innerHTML = renderQuestsWindow();
  } else if (state.screen === 'lesson') {
    vp.innerHTML = renderLessonWindow();
  } else if (state.screen === 'bag') {
    vp.innerHTML = renderBagWindow();
  } else if (state.screen === 'shop') {
    vp.innerHTML = renderShopWindow();
  }
  bindEvents();
}

// 0. หน้าเลือกฮีโร่เริ่มต้น (ยืนเต็มตัว PNG ใสในห้องกิลด์)
function renderSetupScreen() {
  const picked = getHero(state.setupPick);
  return `
    <div class="scene-bg scene-lobby"></div>
    <div class="scene-vignette"></div>

    <div style="position:relative; z-index:15; padding:14px 14px 0; text-align:center;">
      <div class="stroke-gold" style="font-size:21px;">เลือกฮีโร่นักอ่านของคุณ</div>
      <div class="stroke-text" style="font-size:12px; opacity:0.95;">${picked.name} • ${picked.role}</div>
    </div>

    <div style="position:relative; z-index:12; flex:1; display:flex; align-items:flex-end; justify-content:center; overflow:hidden; padding-bottom:8px;">
      <div class="hero-floor-shadow" style="bottom:10px;"></div>
      <img src="${picked.standee}" alt="${picked.name}" style="max-height:92%; width:auto; object-fit:contain; filter:drop-shadow(0 10px 18px rgba(0,0,0,0.5)); animation:heroBreath 3s ease-in-out infinite;" />
    </div>

    <div style="position:relative; z-index:18; background:linear-gradient(180deg, #59351f, #2f190c); border-top:3.5px solid #eab955; padding:12px 14px 16px;">
      <!-- ปุ่มวงกลมเลือก 3 อาชีพ -->
      <div style="display:flex; justify-content:center; gap:16px; margin-bottom:10px;">
        ${HERO_CLASSES.map(h => `
          <button type="button" data-pick-hero="${h.id}"
            style="background:none; border:none; padding:0; cursor:pointer; display:flex; flex-direction:column; align-items:center;">
            <div class="avatar-ring" style="width:58px; height:58px; border-color:${state.setupPick === h.id ? '#fff275' : '#8c6229'}; transform:${state.setupPick === h.id ? 'scale(1.08)' : 'scale(0.95)'};">
              <div class="avatar-ring-inner"><img src="${h.head}" alt="${h.name}" /></div>
            </div>
            <span class="${state.setupPick === h.id ? 'stroke-gold' : 'stroke-text'}" style="font-size:11px; margin-top:4px;">
              ${h.role.split(' ')[0]}
            </span>
          </button>
        `).join('')}
      </div>

      <div style="font-size:11.5px; color:#fde68a; text-align:center; margin-bottom:9px;">${picked.desc}</div>

      <div style="display:flex; gap:8px;">
        <input id="inp-hero-name" type="text" maxlength="16"
          value="${state.player.name || ''}"
          placeholder="ตั้งชื่อนักผจญภัย..."
          style="flex:1; border-radius:12px; border:2px solid #c49245; background:#fbf3df; color:#2c1a0e; font-family:var(--font-ui); font-weight:700; font-size:14px; padding:8px 12px; outline:none;" />
        <button id="btn-confirm-hero" type="button" class="fantasy-btn fbtn-gold" style="font-size:14px; white-space:nowrap;">
          ออกผจญภัย!
        </button>
      </div>
    </div>
  `;
}

// 1. หน้าหลัก Main Lobby (ถอดโครงสร้างจากภาพ Ref 100%)
function renderLobbyScreen() {
  const hero = getHero();
  const totalWords = LESSON_CATEGORIES.reduce((s, c) => s + c.words.length, 0);
  const doneWords = state.player.completedIds.length;

  return `
    <div class="scene-bg scene-lobby"></div>
    <div class="scene-vignette"></div>

    ${renderTopHud()}

    <div class="lobby-body">
      <!-- ปุ่มกลมลอยฝั่งซ้าย -->
      <div class="side-float-left">
        <button type="button" id="btn-toggle-speed" class="orb-btn">
          <img src="assets/ic_audio.png" alt="ความเร็วเสียง" />
          <span class="orb-label stroke-text">${state.slowMode ? 'เสียงช้า' : 'เสียงปกติ'}</span>
        </button>
        <button type="button" id="btn-switch-class" class="orb-btn">
          <img src="${hero.head}" alt="เปลี่ยนฮีโร่" style="border-radius:50%; width:36px; height:36px;" />
          <span class="orb-label stroke-text">เปลี่ยนฮีโร่</span>
        </button>
      </div>

      <!-- ปุ่มกลมลอยฝั่งขวา พร้อมจุดแดง (!) -->
      <div class="side-float-right">
        <button type="button" id="btn-quick-alpha" class="orb-btn">
          <img src="assets/ic_quest.png" alt="กระดาน ก-ฮ" />
          <span class="red-dot">!</span>
          <span class="orb-label stroke-text">ฝึก ก–ฮ</span>
        </button>
        <button type="button" id="btn-daily-gift" class="orb-btn">
          <img src="assets/ic_shop.png" alt="ของขวัญ" />
          ${!state.dailyClaimed ? `<span class="red-dot">!</span>` : ''}
          <span class="orb-label stroke-gold">${state.dailyClaimed ? 'รับแล้ว' : 'โบนัสฟรี'}</span>
        </button>
      </div>

      <!-- ตัวละคร PNG ใสยืนเต็มตัวกลางห้อง -->
      <div class="hero-stage-wrap">
        <div class="hero-floor-shadow"></div>
        ${state.showSpeech ? `
          <div class="speech-bubble">${state.speechText || hero.quote}</div>
        ` : ''}
        <img id="lobby-hero-standee" class="hero-standee" src="${hero.standee}" alt="${hero.name}" />
      </div>

      <!-- แบนเนอร์ด่านแนะนำเหนือแท่นไม้ (เหมือนป้าย SSR ในภาพ Ref) -->
      <div class="quest-banner-wrap">
        <button type="button" id="btn-banner-quest" class="quest-banner">
          <img src="assets/ic_quest.png" alt="คัมภีร์ฝึกอ่าน" />
          <div style="flex:1; min-width:0;">
            <div class="stroke-gold" style="font-size:13.5px; line-height:1.2;">ภารกิจคัมภีร์ภาษาไทย ป.1–ป.5</div>
            <div class="stroke-text" style="font-size:11px; opacity:0.95;">สะสมคำศัพท์แล้ว ${doneWords}/${totalWords} คำ • กดเพื่อลุยต่อ!</div>
          </div>
          <span class="fantasy-btn fbtn-gold" style="padding:4px 10px; font-size:11.5px;">ลุยเลย</span>
        </button>
      </div>
    </div>

    ${renderBottomDock()}
  `;
}

// 2. หน้าเลือกหมวดคัมภีร์ฝึกอ่าน
function renderQuestsWindow() {
  return `
    <div class="scene-bg scene-lobby"></div>
    <div class="scene-vignette" style="background:rgba(18,9,4,0.65);"></div>

    ${renderTopHud()}

    <div class="overlay-stage">
      <div class="wood-window">
        <div class="window-header">
          <div style="display:flex; align-items:center; gap:7px;">
            <img src="assets/ic_quest.png" alt="" style="width:28px; height:28px;" />
            <span class="stroke-gold" style="font-size:16px;">หอคัมภีร์ฝึกอ่านภาษาไทย</span>
          </div>
          <button type="button" class="fantasy-btn fbtn-wood" style="padding:4px 10px; font-size:11.5px;" data-dock="lobby">ปิด</button>
        </div>

        <div class="parchment-scroll">
          ${LESSON_CATEGORIES.map(cat => {
            const done = cat.words.filter(w => state.player.completedIds.includes(w.id)).length;
            return `
              <button type="button" class="quest-plaque" data-open-cat="${cat.id}">
                <div class="wax-seal" style="background:${cat.color};">${cat.words[0].word.charAt(0)}</div>
                <div style="flex:1; min-width:0;">
                  <div style="font-size:15px; font-weight:700; color:#2c1a0e;">${cat.title}</div>
                  <div style="font-size:11.5px; color:#6b4c2a; line-height:1.3;">${cat.subtitle}</div>
                </div>
                <div style="text-align:right; flex-shrink:0;">
                  <div style="font-size:11px; font-weight:700; color:#15803d;">ผ่าน ${done}/${cat.words.length}</div>
                  <span style="display:inline-block; margin-top:3px; padding:2px 8px; border-radius:99px; background:#e59c24; color:#fff; font-size:10.5px; font-weight:700;">เปิดอ่าน</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>

    ${renderBottomDock()}
  `;
}

// 3. หน้าฝึกอ่านบนแผ่นกระดาษคัมภีร์โบราณ (4 โหมดครบ)
function renderLessonWindow() {
  const cat = getCat();
  const tabs = [
    ...(cat.hasAlphabetBoard ? [{ id: 'alphabet', label: 'ก–ฮ' }] : []),
    { id: 'spell', label: 'สะกดคำ' },
    { id: 'quiz', label: 'ทายคำ' },
    { id: 'mic', label: 'พูดใส่ไมค์' }
  ];

  let inner = '';
  if (state.mode === 'alphabet') inner = renderAlphabetScroll();
  else if (state.mode === 'spell') inner = renderSpellScroll();
  else if (state.mode === 'quiz') inner = renderQuizScroll();
  else if (state.mode === 'mic') inner = renderMicScroll();

  return `
    <div class="scene-bg scene-lobby"></div>
    <div class="scene-vignette" style="background:rgba(18,9,4,0.68);"></div>

    ${renderTopHud()}

    <div class="overlay-stage">
      <div class="wood-window">
        <div class="window-header">
          <button type="button" id="btn-back-cats" class="fantasy-btn fbtn-wood" style="padding:4px 10px; font-size:11.5px;">
            เลือกหมวด
          </button>
          <span class="stroke-gold" style="font-size:14px; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${cat.title}</span>
          <span class="stroke-text" style="font-size:11.5px;">${state.mode === 'alphabet' ? '44 ตัว' : `${state.wordIndex + 1}/${cat.words.length}`}</span>
        </div>

        <!-- แท็บคั่นหน้าคัมภีร์ -->
        <div style="display:flex; gap:5px; margin-bottom:8px;">
          ${tabs.map(t => `
            <button type="button" data-lesson-mode="${t.id}"
              class="fantasy-btn ${state.mode === t.id ? 'fbtn-gold' : 'fbtn-wood'}"
              style="flex:1; padding:5px 4px; font-size:12px;">
              ${t.label}
            </button>
          `).join('')}
        </div>

        <div class="parchment-scroll">
          ${inner}
        </div>
      </div>
    </div>

    ${renderBottomDock()}
  `;
}

function renderAlphabetScroll() {
  return `
    <div id="alpha-banner" style="background:#fef3c7; border:1.5px solid #d97706; border-radius:10px; padding:6px 10px; text-align:center; font-size:13px; font-weight:700; color:#78350f; margin-bottom:8px;">
      แตะตัวอักษรเพื่อฟังเสียงอ่านพยัญชนะ ก–ฮ
    </div>
    <div class="alpha-grid">
      ${THAI_ALPHABET.map((it, idx) => `
        <button type="button" class="alpha-cell" data-alpha-idx="${idx}">
          <span style="font-family:var(--font-read); font-size:24px; font-weight:800; color:#1e293b; line-height:1.1;">${it.char}</span>
          <span style="font-size:9.5px; font-weight:700; color:#64748b; margin-top:2px;">${it.name}</span>
        </button>
      `).join('')}
    </div>
  `;
}

function renderWordPager(cat) {
  return `
    <div style="margin-top:auto; padding-top:10px; display:flex; justify-content:space-between; align-items:center; gap:6px;">
      <button type="button" id="btn-prev-w" class="fantasy-btn fbtn-wood" style="font-size:11.5px; padding:6px 10px;" ${state.wordIndex === 0 ? 'disabled' : ''}>
        ก่อนหน้า
      </button>
      <button type="button" id="btn-rand-w" class="fantasy-btn fbtn-gold" style="font-size:11.5px; padding:6px 10px;">
        สุ่มคำใหม่
      </button>
      <button type="button" id="btn-next-w" class="fantasy-btn fbtn-green" style="font-size:11.5px; padding:6px 10px;">
        ${state.wordIndex === cat.words.length - 1 ? 'วนคำแรก' : 'คำถัดไป'}
      </button>
    </div>
  `;
}

function renderSpellScroll() {
  const cat = getCat();
  const w = getWord();
  const labels = { c: 'พยัญชนะ', v: 'สระ', f: 'ตัวสะกด', tone: 'วรรณยุกต์' };

  return `
    <div style="text-align:center; display:flex; flex-direction:column; flex:1;">
      <button type="button" id="btn-speak-word"
        style="background:linear-gradient(180deg,#fff,#f5e6c4); border:2.5px solid #c29147; border-radius:16px; padding:10px 18px; cursor:pointer; box-shadow:0 4px 0 #a37431; margin:0 auto;">
        <div style="font-family:var(--font-read); font-size:clamp(34px, 9.5vw, 50px); font-weight:800; color:#1e293b; line-height:1.15;">${w.word}</div>
        <div style="font-size:11.5px; font-weight:700; color:#854d0e; margin-top:2px;">แตะที่คำเพื่อฟังเสียง</div>
      </button>

      <div style="margin-top:8px;">
        <span style="display:inline-block; background:#fef08a; border:1.5px solid #ca8a04; border-radius:99px; padding:2px 12px; font-size:14px; font-weight:700; color:#713f12;">
          อ่านว่า: ${w.reading}
        </span>
        <div style="font-size:12px; color:#5c3d1e; margin-top:4px;">${w.hint}</div>
      </div>

      <!-- แยกพยางค์และอัญมณีสะกดคำ -->
      <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:8px; margin-top:10px;">
        ${w.syllables.map(syl => `
          <div style="background:rgba(255,255,255,0.75); border:1.5px solid #d4b483; border-radius:12px; padding:7px; display:flex; flex-direction:column; align-items:center; gap:6px;">
            <button type="button"
              ${w.syllables.length === 1 ? `data-word-voice="${w.id}"` : (syl.parts && syl.parts.length ? `data-voice-key="syl:${syl.text}" data-fallback="${syl.speak}"` : `data-spell-voice="${w.id}"`)}
              style="background:#fff; border:1.5px solid #b58c50; border-radius:8px; padding:2px 12px; font-family:var(--font-read); font-size:19px; font-weight:800; color:#2c1a0e; cursor:pointer;">
              ${syl.text}
            </button>
            ${syl.parts && syl.parts.length ? `
              <div style="display:flex; flex-wrap:wrap; justify-content:center; gap:5px;">
                ${syl.parts.map(p => `
                  <button type="button" class="rune-tile rune-${p.type}" data-voice-key="${p.type}:${p.t}" data-fallback="${p.speak}">
                    <span>${p.t}</span>
                    <span class="rune-sub">${labels[p.type] || ''}</span>
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `).join('')}
      </div>

      <!-- ปุ่มแตรเวทมนตร์ฟังเสียง -->
      <div style="display:flex; justify-content:center; gap:8px; margin-top:12px;">
        <button type="button" id="btn-hear-normal" class="fantasy-btn fbtn-blue" style="font-size:12.5px;">
          <img src="assets/ic_audio.png" alt="" style="width:22px; height:22px;" />
          ฟังทั้งคำ
        </button>
        <button type="button" id="btn-hear-slow" class="fantasy-btn fbtn-gold" style="font-size:12.5px;">
          ฟังสะกดทีละพยางค์
        </button>
      </div>

      ${renderWordPager(cat)}
    </div>
  `;
}

function renderQuizScroll() {
  const cat = getCat();
  const q = state.quiz;
  if (!q.target) setupQuiz();

  return `
    <div style="text-align:center; display:flex; flex-direction:column; flex:1;">
      <div style="font-size:12.5px; font-weight:700; color:#7c2d12;">ฟังเสียงแตรเวทมนตร์ แล้วเลือกป้ายคำให้ถูกต้อง!</div>

      <div style="margin:10px 0; display:flex; flex-direction:column; align-items:center; gap:7px;">
        <button type="button" id="btn-quiz-hear" class="fantasy-btn fbtn-blue" style="padding:9px 18px; font-size:14px;">
          <img src="assets/ic_audio.png" alt="" style="width:28px; height:28px;" />
          กดฟังเสียงคำถาม
        </button>

        ${q.showHint ? `
          <div style="background:#fef08a; border:1.5px solid #ca8a04; border-radius:10px; padding:3px 12px; font-size:16px; font-weight:700; color:#713f12;">
            คำอ่าน: ${q.target.reading}
          </div>
        ` : `
          <button type="button" id="btn-quiz-hint" style="background:none; border:none; color:#9a3412; font-family:var(--font-ui); font-size:12px; font-weight:700; text-decoration:underline; cursor:pointer;">
            เปิดดูคำอ่านช่วย
          </button>
        `}
      </div>

      <div class="word-plaque-grid" style="margin-top:4px;">
        ${q.choices.map(c => `
          <button type="button" class="word-plaque ${q.answered && c.id === q.target.id ? 'correct' : ''}"
            data-quiz-pick="${c.id}" ${q.answered ? 'disabled' : ''}>
            ${c.word}
          </button>
        `).join('')}
      </div>

      ${q.answered ? `
        <div style="margin-top:12px;">
          <div style="font-size:14px; font-weight:700; color:#15803d; margin-bottom:6px;">
            ถูกต้อง! "${q.target.word}" อ่านว่า ${q.target.reading}
          </div>
          <button type="button" id="btn-quiz-next" class="fantasy-btn fbtn-green" style="font-size:13.5px;">ข้อต่อไป</button>
        </div>
      ` : ''}

      ${renderWordPager(cat)}
    </div>
  `;
}

function renderMicScroll() {
  const cat = getCat();
  const w = getWord();
  const m = state.mic;

  let msg = 'แตะลูกแก้วเวทมนตร์ แล้วอ่านออกเสียงคำนี้ให้ชัดเจน';
  let msgColor = '#5c3d1e';
  if (m.status === 'listening') { msg = 'ลูกแก้วกำลังฟังเสียงของน้องอยู่... พูดได้เลย!'; msgColor = '#be123c'; }
  else if (m.status === 'pass') { msg = `สุดยอด! ได้ยินคำว่า "${m.heardText}" ถูกต้อง!`; msgColor = '#15803d'; }
  else if (m.status === 'retry') { msg = `ได้ยินว่า "${m.heardText}" — ลองกดฟังตัวอย่างแล้วพูดอีกทีนะ`; msgColor = '#b45309'; }
  else if (m.status === 'unsupported') { msg = 'เบราว์เซอร์นี้ไม่รองรับไมค์ แนะนำเปิดด้วย Chrome หรือ Edge ครับ'; msgColor = '#be123c'; }

  return `
    <div style="text-align:center; display:flex; flex-direction:column; flex:1; align-items:center;">
      <div style="font-family:var(--font-read); font-size:clamp(36px, 9.5vw, 52px); font-weight:800; color:#1e293b; line-height:1.15; margin-top:4px;">
        ${w.word}
      </div>
      <div style="background:#fef08a; border:1.5px solid #ca8a04; border-radius:99px; padding:2px 12px; font-size:14px; font-weight:700; color:#713f12; margin-top:4px;">
        อ่านว่า: ${w.reading}
      </div>

      <button type="button" id="btn-mic-orb"
        style="margin-top:14px; width:88px; height:88px; border-radius:50%; background:radial-gradient(circle,#ffe4e6,#be123c); border:3px solid #fde047; box-shadow:0 6px 16px rgba(190,18,60,0.45); display:flex; align-items:center; justify-content:center; cursor:pointer; transform:${m.listening ? 'scale(1.08)' : 'scale(1)'}; transition:transform 0.15s ease;">
        <img src="assets/ic_mic.png" alt="พูดออกเสียง" style="width:66px; height:66px; object-fit:contain;" />
      </button>

      <div style="font-size:12.5px; font-weight:700; color:${msgColor}; margin-top:10px; min-height:34px;">
        ${msg}
      </div>

      <button type="button" id="btn-mic-hear" class="fantasy-btn fbtn-blue" style="font-size:12px; margin-top:4px;">
        <img src="assets/ic_audio.png" alt="" style="width:20px; height:20px;" />
        ฟังเสียงตัวอย่าง
      </button>

      <div style="width:100%; margin-top:auto;">
        ${renderWordPager(cat)}
      </div>
    </div>
  `;
}

// ==========================================
// 4. PORTRAIT BATTLE ARENA (ตัวละคร PNG ใสยืนสู้บอสบนพื้นหญ้าจริง!)
// ==========================================

function getBattleWordsPool() {
  const t = state.battle.tier || 's2';
  let cats;
  if (t === 'p5') {
    cats = LESSON_CATEGORIES.filter(c => c.id === 'set_p45_100');
  } else if (t === 's2') {
    cats = LESSON_CATEGORIES.filter(c => c.id === 'set_2syl_100');
  } else {
    cats = LESSON_CATEGORIES.filter(c => c.id !== 'set_2syl_100' && c.id !== 'set_p45_100');
  }
  return cats.flatMap(c => c.words);
}

function initBattle(stage = 1) {
  const stats = getStats();
  const bossIdx = (stage - 1) % RPG_BOSSES.length;
  const bossDef = RPG_BOSSES[bossIdx];
  const bossMax = bossDef.baseHp + (stage - 1) * 55;
  const currentTier = state.battle.tier || 'p5';

  state.battle = {
    stage,
    bossIdx,
    tier: currentTier,
    heroHp: stats.hp,
    heroMaxHp: stats.hp,
    bossHp: bossMax,
    bossMaxHp: bossMax,
    combo: 0,
    target: null,
    choices: [],
    showHint: false,
    locked: false,
    log: `${bossDef.name} ปรากฏตัว! ฟังเสียงแล้วเลือกป้ายคำเพื่อโจมตี!`,
    result: null
  };
  rollBattleQuestion();
  state.screen = 'battle';
  render();
  setTimeout(() => playWordVoice(state.battle.target), 300);
}

function rollBattleQuestion() {
  const pool = getBattleWordsPool();
  const target = pool[Math.floor(Math.random() * pool.length)];
  const others = pool.filter(w => w.id !== target.id).sort(() => Math.random() - 0.5).slice(0, 3);
  state.battle.target = target;
  state.battle.choices = [target, ...others].sort(() => Math.random() - 0.5);
  state.battle.showHint = false;
  state.battle.locked = false;
}

function popDamage(slotId, text, isGold = true) {
  const slot = document.getElementById(slotId);
  if (!slot) return;
  const d = document.createElement('div');
  d.className = `dmg-pop ${isGold ? 'stroke-gold' : 'stroke-text'}`;
  if (!isGold) d.style.color = '#fda4af';
  d.textContent = text;
  slot.appendChild(d);
  setTimeout(() => d.remove(), 880);
}

function answerBattle(pickedId) {
  const b = state.battle;
  if (b.locked || b.result) return;
  b.locked = true;

  const stats = getStats();
  const bossDef = RPG_BOSSES[b.bossIdx];
  const heroImg = document.getElementById('bt-hero-sprite');
  const bossImg = document.getElementById('bt-boss-sprite');

  if (pickedId === b.target.id) {
    b.combo += 1;
    const atkPower = Math.max(stats.atk, stats.mag);
    const dmg = Math.round(atkPower * 0.48 + b.combo * 9 + Math.random() * 7);
    b.bossHp = Math.max(0, b.bossHp - dmg);
    b.log = `โจมตีด้วยคำว่า "${b.target.word}"! สร้างความเสียหาย ${dmg} แต้ม!`;

    stopVoice();
    playSfx('hit');
    setTimeout(() => playSfx('success'), 110);
    if (heroImg) { heroImg.classList.remove('sprite-idle'); heroImg.classList.add('sprite-lunge-right'); }
    if (bossImg) { bossImg.classList.remove('sprite-idle'); bossImg.classList.add('sprite-hit'); }
    popDamage('bt-boss-slot', `-${dmg}!`, true);

    setTimeout(() => {
      if (b.bossHp <= 0) {
        b.result = 'win';
        grantReward(65 + b.stage * 20, 55 + b.stage * 18);
        render();
      } else {
        rollBattleQuestion();
        render();
        setTimeout(() => playWordVoice(state.battle.target), 250);
      }
    }, 650);
  } else {
    b.combo = 0;
    const raw = bossDef.baseAtk + b.stage * 6;
    const dmg = Math.max(8, raw - Math.round(stats.def * 0.14));
    b.heroHp = Math.max(0, b.heroHp - dmg);
    b.log = `เลือกผิด! ${bossDef.name} โจมตีสวนกลับ -${dmg} HP!`;

    playSfx('error');
    if (bossImg) { bossImg.classList.remove('sprite-idle'); bossImg.classList.add('sprite-lunge-left'); }
    if (heroImg) { heroImg.classList.remove('sprite-idle'); heroImg.classList.add('sprite-hit'); }
    popDamage('bt-hero-slot', `-${dmg}`, false);

    setTimeout(() => {
      if (b.heroHp <= 0) {
        b.result = 'lose';
      } else {
        b.locked = false;
      }
      render();
    }, 600);
  }
}

function renderBattleScreen() {
  const b = state.battle;
  const hero = getHero();
  const boss = RPG_BOSSES[b.bossIdx];
  const hPct = Math.round((b.heroHp / b.heroMaxHp) * 100);
  const bPct = Math.round((b.bossHp / b.bossMaxHp) * 100);

  return `
    <div class="scene-bg scene-battle"></div>
    <div class="scene-vignette"></div>

    <div class="battle-field">
      <!-- แถบเลือดด้านบน -->
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:8px 10px 0;">
          <button type="button" class="fantasy-btn fbtn-wood" style="padding:4px 9px; font-size:11px;" data-dock="lobby">
            ถอยทัพ
          </button>
          <span class="stroke-gold" style="font-size:13px;">ด่าน ${b.stage} • ${boss.name}</span>
          <button type="button" id="btn-bt-tier" class="fantasy-btn fbtn-gold" style="padding:4px 9px; font-size:11px;">
            ${b.tier === 'p5' ? 'ป.4–ป.5 (100)' : (b.tier === 's2' ? '2 พยางค์ (100)' : 'พื้นฐาน ป.1–3')}
          </button>
        </div>

        <div class="battle-hp-row">
          <div class="hp-box">
            <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:700;">
              <span class="stroke-gold">${state.player.name}</span>
              <span>${b.heroHp}/${b.heroMaxHp}</span>
            </div>
            <div class="hp-track"><div class="hp-fill-hero" style="width:${hPct}%"></div></div>
          </div>

          <div class="hp-box">
            <div style="display:flex; justify-content:space-between; font-size:11px; font-weight:700;">
              <span style="color:#fda4af;">${boss.name}</span>
              <span>${b.bossHp}/${b.bossMaxHp}</span>
            </div>
            <div class="hp-track"><div class="hp-fill-boss" style="width:${bPct}%"></div></div>
          </div>
        </div>
      </div>

      <!-- ตัวละคร PNG ใส ยืนประจันหน้าบอส PNG ใส บนพื้นหญ้าในฉากจริง -->
      <div class="battle-actors">
        <div id="bt-hero-slot" class="actor-slot">
          <div class="actor-shadow"></div>
          <img id="bt-hero-sprite" class="actor-sprite sprite-idle" src="${hero.standee}" alt="${hero.name}" />
        </div>

        ${b.combo > 1 ? `
          <div style="position:absolute; top:12px; left:50%; transform:translateX(-50%); background:linear-gradient(180deg,#fde047,#d97706); border:2px solid #fff; border-radius:99px; padding:2px 12px; font-size:13px; z-index:20;" class="stroke-text">
            COMBO x${b.combo}!
          </div>
        ` : ''}

        <div id="bt-boss-slot" class="actor-slot">
          <div class="actor-shadow"></div>
          <img id="bt-boss-sprite" class="actor-sprite sprite-idle" src="${boss.image}" alt="${boss.name}" />
        </div>
      </div>

      <!-- แถบรายงานผล & แท่นป้ายคำสั่งโจมตี -->
      <div class="battle-deck">
        <div style="background:rgba(20,10,4,0.75); border:1.5px solid #9a6b2d; border-radius:10px; padding:5px 10px; text-align:center; font-size:11.5px; color:#fde68a; font-weight:700; margin-bottom:8px;">
          ${b.log}
        </div>

        ${b.result === 'win' ? `
          <div style="text-align:center; padding:8px 0;">
            <div class="stroke-gold" style="font-size:20px; margin-bottom:8px;">ปราบ ${boss.name} สำเร็จ!</div>
            <div style="display:flex; justify-content:center; gap:10px;">
              <button type="button" id="btn-bt-next" class="fantasy-btn fbtn-gold" style="font-size:13.5px;">
                ลุยบอสด่าน ${b.stage + 1} ต่อ!
              </button>
              <button type="button" class="fantasy-btn fbtn-green" style="font-size:13.5px;" data-dock="shop">
                ไปร้านสมบัติ
              </button>
            </div>
          </div>
        ` : b.result === 'lose' ? `
          <div style="text-align:center; padding:8px 0;">
            <div class="stroke-text" style="font-size:18px; color:#fda4af; margin-bottom:8px;">พลังชีวิตหมดแล้ว ไปอัปเกรดอาวุธกันเถอะ!</div>
            <div style="display:flex; justify-content:center; gap:10px;">
              <button type="button" id="btn-bt-retry" class="fantasy-btn fbtn-crimson" style="font-size:13.5px;">สู้ใหม่อีกครั้ง</button>
              <button type="button" class="fantasy-btn fbtn-wood" style="font-size:13.5px;" data-dock="bag">ดูอุปกรณ์</button>
            </div>
          </div>
        ` : `
          <div style="display:flex; justify-content:center; align-items:center; gap:8px; margin-bottom:8px;">
            <button type="button" id="btn-bt-hear" class="fantasy-btn fbtn-blue" style="font-size:13px; padding:6px 14px;">
              <img src="assets/ic_audio.png" alt="" style="width:22px; height:22px;" />
              ฟังเสียงคำโจมตี
            </button>
            ${b.showHint ? `
              <span style="background:#fef08a; color:#713f12; border:1.5px solid #ca8a04; border-radius:10px; padding:4px 10px; font-size:13.5px; font-weight:700;">
                อ่านว่า: ${b.target.reading}
              </span>
            ` : `
              <button type="button" id="btn-bt-hint" class="fantasy-btn fbtn-gold" style="font-size:12px; padding:6px 10px;">
                ดูคำอ่าน
              </button>
            `}
          </div>

          <div class="word-plaque-grid">
            ${b.choices.map(c => `
              <button type="button" class="word-plaque" style="padding:9px 6px;"
                data-bt-pick="${c.id}" ${b.locked ? 'disabled' : ''}>
                ${c.word}
              </button>
            `).join('')}
          </div>
        `}
      </div>
    </div>

    ${renderBottomDock()}
  `;
}

// ==========================================
// 5. หน้าตัวละคร & สวมใส่อุปกรณ์ (Bag) และ ร้านสมบัติ (Shop)
// ==========================================

function renderBagWindow() {
  const hero = getHero();
  const s = getStats();
  const slotNames = { weapon: 'อาวุธ', armor: 'เกราะ', shield: 'โล่', hat: 'หมวก' };

  const renderEqSlot = (slot) => {
    const it = getItem(state.player.equipped[slot]);
    return `
      <div class="eq-slot-box" title="${it ? it.name : slotNames[slot]}">
        ${it ? `<img src="${it.img}" alt="${it.name}" />` : `<span style="font-size:10px; color:#c49245;">${slotNames[slot]}</span>`}
      </div>
    `;
  };

  const ownedList = RPG_ITEMS.filter(i => state.player.ownedItems.includes(i.id));

  return `
    <div class="scene-bg scene-lobby"></div>
    <div class="scene-vignette" style="background:rgba(18,9,4,0.68);"></div>

    ${renderTopHud()}

    <div class="overlay-stage">
      <div class="wood-window">
        <div class="window-header">
          <div style="display:flex; align-items:center; gap:7px;">
            <img src="assets/ic_bag.png" alt="" style="width:26px; height:26px;" />
            <span class="stroke-gold" style="font-size:15.5px;">ตัวละคร & อุปกรณ์สวมใส่</span>
          </div>
          <button type="button" id="btn-auto-eq" class="fantasy-btn fbtn-green" style="padding:4px 10px; font-size:11px;">
            ใส่ดีที่สุด
          </button>
        </div>

        <!-- แท่นโชว์ตัวละคร PNG ใส + ช่องอุปกรณ์ 4 ช่อง -->
        <div class="equip-showcase">
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${renderEqSlot('weapon')}
            ${renderEqSlot('armor')}
          </div>

          <div style="flex:1; display:flex; flex-direction:column; align-items:center;">
            <img src="${hero.standee}" alt="${hero.name}" style="height:135px; width:auto; object-fit:contain; filter:drop-shadow(0 5px 10px rgba(0,0,0,0.5));" />
            <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:5px; width:100%; margin-top:4px; text-align:center; font-size:10.5px; font-weight:700;">
              <span style="background:#14532d; border-radius:6px; padding:2px;">HP ${s.hp}</span>
              <span style="background:#7f1d1d; border-radius:6px; padding:2px;">ATK ${s.atk}</span>
              <span style="background:#1e3a8a; border-radius:6px; padding:2px;">DEF ${s.def}</span>
              <span style="background:#581c87; border-radius:6px; padding:2px;">MAG ${s.mag}</span>
            </div>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            ${renderEqSlot('shield')}
            ${renderEqSlot('hat')}
          </div>
        </div>

        <!-- กระเป๋าไอเทมที่มีอยู่ -->
        <div class="parchment-scroll" style="padding:9px;">
          <div style="font-size:12px; font-weight:700; color:#5c3d1e; margin-bottom:6px;">
            อุปกรณ์ในกระเป๋า (${ownedList.length} ชิ้น) — แตะเพื่อสวมใส่
          </div>
          <div class="item-grid">
            ${ownedList.map(it => {
              const eq = state.player.equipped[it.slot] === it.id;
              const st = Object.entries(it.stats).map(([k, v]) => `${k.toUpperCase()}+${v}`).join(' ');
              return `
                <button type="button" class="item-card r-${it.rarity} ${eq ? 'equipped' : ''}" data-equip-id="${it.id}">
                  <img class="item-pic" src="${it.img}" alt="${it.name}" />
                  <div style="font-size:11px; font-weight:700; color:#2c1a0e; line-height:1.15;">${it.name}</div>
                  <div style="font-size:9.5px; font-weight:700; color:#1d4ed8;">${st}</div>
                  <span style="font-size:9.5px; font-weight:700; padding:1px 7px; border-radius:99px; background:${eq ? '#16a34a' : '#d97706'}; color:#fff;">
                    ${eq ? 'ใส่อยู่' : 'สวมใส่'}
                  </span>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>

    ${renderBottomDock()}
  `;
}

function renderShopWindow() {
  return `
    <div class="scene-bg scene-lobby"></div>
    <div class="scene-vignette" style="background:rgba(18,9,4,0.68);"></div>

    ${renderTopHud()}

    <div class="overlay-stage">
      <div class="wood-window">
        <div class="window-header">
          <div style="display:flex; align-items:center; gap:7px;">
            <img src="assets/ic_shop.png" alt="" style="width:28px; height:28px;" />
            <span class="stroke-gold" style="font-size:15.5px;">ร้านสมบัติกิลด์นักอ่าน</span>
          </div>
          <span class="stroke-text" style="font-size:11.5px;">ใช้เหรียญจากการอ่านปลดล็อก!</span>
        </div>

        <div class="parchment-scroll" style="padding:9px;">
          <div class="item-grid">
            ${RPG_ITEMS.map(it => {
              const owned = state.player.ownedItems.includes(it.id);
              const eq = state.player.equipped[it.slot] === it.id;
              const st = Object.entries(it.stats).map(([k, v]) => `${k.toUpperCase()}+${v}`).join(' ');
              return `
                <button type="button" class="item-card r-${it.rarity} ${eq ? 'equipped' : ''}" data-buy-id="${it.id}">
                  <img class="item-pic" src="${it.img}" alt="${it.name}" />
                  <div style="font-size:11px; font-weight:700; color:#2c1a0e; line-height:1.15;">${it.name}</div>
                  <div style="font-size:9.5px; font-weight:700; color:#1d4ed8;">${st}</div>
                  ${owned ? `
                    <span style="font-size:9.5px; font-weight:700; padding:1px 7px; border-radius:99px; background:#16a34a; color:#fff;">
                      ${eq ? 'ใส่อยู่' : 'มีแล้ว'}
                    </span>
                  ` : `
                    <span style="display:inline-flex; align-items:center; gap:3px; font-size:10.5px; font-weight:800; padding:1px 7px; border-radius:99px; background:#451a03; color:#fde047;">
                      <img src="assets/ic_coin.png" alt="" style="width:13px; height:13px;" />
                      ${it.price}
                    </span>
                  `}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    </div>

    ${renderBottomDock()}
  `;
}

// ==========================================
// EVENT BINDINGS
// ==========================================

function bindEvents() {
  // เลือกอาชีพหน้า Setup
  document.querySelectorAll('[data-pick-hero]').forEach(b => {
    b.addEventListener('click', () => {
      playSfx('click');
      state.setupPick = b.getAttribute('data-pick-hero');
      render();
    });
  });

  const confirmHero = document.getElementById('btn-confirm-hero');
  if (confirmHero) {
    confirmHero.addEventListener('click', () => {
      const inp = document.getElementById('inp-hero-name');
      const name = (inp ? inp.value.trim() : '') || 'นักอ่านผู้กล้า';
      state.player.name = name;
      state.player.heroId = state.setupPick;
      state.player.created = true;
      state.speechText = getHero().quote;
      saveGame();
      playSfx('levelup');
      state.screen = 'lobby';
      render();
      showToast(`ยินดีต้อนรับ "${name}" สู่กิลด์นักอ่าน!`);
    });
  }

  // แท่นเมนูไม้ 5 ปุ่มด้านล่าง
  document.querySelectorAll('[data-dock]').forEach(b => {
    b.addEventListener('click', () => {
      playSfx('click');
      const dest = b.getAttribute('data-dock');
      if (dest === 'battle') {
        initBattle(state.battle.stage || 1);
      } else {
        state.screen = dest;
        render();
      }
    });
  });

  document.querySelectorAll('[data-go-screen]').forEach(b => {
    b.addEventListener('click', () => {
      playSfx('click');
      state.screen = b.getAttribute('data-go-screen');
      render();
    });
  });

  // ปุ่มในหน้า Lobby
  const speedBtn = document.getElementById('btn-toggle-speed');
  if (speedBtn) {
    speedBtn.addEventListener('click', () => {
      playSfx('click');
      state.slowMode = !state.slowMode;
      render();
      showToast(state.slowMode ? 'ปรับเป็นเสียงอ่านช้าชัดแล้ว' : 'ปรับเป็นความเร็วเสียงปกติ');
    });
  }

  const switchClassBtn = document.getElementById('btn-switch-class');
  if (switchClassBtn) {
    switchClassBtn.addEventListener('click', () => {
      playSfx('click');
      state.setupPick = state.player.heroId;
      state.screen = 'setup';
      render();
    });
  }

  const quickAlpha = document.getElementById('btn-quick-alpha');
  if (quickAlpha) {
    quickAlpha.addEventListener('click', () => {
      playSfx('click');
      state.categoryId = 'alphabet';
      state.mode = 'alphabet';
      state.wordIndex = 0;
      state.screen = 'lesson';
      render();
    });
  }

  const dailyBtn = document.getElementById('btn-daily-gift');
  if (dailyBtn) {
    dailyBtn.addEventListener('click', () => {
      if (state.dailyClaimed) {
        showToast('รับสมบัติโบนัสของรอบนี้ไปแล้ว ลุยด่านอ่านคำต่อเลย!');
        return;
      }
      state.dailyClaimed = true;
      state.player.coins += 50;
      state.player.gems += 2;
      saveGame();
      playSfx('levelup');
      render();
      showToast('รับหีบโบนัสกิลด์ +50 เหรียญทอง +2 เพชร!');
    });
  }

  const standee = document.getElementById('lobby-hero-standee');
  if (standee) {
    standee.addEventListener('click', () => {
      state.speechText = getHero().quote;
      state.showSpeech = true;
      playHeroVoice(state.player.heroId, state.speechText);
      render();
    });
  }

  const bannerQuest = document.getElementById('btn-banner-quest');
  if (bannerQuest) {
    bannerQuest.addEventListener('click', () => {
      playSfx('click');
      state.screen = 'quests';
      render();
    });
  }

  // เลือกหมวดคัมภีร์
  document.querySelectorAll('[data-open-cat]').forEach(b => {
    b.addEventListener('click', () => {
      playSfx('click');
      state.categoryId = b.getAttribute('data-open-cat');
      const cat = getCat();
      state.mode = cat.hasAlphabetBoard ? 'alphabet' : 'spell';
      state.wordIndex = 0;
      state.mic = { listening: false, heardText: '', status: 'idle' };
      setupQuiz();
      state.screen = 'lesson';
      render();
    });
  });

  const backCats = document.getElementById('btn-back-cats');
  if (backCats) {
    backCats.addEventListener('click', () => {
      playSfx('click');
      state.screen = 'quests';
      render();
    });
  }

  // สลับแท็บโหมดในคัมภีร์
  document.querySelectorAll('[data-lesson-mode]').forEach(b => {
    b.addEventListener('click', () => {
      playSfx('click');
      state.mode = b.getAttribute('data-lesson-mode');
      state.mic = { listening: false, heardText: '', status: 'idle' };
      if (state.mode === 'quiz') setupQuiz();
      render();
      if (state.mode === 'quiz') setTimeout(() => playWordVoice(state.quiz.target), 250);
    });
  });

  // กระดาน ก-ฮ (เล่นไฟล์เสียง Neural MP3 คุณภาพสูง)
  document.querySelectorAll('[data-alpha-idx]').forEach(b => {
    b.addEventListener('click', () => {
      const idx = Number(b.getAttribute('data-alpha-idx'));
      const item = THAI_ALPHABET[idx];
      if (!item) return;
      document.querySelectorAll('.alpha-cell').forEach(c => c.classList.remove('active'));
      b.classList.add('active');
      const ban = document.getElementById('alpha-banner');
      if (ban) ban.textContent = `${item.name} — ออกเสียง "${item.sound}" (อักษร${item.group})`;
      playAlphaVoice(idx, item);
    });
  });

  // สะกดคำ (Neural MP3 ทั้งคำ + แจกลูกสะกดคำ + แยกส่วนอัญมณี)
  const spkWord = document.getElementById('btn-speak-word');
  if (spkWord) spkWord.addEventListener('click', () => playWordVoice(getWord()));
  const hearNorm = document.getElementById('btn-hear-normal');
  if (hearNorm) hearNorm.addEventListener('click', () => playWordVoice(getWord()));
  const hearSlow = document.getElementById('btn-hear-slow');
  if (hearSlow) hearSlow.addEventListener('click', () => playSpellVoice(getWord()));

  document.querySelectorAll('[data-word-voice]').forEach(b => {
    b.addEventListener('click', () => {
      playSfx('click');
      playWordVoice(getWord());
    });
  });

  document.querySelectorAll('[data-spell-voice]').forEach(b => {
    b.addEventListener('click', () => {
      playSfx('click');
      playSpellVoice(getWord());
    });
  });

  document.querySelectorAll('[data-voice-key]').forEach(b => {
    b.addEventListener('click', () => {
      playSfx('click');
      playPartVoice(b.getAttribute('data-voice-key'), b.getAttribute('data-fallback') || '');
    });
  });

  // Quiz
  const qHear = document.getElementById('btn-quiz-hear');
  if (qHear) qHear.addEventListener('click', () => playWordVoice(state.quiz.target));
  const qHint = document.getElementById('btn-quiz-hint');
  if (qHint) qHint.addEventListener('click', () => { state.quiz.showHint = true; render(); });

  document.querySelectorAll('[data-quiz-pick]').forEach(b => {
    b.addEventListener('click', () => {
      if (state.quiz.answered) return;
      const id = b.getAttribute('data-quiz-pick');
      if (id === state.quiz.target.id) {
        state.quiz.answered = true;
        playSfx('success');
        grantReward(22, 18, state.quiz.target.id);
        playWordVoice(state.quiz.target);
        render();
      } else {
        playSfx('error');
        b.classList.add('wrong');
        setTimeout(() => b.classList.remove('wrong'), 400);
      }
    });
  });

  const qNext = document.getElementById('btn-quiz-next');
  if (qNext) qNext.addEventListener('click', () => stepWord(1, true));

  // Mic
  const micOrb = document.getElementById('btn-mic-orb');
  if (micOrb) micOrb.addEventListener('click', startMic);
  const micHear = document.getElementById('btn-mic-hear');
  if (micHear) micHear.addEventListener('click', () => playWordVoice(getWord()));

  // เลื่อนคำก่อนหน้า/สุ่มคำ/ถัดไป
  const prevW = document.getElementById('btn-prev-w');
  if (prevW) prevW.addEventListener('click', () => stepWord(-1, state.mode === 'quiz'));
  const randW = document.getElementById('btn-rand-w');
  if (randW) {
    randW.addEventListener('click', () => {
      playSfx('click');
      const cat = getCat();
      state.wordIndex = Math.floor(Math.random() * cat.words.length);
      state.mic = { listening: false, heardText: '', status: 'idle' };
      if (state.mode === 'quiz') setupQuiz();
      render();
      if (state.mode === 'quiz') setTimeout(() => playWordVoice(state.quiz.target), 250);
    });
  }
  const nextW = document.getElementById('btn-next-w');
  if (nextW) nextW.addEventListener('click', () => stepWord(1, state.mode === 'quiz'));

  // Battle
  const btHear = document.getElementById('btn-bt-hear');
  if (btHear) btHear.addEventListener('click', () => playWordVoice(state.battle.target));
  const btTier = document.getElementById('btn-bt-tier');
  if (btTier) {
    btTier.addEventListener('click', () => {
      playSfx('click');
      const order = ['s2', 'p5', 'p13'];
      const cur = order.indexOf(state.battle.tier);
      state.battle.tier = order[(cur + 1) % order.length];
      rollBattleQuestion();
      render();
      const label = state.battle.tier === 'p5' ? 'ป.4–ป.5 (100 คำ)' : (state.battle.tier === 's2' ? '2 พยางค์พื้นฐาน (100 คำ)' : 'พื้นฐาน ป.1–ป.3');
      showToast(`สลับเป็นชุด: ${label}`);
      setTimeout(() => playWordVoice(state.battle.target), 250);
    });
  }
  const btHint = document.getElementById('btn-bt-hint');
  if (btHint) btHint.addEventListener('click', () => { state.battle.showHint = true; render(); });
  document.querySelectorAll('[data-bt-pick]').forEach(b => {
    b.addEventListener('click', () => answerBattle(b.getAttribute('data-bt-pick')));
  });
  const btNext = document.getElementById('btn-bt-next');
  if (btNext) btNext.addEventListener('click', () => initBattle(state.battle.stage + 1));
  const btRetry = document.getElementById('btn-bt-retry');
  if (btRetry) btRetry.addEventListener('click', () => initBattle(state.battle.stage));

  // Bag & Shop
  document.querySelectorAll('[data-equip-id]').forEach(b => {
    b.addEventListener('click', () => {
      const it = getItem(b.getAttribute('data-equip-id'));
      if (!it) return;
      state.player.equipped[it.slot] = it.id;
      saveGame();
      playSfx('success');
      render();
      showToast(`สวมใส่ "${it.name}" เรียบร้อย!`);
    });
  });

  const autoEq = document.getElementById('btn-auto-eq');
  if (autoEq) {
    autoEq.addEventListener('click', () => {
      ['weapon', 'armor', 'shield', 'hat'].forEach(slot => {
        const list = RPG_ITEMS.filter(i => i.slot === slot && state.player.ownedItems.includes(i.id));
        if (list.length) {
          list.sort((a, b) =>
            Object.values(b.stats).reduce((x, y) => x + y, 0) -
            Object.values(a.stats).reduce((x, y) => x + y, 0)
          );
          state.player.equipped[slot] = list[0].id;
        }
      });
      saveGame();
      playSfx('levelup');
      render();
      showToast('สวมใส่อุปกรณ์พลังสูงสุดทั้งหมดแล้ว!');
    });
  }

  document.querySelectorAll('[data-buy-id]').forEach(b => {
    b.addEventListener('click', () => {
      const it = getItem(b.getAttribute('data-buy-id'));
      if (!it) return;
      if (state.player.ownedItems.includes(it.id)) {
        state.player.equipped[it.slot] = it.id;
        saveGame();
        playSfx('click');
        render();
        showToast(`สวมใส่ "${it.name}" แล้ว!`);
      } else if (state.player.coins >= it.price) {
        state.player.coins -= it.price;
        state.player.ownedItems.push(it.id);
        state.player.equipped[it.slot] = it.id;
        saveGame();
        playSfx('levelup');
        render();
        showToast(`ซื้อและสวมใส่ "${it.name}" สำเร็จ!`);
      } else {
        playSfx('error');
        showToast(`เหรียญทองยังไม่พอ (ขาดอีก ${it.price - state.player.coins} เหรียญ)`);
      }
    });
  });
}

function stepWord(delta, autoSpeak) {
  playSfx('click');
  const cat = getCat();
  state.wordIndex = (state.wordIndex + delta + cat.words.length) % cat.words.length;
  state.mic = { listening: false, heardText: '', status: 'idle' };
  if (state.mode === 'quiz') setupQuiz();
  render();
  if (autoSpeak) setTimeout(() => playWordVoice(state.quiz.target), 250);
}

// เริ่มเกม
loadGame();
render();
