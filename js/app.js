// ============================================================
// SOLO LEVELING SYSTEM — CORE ENGINE
// ============================================================

// ---- STATE ----
let state = {
  level: 1, xp: 0, xpToNext: 100,
  hp: 1000, maxHp: 1000,
  mp: 500, maxMp: 500,
  gold: 0, statPoints: 0, totalAllocated: 0,
  stats: { BODY: 10, CODE: 10, MIND: 10, GRIT: 10, SOCIAL: 10, AURA: 10 },
  skills: JSON.parse(JSON.stringify(STARTING_SKILLS)),
  inventory: JSON.parse(JSON.stringify(STARTING_INVENTORY)),
  equipped: { weapon: null, armor: null, ring: null, necklace: null },
  quests: JSON.parse(JSON.stringify(QUESTS_DATA)),
  missions: JSON.parse(JSON.stringify(MISSIONS_DATA)),
  achievements: JSON.parse(JSON.stringify(ACHIEVEMENTS_DATA)),
  tabsVisited: new Set(['status']),
  trainingCount: 0,
  questGoldEarned: 0,
  equipCount: 0,
  currentShopCategory: 'skills',
  currentQuestFilter: 'all'
};

// ---- PERSISTENCE ----
function saveState() {
  const toSave = { ...state, tabsVisited: [...state.tabsVisited] };
  localStorage.setItem('slSystem', JSON.stringify(toSave));
}
function loadState() {
  try {
    const raw = localStorage.getItem('slSystem');
    if (!raw) return;
    const saved = JSON.parse(raw);
    saved.tabsVisited = new Set(saved.tabsVisited || []);
    Object.assign(state, saved);
  } catch (e) { console.warn('State load error', e); }
}

// ---- INITIALIZATION ----
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  bootSequence();
});

function bootSequence() {
  const bar = document.getElementById('boot-bar');
  const txt = document.getElementById('boot-text');
  const msgs = ['INITIALIZING...', 'SCANNING YOUR POTENTIAL...', 'LOADING LIFE QUESTS...', 'AWAKENING PLAYER...', 'SYSTEM READY. BEGIN YOUR RISE.'];
  let i = 0;
  const iv = setInterval(() => {
    bar.style.width = ((i + 1) / msgs.length * 100) + '%';
    txt.textContent = msgs[i];
    i++;
    if (i >= msgs.length) {
      clearInterval(iv);
      setTimeout(() => {
        document.getElementById('boot-screen').classList.add('hidden');
        document.getElementById('app').classList.remove('hidden');
        renderAll();
        startMissionTimer();
        checkAchievements();
      }, 600);
    }
  }, 400);
}

// ---- NAVIGATION ----
function navigate(page, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  if (btn) btn.classList.add('active');

  state.tabsVisited.add(page);
  if (page === 'quests') renderQuests();
  if (page === 'inventory') renderInventory();
  if (page === 'missions') { checkMissionTabsVisited(); renderMissions(); }
  if (page === 'shop') renderShop();
  saveState();
}

// ---- XP & LEVEL UP ----
function gainXP(amount) {
  state.xp += amount;
  state.trainingCount++;
  // advance daily training quest
  updateQuestProgress('q6', 1);
  checkMissionTraining();
  while (state.xp >= state.xpToNext) {
    state.xp -= state.xpToNext;
    levelUp();
  }
  renderStatus();
  saveState();
}

function levelUp() {
  state.level++;
  state.statPoints += 5;
  state.xpToNext = Math.floor(100 * Math.pow(1.15, state.level - 1));
  state.maxHp = 1000 + (state.stats.GRIT * state.level * 10);
  state.maxMp = 500 + (state.stats.MIND * state.level * 5);
  state.hp = state.maxHp;
  state.mp = state.maxMp;
  updateRank();
  showLevelUpOverlay();
  checkAchievements();
}

function showLevelUpOverlay() {
  const ov = document.getElementById('levelup-overlay');
  document.getElementById('levelup-num').textContent = 'LV. ' + state.level;
  document.getElementById('levelup-pts').textContent = state.statPoints;
  ov.classList.remove('hidden');
  playTone(880, 0.3, 'square');
  setTimeout(() => playTone(1100, 0.3, 'square'), 150);
  setTimeout(() => playTone(1320, 0.5, 'square'), 300);
}

window.closeLevelUp = function() {
  document.getElementById('levelup-overlay').classList.add('hidden');
  renderStatus();
};

// ---- STATS ----
window.allocateStat = function(stat) {
  if (state.statPoints <= 0) { showNotif('❌ No stat points available!'); return; }
  state.stats[stat]++;
  state.statPoints--;
  state.totalAllocated++;
  checkMissionStatAlloc();
  playTone(660, 0.1, 'sine');
  renderStatus();
  saveState();
  checkAchievements();
};

// ---- RANK ----
function updateRank() {
  let rank = RANK_THRESHOLDS[0];
  for (const r of RANK_THRESHOLDS) {
    if (state.level >= r.level) rank = r;
  }
  document.getElementById('rank-badge').textContent = rank.rank;
  document.getElementById('player-title').textContent = rank.title;
  document.getElementById('rank-badge').className = 'player-rank-badge rank-' + rank.rank.toLowerCase().replace('ss', 's');
}

// ---- RENDER STATUS ----
function renderStatus() {
  document.getElementById('player-level-display').textContent = state.level;
  document.getElementById('xp-text').textContent = state.xp + ' / ' + state.xpToNext;
  const xpPct = (state.xp / state.xpToNext * 100).toFixed(1);
  document.getElementById('xp-bar').style.width = xpPct + '%';
  document.getElementById('hp-bar').style.width = (state.hp / state.maxHp * 100) + '%';
  document.getElementById('hp-val').textContent = state.hp + '/' + state.maxHp;
  document.getElementById('mp-bar').style.width = (state.mp / state.maxMp * 100) + '%';
  document.getElementById('mp-val').textContent = state.mp + '/' + state.maxMp;
  document.getElementById('header-gold').textContent = state.gold;
  document.getElementById('shop-gold').textContent = state.gold;

  ['BODY', 'CODE', 'MIND', 'GRIT', 'SOCIAL', 'AURA'].forEach(s => {
    document.getElementById('val-' + s).textContent = state.stats[s];
  });

  const hasPts = state.statPoints > 0;
  document.getElementById('stat-banner').style.display = hasPts ? 'flex' : 'none';
  document.getElementById('banner-pts').textContent = state.statPoints;
  document.querySelectorAll('.stat-plus').forEach(b => {
    b.classList.toggle('available', hasPts);
  });

  updateRank();
  renderSkills();
  updateQuestBadge();
}

function renderSkills() {
  const list = document.getElementById('skills-list');
  if (!list) return;
  list.innerHTML = state.skills.map(sk => `
    <div class="skill-card rarity-${sk.rarity}">
      <span class="skill-icon">${sk.icon}</span>
      <div class="skill-info">
        <div class="skill-name">${sk.name}</div>
        <div class="skill-desc">${sk.desc}</div>
        <div class="skill-type ${sk.type}">${sk.type.toUpperCase()}</div>
      </div>
    </div>
  `).join('');
}

// ---- QUESTS ----
function renderQuests() {
  const list = document.getElementById('quest-list');
  const filter = state.currentQuestFilter;
  const filtered = state.quests.filter(q => filter === 'all' || q.type === filter);
  list.innerHTML = filtered.map(q => questCard(q)).join('');
  updateQuestBadge();
}

function questCard(q) {
  const cls = `quest-card qt-${q.type} qs-${q.status}`;
  const progress = q.total > 1 ? `<div class="quest-progress-bar"><div style="width:${(q.progress/q.total)*100}%"></div></div>` : '';
  const btn = q.status === 'active'
    ? `<button class="quest-btn" onclick="advanceQuest('${q.id}')">ADVANCE</button>`
    : q.status === 'completed'
    ? `<span class="quest-done">✅ COMPLETED</span>`
    : `<span class="quest-locked">🔒 LOCKED</span>`;
  return `
    <div class="${cls}">
      <div class="quest-type-badge">${q.type.toUpperCase()}</div>
      <div class="quest-title">${q.title}</div>
      <div class="quest-desc">${q.desc}</div>
      <div class="quest-obj"><strong>Objectives:</strong> ${q.objectives.join(', ')}</div>
      ${progress}
      <div class="quest-rewards">
        XP: +${q.xpReward} | Gold: +${q.goldReward}${q.itemReward ? ' | Item: ' + q.itemReward : ''}
      </div>
      ${btn}
    </div>
  `;
}

window.filterQuests = function(type, btn) {
  state.currentQuestFilter = type;
  document.querySelectorAll('.qtab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderQuests();
};

window.advanceQuest = function(id) {
  const q = state.quests.find(x => x.id === id);
  if (!q || q.status !== 'active') return;
  q.progress = Math.min(q.progress + 1, q.total);
  if (q.progress >= q.total) {
    q.status = 'completed';
    gainXP(q.xpReward);
    state.gold += q.goldReward;
    state.questGoldEarned += q.goldReward;
    if (q.itemReward) addInventoryItem(q.itemReward);
    checkMissionGold();
    showNotif(`✅ Quest Complete: ${q.title} | +${q.xpReward} XP | +${q.goldReward} Gold`);
    // unlock next quests
    if (id === 'q1') { const q2 = state.quests.find(x => x.id === 'q2'); if (q2) q2.status = 'active'; }
    saveState();
    checkAchievements();
  } else {
    showNotif(`📜 Quest progressed: ${q.progress}/${q.total}`);
  }
  renderQuests();
};

function updateQuestProgress(id, amount) {
  const q = state.quests.find(x => x.id === id);
  if (!q || q.status !== 'active') return;
  q.progress = Math.min(q.progress + amount, q.total);
}

function updateQuestBadge() {
  const active = state.quests.filter(q => q.status === 'active').length;
  const badge = document.getElementById('quest-badge');
  if (badge) { badge.textContent = active; badge.style.display = active > 0 ? 'block' : 'none'; }
}

// ---- INVENTORY ----
function renderInventory() {
  const grid = document.getElementById('inv-grid');
  const items = state.inventory;
  document.getElementById('inv-count').textContent = items.length + ' / 30 SLOTS';
  let totalPower = 0;
  Object.values(state.equipped).forEach(it => { if (it && it.power) totalPower += it.power; });
  document.getElementById('inv-power-val').textContent = totalPower;

  // Equipped slots
  const slots = ['weapon', 'armor', 'ring', 'necklace'];
  slots.forEach(slot => {
    const el = document.getElementById('equipped-' + slot);
    el.textContent = state.equipped[slot] ? state.equipped[slot].icon + ' ' + state.equipped[slot].name : '—';
  });

  grid.innerHTML = items.map((item, i) => `
    <div class="inv-item rarity-${item.rarity}" onclick="showItemDetail(${i})">
      <span class="inv-icon">${item.icon}</span>
      <span class="inv-name">${item.name}</span>
      ${item.qty ? `<span class="inv-qty">x${item.qty}</span>` : ''}
    </div>
  `).join('');
}

window.showItemDetail = function(index) {
  const item = state.inventory[index];
  if (!item) return;
  const detail = document.getElementById('item-detail');
  const canEquip = ['weapon', 'armor', 'ring', 'necklace'].includes(item.type);
  const canUse = item.type === 'potion';
  detail.innerHTML = `
    <div class="item-detail-header">
      <span class="item-detail-icon">${item.icon}</span>
      <div>
        <div class="item-detail-name rarity-text-${item.rarity}">${item.name}</div>
        <div class="item-detail-rarity">${item.rarity.toUpperCase()}</div>
      </div>
    </div>
    <div class="item-detail-desc">${item.desc}</div>
    ${item.power ? `<div class="item-detail-stat">POWER: +${item.power}</div>` : ''}
    <div class="item-detail-actions">
      ${canEquip ? `<button class="quest-btn" onclick="equipItem(${index})">EQUIP</button>` : ''}
      ${canUse ? `<button class="quest-btn" onclick="usePotion(${index})">USE</button>` : ''}
      <button class="quest-btn" style="background:rgba(255,0,0,0.15)" onclick="closeItemDetail()">CLOSE</button>
    </div>
  `;
  detail.classList.remove('hidden');
};

window.equipItem = function(index) {
  const item = state.inventory[index];
  if (!item) return;
  const itemType = item.type;
  if (!['weapon', 'armor', 'ring', 'necklace'].includes(itemType)) return;
  if (state.equipped[itemType]) state.inventory.push(state.equipped[itemType]);
  state.equipped[itemType] = item;
  state.inventory.splice(index, 1);
  state.equipCount++;
  checkMissionEquip();
  closeItemDetail();
  renderInventory();
  saveState();
  showNotif(`⚔️ Equipped: ${item.name}`);
};

window.usePotion = function(index) {
  const item = state.inventory[index];
  if (!item || item.type !== 'potion') return;
  if (item.hp) {
    state.hp = Math.min(state.hp + item.hp, state.maxHp);
    showNotif(`🧪 Used ${item.name}: +${item.hp} HP`);
  }
  if (item.mp) {
    state.mp = Math.min(state.mp + item.mp, state.maxMp);
    showNotif(`💧 Used ${item.name}: +${item.mp} MP`);
  }
  if (item.statBoost) {
    if (item.statBoost.stat === 'ALL') {
      ['STR','AGI','VIT','INT','PER','LUCK'].forEach(s => state.stats[s] += item.statBoost.amount);
    } else {
      state.stats[item.statBoost.stat] += item.statBoost.amount;
    }
    showNotif(`⚗️ Used ${item.name}: Stats boosted!`);
  }
  if (item.qty && item.qty > 1) {
    item.qty--;
  } else {
    state.inventory.splice(index, 1);
  }
  closeItemDetail();
  renderInventory();
  renderStatus();
  saveState();
};

window.closeItemDetail = function() {
  document.getElementById('item-detail').classList.add('hidden');
};

function addInventoryItem(name) {
  const shopItem = [...SHOP_DATA.items, ...SHOP_DATA.potions].find(i => i.name === name);
  if (shopItem) {
    state.inventory.push({ ...shopItem });
  } else {
    state.inventory.push({ id: 'loot_' + Date.now(), name, icon: '📦', type: 'misc', rarity: 'common', desc: 'Quest reward item.' });
  }
}

// ---- SHOP ----
function renderShop() {
  const list = document.getElementById('shop-list');
  const cat = state.currentShopCategory;
  const items = SHOP_DATA[cat] || [];
  const owned = new Set([...state.skills.map(s => s.id), ...state.inventory.map(i => i.id)]);
  list.innerHTML = items.map(item => {
    const isOwned = owned.has(item.id);
    return `
      <div class="shop-card rarity-${item.rarity}">
        <div class="shop-card-header">
          <span class="shop-icon">${item.icon}</span>
          <div class="shop-info">
            <div class="shop-name">${item.name}</div>
            <div class="shop-rarity">${item.rarity.toUpperCase()}</div>
          </div>
          <div class="shop-cost">💰 ${item.cost}</div>
        </div>
        <div class="shop-desc">${item.desc}</div>
        ${isOwned
          ? `<button class="quest-btn" disabled style="opacity:0.4">OWNED</button>`
          : `<button class="quest-btn" onclick="buyItem('${cat}','${item.id}')">${state.gold >= item.cost ? 'BUY' : '❌ NO GOLD'}</button>`
        }
      </div>
    `;
  }).join('');
  document.getElementById('shop-gold').textContent = state.gold;
}

window.filterShop = function(cat, btn) {
  state.currentShopCategory = cat;
  document.querySelectorAll('.shop-tabs .qtab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderShop();
};

window.buyItem = function(cat, id) {
  const items = SHOP_DATA[cat] || [];
  const item = items.find(i => i.id === id);
  if (!item) return;
  if (state.gold < item.cost) { showNotif('❌ Not enough gold!'); return; }
  state.gold -= item.cost;
  if (cat === 'skills') {
    state.skills.push({ ...item });
    showNotif(`✅ Learned: ${item.name}`);
  } else {
    state.inventory.push({ ...item });
    showNotif(`✅ Purchased: ${item.name}`);
  }
  renderShop();
  renderStatus();
  renderInventory();
  saveState();
  playTone(440, 0.2, 'sine');
};

// ---- MISSIONS ----
function renderMissions() {
  const list = document.getElementById('mission-list');
  list.innerHTML = state.missions.map((m, i) => `
    <div class="mission-card ${m.progress >= m.target ? 'mission-done' : ''}">
      <div class="mission-icon">${m.icon}</div>
      <div class="mission-info">
        <div class="mission-title">${m.title}</div>
        <div class="mission-desc">${m.desc}</div>
        <div class="mission-bar-wrap">
          <div class="mission-bar" style="width:${Math.min(m.progress/m.target*100,100)}%"></div>
        </div>
        <div class="mission-prog">${m.progress}/${m.target}</div>
      </div>
      <div class="mission-reward">
        ${m.progress >= m.target
          ? `<button class="quest-btn claim-btn" onclick="claimMission(${i})">CLAIM</button>`
          : `<span class="mission-rew-text">+${m.reward.xp}XP<br>+${m.reward.gold}G</span>`
        }
      </div>
    </div>
  `).join('');

  const achList = document.getElementById('achievement-list');
  achList.innerHTML = state.achievements.map(a => `
    <div class="achievement-card ${a.unlocked ? 'ach-unlocked' : 'ach-locked'}">
      <span class="ach-icon">${a.icon}</span>
      <div class="ach-info">
        <div class="ach-title">${a.title}</div>
        <div class="ach-desc">${a.desc}</div>
      </div>
      <span class="ach-status">${a.unlocked ? '✅' : '🔒'}</span>
    </div>
  `).join('');
}

window.claimMission = function(index) {
  const m = state.missions[index];
  if (!m || m.claimed) return;
  m.claimed = true;
  state.xp += m.reward.xp;
  state.gold += m.reward.gold;
  while (state.xp >= state.xpToNext) { state.xp -= state.xpToNext; levelUp(); }
  showNotif(`🎯 Mission Complete: ${m.title} | +${m.reward.xp} XP | +${m.reward.gold} Gold`);
  renderMissions();
  renderStatus();
  saveState();
};

function checkMissionTraining() {
  const m = state.missions.find(x => x.id === 'm1');
  if (m && !m.claimed) m.progress = Math.min(state.trainingCount, m.target);
}
function checkMissionTabsVisited() {
  const m = state.missions.find(x => x.id === 'm2');
  if (m && !m.claimed) m.progress = Math.min(state.tabsVisited.size, m.target);
}
function checkMissionGold() {
  const m = state.missions.find(x => x.id === 'm3');
  if (m && !m.claimed) m.progress = Math.min(state.questGoldEarned, m.target);
}
function checkMissionStatAlloc() {
  const m = state.missions.find(x => x.id === 'm4');
  if (m && !m.claimed) m.progress = Math.min(state.totalAllocated, m.target);
}
function checkMissionEquip() {
  const m = state.missions.find(x => x.id === 'm5');
  if (m && !m.claimed) m.progress = Math.min(state.equipCount, m.target);
}

// ---- ACHIEVEMENTS ----
function checkAchievements() {
  state.achievements.forEach(a => {
    if (!a.unlocked && a.check(state)) {
      a.unlocked = true;
      showNotif(`🏆 Achievement Unlocked: ${a.title}`);
    }
  });
  saveState();
}

// ---- MISSION TIMER ----
function startMissionTimer() {
  function update() {
    const now = new Date();
    const midnight = new Date(now);
    midnight.setHours(24, 0, 0, 0);
    const diff = Math.floor((midnight - now) / 1000);
    const h = String(Math.floor(diff / 3600)).padStart(2, '0');
    const m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
    const s = String(diff % 60).padStart(2, '0');
    const el = document.getElementById('mission-timer');
    if (el) el.textContent = `${h}:${m}:${s}`;
  }
  update();
  setInterval(update, 1000);
}

// ---- NOTIFICATIONS ----
function showNotif(msg) {
  const el = document.getElementById('quest-notif');
  el.textContent = msg;
  el.classList.remove('hidden');
  el.classList.add('show');
  setTimeout(() => { el.classList.remove('show'); el.classList.add('hidden'); }, 3000);
}

// ---- AUDIO ----
let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playTone(freq, duration, type = 'sine') {
  try {
    const ctx = getAudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type; osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start(); osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

// ---- RENDER ALL ----
function renderAll() {
  renderStatus();
  renderQuests();
  renderInventory();
  renderMissions();
  renderShop();
}
