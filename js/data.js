// ===== REAL LIFE SYSTEM — GAME DATA =====
// Personas: Fitness | Developer | Anti-Lazy | Social Anxiety | Mind Control

const QUESTS_DATA = [
  // ── MAIN STORY ──
  {
    id: 'q1', type: 'main', title: 'AWAKENING',
    desc: 'Every legend starts with a single decision. Make yours today.',
    objectives: ['Complete your first workout', 'Write 10 lines of code', 'Speak to one stranger'],
    xpReward: 300, goldReward: 150, itemReward: 'Discipline Badge',
    status: 'active', progress: 0, total: 3
  },
  {
    id: 'q2', type: 'main', title: 'BREAK THE LOOP',
    desc: 'You procrastinate because you fear failure. Break the loop.',
    objectives: ['Complete 7 daily missions', 'Build a 5-day streak', 'Reach Level 5'],
    xpReward: 600, goldReward: 300, itemReward: 'Iron Will Armor',
    status: 'locked', progress: 0, total: 3
  },
  {
    id: 'q3', type: 'main', title: 'SHADOW OF SOCIAL FEAR',
    desc: 'Social anxiety is just a boss fight. Face it.',
    objectives: ['Complete 10 social challenges', 'Reach Level 10', 'Allocate 20 SOCIAL points'],
    xpReward: 1000, goldReward: 500, itemReward: 'Sovereign Presence Aura',
    status: 'locked', progress: 0, total: 3
  },
  {
    id: 'q4', type: 'main', title: 'SHADOW DEVELOPER',
    desc: 'Code is your shadow army. Build it one commit at a time.',
    objectives: ['Complete 5 coding sessions', 'Learn a new concept', 'Build one project feature'],
    xpReward: 800, goldReward: 400, itemReward: 'Dev Monarch Ring',
    status: 'locked', progress: 0, total: 3
  },
  {
    id: 'q5', type: 'main', title: 'THE SOVEREIGN MIND',
    desc: 'A controlled mind is the most powerful weapon. Master it.',
    objectives: ['Meditate 10 times', 'Journal for 7 days', 'Reach Level 20'],
    xpReward: 2000, goldReward: 1000, itemReward: 'Mind Monarch Crown',
    status: 'locked', progress: 0, total: 3
  },

  // ── DAILY ──
  {
    id: 'q6', type: 'daily', title: 'DAILY GRIND',
    desc: 'Push your body every single day. No excuses.',
    objectives: ['Complete today\'s workout'],
    xpReward: 100, goldReward: 50, itemReward: null,
    status: 'active', progress: 0, total: 1
  },
  {
    id: 'q7', type: 'daily', title: 'CODE OR DIE',
    desc: 'Touch code every day, even if it\'s one line.',
    objectives: ['Code for at least 30 minutes'],
    xpReward: 80, goldReward: 40, itemReward: null,
    status: 'active', progress: 0, total: 1
  },
  {
    id: 'q8', type: 'daily', title: 'MIND LOG',
    desc: 'Write down your thoughts. Track your mind.',
    objectives: ['Journal or meditate once today'],
    xpReward: 70, goldReward: 35, itemReward: null,
    status: 'active', progress: 0, total: 1
  },

  // ── EMERGENCY ──
  {
    id: 'q9', type: 'emergency', title: 'PENALTY ZONE — LAZINESS DETECTED',
    desc: 'SYSTEM ALERT: Productivity has dropped below threshold. Enter penalty training NOW.',
    objectives: ['Complete 3 tasks in one session'],
    xpReward: 400, goldReward: 200, itemReward: 'Anti-Laziness Seal',
    status: 'active', progress: 0, total: 3
  },
  {
    id: 'q10', type: 'emergency', title: 'SOCIAL BOSS FIGHT',
    desc: 'You have been avoiding people. SYSTEM has issued an emergency quest.',
    objectives: ['Start 3 conversations today'],
    xpReward: 350, goldReward: 175, itemReward: 'Social Monarch Badge',
    status: 'active', progress: 0, total: 3
  },
  {
    id: 'q11', type: 'emergency', title: 'PENALTY ZONE — DESIRE OVERCOME',
    desc: 'SYSTEM ALERT: Relapse recorded. Cleanse your mind immediately.',
    objectives: ['Meditate 5 times today', 'Take a cold shower'],
    xpReward: 500, goldReward: 0, itemReward: null,
    status: 'active', progress: 0, total: 2
  }
];

const SHOP_DATA = {
  skills: [
    { id: 'sk1', name: 'DEEP WORK MODE', icon: '🧘', desc: 'Enter a 90-min distraction-free session. MIND +20 effective.', cost: 300, type: 'active', rarity: 'rare' },
    { id: 'sk2', name: 'ATOMIC HABIT ENGINE', icon: '⚙️', desc: 'Stack 3 habits automatically. GRIT +15.', cost: 500, type: 'passive', rarity: 'heroic' },
    { id: 'sk3', name: 'COLD EXPOSURE', icon: '🧊', desc: 'Cold shower every morning. BODY +10, GRIT +10.', cost: 200, type: 'active', rarity: 'uncommon' },
    { id: 'sk4', name: 'CODE SPRINT', icon: '💻', desc: 'Pomodoro: 4×25 min coding sessions. CODE +15.', cost: 250, type: 'active', rarity: 'rare' },
    { id: 'sk5', name: 'SHADOW PRESENCE', icon: '🌑', desc: 'Walk into any room with authority. SOCIAL +20, AURA +10.', cost: 400, type: 'passive', rarity: 'heroic' },
    { id: 'sk6', name: 'JOURNALING RITUAL', icon: '📓', desc: 'Write 3 pages each morning. MIND +10.', cost: 100, type: 'passive', rarity: 'common' },
    { id: 'sk7', name: 'NO-EXCUSE PROTOCOL', icon: '🚫', desc: 'Remove every excuse from your vocabulary. GRIT +25.', cost: 600, type: 'passive', rarity: 'legendary' },
    { id: 'sk8', name: 'MONARCH FOCUS', icon: '👑', desc: 'Ultimate flow state. All stats +5 during focus sessions.', cost: 1000, type: 'active', rarity: 'legendary' }
  ],
  items: [
    { id: 'it1', name: 'PROGRAMMER\'S GRIMOIRE', icon: '📚', desc: 'A coding book that boosts learning speed. CODE +30.', cost: 400, type: 'armor', rarity: 'rare', power: 30 },
    { id: 'it2', name: 'IRON DISCIPLINE CHAIN', icon: '⛓️', desc: 'Bind yourself to your goals. GRIT +40.', cost: 600, type: 'necklace', rarity: 'heroic', power: 40 },
    { id: 'it3', name: 'SHADOW JOURNAL', icon: '🌑', desc: 'Track your shadows. MIND +35, SOCIAL +20.', cost: 500, type: 'weapon', rarity: 'heroic', power: 55 },
    { id: 'it4', name: 'PROTEIN KING CROWN', icon: '👑', desc: 'Nutrition mastery. BODY +50.', cost: 800, type: 'armor', rarity: 'legendary', power: 50 },
    { id: 'it5', name: 'CONFIDENCE RING', icon: '💍', desc: 'Speak with authority. SOCIAL +30, AURA +20.', cost: 700, type: 'ring', rarity: 'legendary', power: 50 },
    { id: 'it6', name: 'BEGINNER\'S DUMBBELL', icon: '🏋️', desc: 'Start your fitness journey. BODY +20.', cost: 150, type: 'weapon', rarity: 'common', power: 20 },
    { id: 'it7', name: 'HOLY RUDRAKSHA', icon: '📿', desc: 'Sacred beads for spiritual focus. AURA +30, MIND +15. Costs 300 Gold.', cost: 300, type: 'necklace', rarity: 'heroic', power: 45 }
  ],
  potions: [
    { id: 'pt1', name: 'MOTIVATION SHOT', icon: '⚡', desc: 'Instant energy. Restore 200 HP (energy).', cost: 30, type: 'potion', rarity: 'common', hp: 200 },
    { id: 'pt2', name: 'SLEEP OPTIMIZATION', icon: '🌙', desc: 'Full rest. Restore max HP and MP.', cost: 80, type: 'potion', rarity: 'uncommon', hp: 1000, mp: 500 },
    { id: 'pt3', name: 'FOCUS JUICE', icon: '🧃', desc: 'Restore 100 MP (focus energy).', cost: 25, type: 'potion', rarity: 'common', mp: 100 },
    { id: 'pt4', name: 'FLOW STATE ELIXIR', icon: '💧', desc: 'Restore 500 MP (deep focus).', cost: 80, type: 'potion', rarity: 'uncommon', mp: 500 },
    { id: 'pt5', name: 'DISCIPLINE SERUM', icon: '⚗️', desc: 'Permanently +2 GRIT. No shortcuts, only growth.', cost: 500, type: 'potion', rarity: 'heroic', statBoost: { stat: 'GRIT', amount: 2 } },
    { id: 'pt6', name: 'SHADOW MONARCH ESSENCE', icon: '🌑', desc: 'Permanently +1 to ALL stats. True growth.', cost: 1000, type: 'potion', rarity: 'legendary', statBoost: { stat: 'ALL', amount: 1 } }
  ]
};

const MISSIONS_DATA = [
  { id: 'm1', title: 'MORNING WARRIOR', desc: 'Work out or stretch 3 times', icon: '💪', target: 3, reward: { xp: 100, gold: 50 }, progress: 0 },
  { id: 'm2', title: 'CURIOUS DEVELOPER', desc: 'Visit all 5 system tabs', icon: '🗺️', target: 5, reward: { xp: 60, gold: 30 }, progress: 0 },
  { id: 'm3', title: 'GOLD HUNTER', desc: 'Earn 100 gold from quests', icon: '💰', target: 100, reward: { xp: 100, gold: 50 }, progress: 0 },
  { id: 'm4', title: 'SELF-INVESTMENT', desc: 'Allocate 5 stat points', icon: '⚡', target: 5, reward: { xp: 150, gold: 75 }, progress: 0 },
  { id: 'm5', title: 'GEAR UP', desc: 'Equip 1 item from inventory', icon: '⚔️', target: 1, reward: { xp: 90, gold: 45 }, progress: 0 }
];

const ACHIEVEMENTS_DATA = [
  { id: 'a1', title: 'FIRST STEP', desc: 'Reach Level 5 — You\'re no longer a beginner', icon: '🥇', unlocked: false, check: (s) => s.level >= 5 },
  { id: 'a2', title: 'CONSISTENT SOLDIER', desc: 'Reach Level 10', icon: '🌑', unlocked: false, check: (s) => s.level >= 10 },
  { id: 'a3', title: 'SHADOW DEVELOPER', desc: 'Reach Level 25 — Code is your shadow army', icon: '💻', unlocked: false, check: (s) => s.level >= 25 },
  { id: 'a4', title: 'MIND SOVEREIGN', desc: 'Reach Level 50 — You control your thoughts', icon: '👑', unlocked: false, check: (s) => s.level >= 50 },
  { id: 'a5', title: 'WEALTHY BUILDER', desc: 'Accumulate 1000 gold through hard work', icon: '💰', unlocked: false, check: (s) => s.gold >= 1000 },
  { id: 'a6', title: 'SELF-MASTERY', desc: 'Allocate 50 total stat points', icon: '⚡', unlocked: false, check: (s) => s.totalAllocated >= 50 },
  { id: 'a7', title: 'SOCIAL CONQUEROR', desc: 'SOCIAL stat reaches 30', icon: '🤝', unlocked: false, check: (s) => s.stats.SOCIAL >= 30 },
  { id: 'a8', title: 'IRON BODY', desc: 'BODY stat reaches 30', icon: '💪', unlocked: false, check: (s) => s.stats.BODY >= 30 },
  { id: 'a9', title: 'PURE ASCETIC', desc: 'Maintain Brahmacharya for 30 days', icon: '🛡️', unlocked: false, check: (s) => Math.max(0, s.brahmacharyaStreak) >= 30 },
  { id: 'a10', title: 'KARMA MASTER', desc: 'Accumulate 500 Dharma points', icon: '🕉️', unlocked: false, check: (s) => Math.max(0, s.dharma) >= 500 }
];

const RANK_THRESHOLDS = [
  { level: 1,  rank: 'F',   title: 'Sleeping Giant' },
  { level: 5,  rank: 'E',   title: 'The Awakened' },
  { level: 10, rank: 'D',   title: 'Grind Soldier' },
  { level: 20, rank: 'C',   title: 'Shadow Worker' },
  { level: 30, rank: 'B',   title: 'Discipline Knight' },
  { level: 50, rank: 'A',   title: 'Mind Sovereign' },
  { level: 75, rank: 'S',   title: 'Shadow Monarch' },
  { level: 100, rank: 'SS', title: 'Absolute Being' }
];

const STARTING_INVENTORY = [
  { id: 'inv1', name: 'Beginner\'s Journal', icon: '📓', type: 'weapon', rarity: 'common', power: 10, desc: 'Write your first entry. MIND +10.' },
  { id: 'inv2', name: 'Motivation Shot x3', icon: '⚡', type: 'potion', rarity: 'common', qty: 3, hp: 200, desc: 'Restores 200 energy.' }
];

const STARTING_SKILLS = [
  { id: 'sk6', name: 'JOURNALING RITUAL', icon: '📓', desc: 'Write 3 pages each morning. MIND +10.', type: 'passive', rarity: 'common' }
];
