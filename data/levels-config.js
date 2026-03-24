// ============================================================
// ENGLISH LEVEL-UP: Levels Configuration
// Metadata for all stages, levels, placement test, and data loader
// ============================================================

const STAGES = {
  primary: {
    id: 'primary', label: 'Primary', icon: '🌱',
    years: 'Year 3–6', ages: '8–11', theme: 'primary',
    levels: ['prea1', 'a1', 'a2']
  },
  prep: {
    id: 'prep', label: 'Preparatory', icon: '🚀',
    years: 'Year 7–9', ages: '12–15', theme: 'prep',
    levels: ['a2', 'a2b1', 'b1']
  },
  secondary: {
    id: 'secondary', label: 'Secondary', icon: '🎓',
    years: 'Year 10–12', ages: '15–18', theme: 'secondary',
    levels: ['b1', 'b2', 'c1']
  }
};

const LEVELS = {
  prea1: { id: 'prea1', cefr: 'Pre-A1', label: 'Starter', color: '#10b981', desc: 'You are just beginning to learn English. You know the alphabet and a few basic words.', dataFile: 'data/primary-prea1.js' },
  a1:    { id: 'a1', cefr: 'A1', label: 'Beginner', color: '#06b6d4', desc: 'You can understand simple sentences and use basic present tense.', dataFile: 'data/primary-a1.js' },
  a2:    { id: 'a2', cefr: 'A2', label: 'Elementary', color: '#8b5cf6', desc: 'You can read short texts and describe daily routines.', dataFile: 'data/primary-a2.js' },
  a2b1:  { id: 'a2b1', cefr: 'A2-B1', label: 'Below Intermediate', color: '#6366f1', desc: 'You can read medium texts but need help with grammar and comprehension.', dataFile: 'data/prep-a2b1.js' },
  b1:    { id: 'b1', cefr: 'B1', label: 'Intermediate', color: '#f59e0b', desc: 'You understand main ideas and can write paragraphs using mixed tenses.', dataFile: 'data/prep-b1.js' },
  b2:    { id: 'b2', cefr: 'B2', label: 'Upper-Intermediate', color: '#ef4444', desc: 'You can handle complex texts, write essays, and argue opinions.', dataFile: 'data/secondary-b2.js' },
  c1:    { id: 'c1', cefr: 'C1', label: 'Advanced', color: '#ec4899', desc: 'You can read academic texts and use sophisticated grammar.', dataFile: 'data/secondary-c1.js' }
};

// Placement test — 15 adaptive questions covering A1 to B2
const PLACEMENT_TEST = [
  // A1 level (questions 1-3)
  { q: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1, level: 'a1', explanation: "Present simple: 'She' needs -s → goes." },
  { q: "I have ___ orange.", options: ["a", "an", "the", "—"], answer: 1, level: 'a1', explanation: "'Orange' starts with a vowel sound → use 'an'." },
  { q: "The cat is ___ the table.", options: ["in", "on", "at", "to"], answer: 1, level: 'a1', explanation: "'On' means on the surface of something." },

  // A2 level (questions 4-6)
  { q: "They ___ to the park yesterday.", options: ["go", "went", "going", "goes"], answer: 1, level: 'a2', explanation: "'Yesterday' = past. Go → went (irregular)." },
  { q: "She is ___ than her sister.", options: ["tall", "taller", "tallest", "more tall"], answer: 1, level: 'a2', explanation: "Comparing two people → comparative: taller." },
  { q: "How ___ water do you drink?", options: ["many", "much", "few", "some"], answer: 1, level: 'a2', explanation: "'Water' is uncountable → use 'much'." },

  // A2-B1 level (questions 7-9)
  { q: "If it rains, we ___ stay inside.", options: ["would", "will", "can", "could"], answer: 1, level: 'a2b1', explanation: "First conditional: If + present, will + base verb." },
  { q: "The bridge ___ 100 years ago.", options: ["is built", "was built", "builds", "built"], answer: 1, level: 'a2b1', explanation: "Past passive: was + past participle." },
  { q: "She speaks English ___.", options: ["fluent", "fluently", "fluenter", "more fluent"], answer: 1, level: 'a2b1', explanation: "How does she speak? → adverb: fluently." },

  // B1 level (questions 10-12)
  { q: "I wish I ___ more free time.", options: ["have", "had", "having", "has"], answer: 1, level: 'b1', explanation: "'Wish' + past simple expresses a desire for something unreal now." },
  { q: "The book ___ I borrowed was excellent.", options: ["who", "which", "where", "when"], answer: 1, level: 'b1', explanation: "Book = thing → 'which' for relative clauses." },
  { q: "He suggested ___ a break.", options: ["to take", "taking", "take", "took"], answer: 1, level: 'b1', explanation: "'Suggest' is followed by the -ing form: suggest + doing." },

  // B2 level (questions 13-15)
  { q: "Had I known earlier, I ___ differently.", options: ["would act", "would have acted", "acted", "will act"], answer: 1, level: 'b2', explanation: "Third conditional (inverted): Had + past participle → would have + past participle." },
  { q: "Not only ___ the exam, but she got the highest mark.", options: ["she passed", "did she pass", "she did pass", "passed she"], answer: 1, level: 'b2', explanation: "'Not only' at the start requires inversion: did + subject + verb." },
  { q: "The extent ___ social media affects youth is debatable.", options: ["to which", "for which", "by which", "with which"], answer: 0, level: 'b2', explanation: "'The extent to which' is a fixed academic collocation." }
];

// Function to calculate placement result
function calculatePlacement(answers) {
  const levelScores = { a1: 0, a2: 0, a2b1: 0, b1: 0, b2: 0 };
  const levelTotals = { a1: 0, a2: 0, a2b1: 0, b1: 0, b2: 0 };

  PLACEMENT_TEST.forEach((q, i) => {
    const level = q.level;
    levelTotals[level] = (levelTotals[level] || 0) + 1;
    if (answers[i] === q.answer) {
      levelScores[level] = (levelScores[level] || 0) + 1;
    }
  });

  // Find highest level where student scores ≥ 66%
  const order = ['b2', 'b1', 'a2b1', 'a2', 'a1'];
  for (const lvl of order) {
    if (levelTotals[lvl] && (levelScores[lvl] / levelTotals[lvl]) >= 0.66) {
      return lvl;
    }
  }
  return 'prea1';
}

// Dynamic data loader
const _loadedData = {};
function loadLevelData(levelId, callback) {
  if (_loadedData[levelId]) {
    window.DAYS_DATA = _loadedData[levelId].days;
    window.BASELINE_TEST = _loadedData[levelId].baseline;
    window.FINAL_TEST = _loadedData[levelId].final;
    callback();
    return;
  }

  const level = LEVELS[levelId];
  if (!level) { console.error('Unknown level:', levelId); return; }

  const script = document.createElement('script');
  script.src = level.dataFile;
  script.onload = function() {
    _loadedData[levelId] = {
      days: window.DAYS_DATA,
      baseline: window.BASELINE_TEST,
      final: window.FINAL_TEST
    };
    callback();
  };
  script.onerror = function() {
    console.error('Failed to load data for level:', levelId);
    // Show user-friendly error
    alert('Content for this level is coming soon! Please choose another level.');
  };
  document.head.appendChild(script);
}

// Get theme for a stage
function getThemeForStage(stageId) {
  return STAGES[stageId] ? STAGES[stageId].theme : 'prep';
}

// Get levels available for a stage
function getLevelsForStage(stageId) {
  const stage = STAGES[stageId];
  if (!stage) return [];
  return stage.levels.map(id => LEVELS[id]).filter(Boolean);
}

// Get stage that contains a level
function getStageForLevel(levelId) {
  for (const [stageId, stage] of Object.entries(STAGES)) {
    if (stage.levels.includes(levelId)) return stageId;
  }
  return 'prep';
}
