const storageKey = 'github_learning_progress_v1';
const defaults = { bases: false, methode: false, pratique: false, project: false, quiz: false };

function load() {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : { ...defaults };
  } catch (e) {
    return { ...defaults };
  }
}

function save(state) {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function applyState(state) {
  document.querySelectorAll('#checklist input[type=checkbox]').forEach(cb => {
    const key = cb.dataset.key;
    cb.checked = !!state[key];
  });
  updateProgressUI(state);
}

function readState() {
  const state = {};
  document.querySelectorAll('#checklist input[type=checkbox]').forEach(cb => {
    state[cb.dataset.key] = cb.checked;
  });
  return state;
}

function updateProgressUI(state) {
  const keys = Object.keys(state);
  const total = keys.length;
  const done = keys.filter(k => state[k]).length;
  const pct = Math.round((done / total) * 100);
  const percentEl = document.getElementById('percent');
  const bar = document.getElementById('progressBar');
  if (percentEl) percentEl.textContent = pct + '%';
  if (bar) bar.style.width = pct + '%';

  // badges
  const badgesArea = document.getElementById('badgesArea');
  if (badgesArea) {
    badgesArea.innerHTML = '';
    if (state.bases) {
      const img = document.createElement('img'); img.src = 'badges/bases.svg'; img.alt = 'Bases'; img.width = 160; badgesArea.appendChild(img);
    }
    if (state.pratique) {
      const img = document.createElement('img'); img.src = 'badges/pratique.svg'; img.alt = 'Pratique'; img.width = 160; badgesArea.appendChild(img);
    }
    if (state.project) {
      const img = document.createElement('img'); img.src = 'badges/project.svg'; img.alt = 'Project'; img.width = 160; badgesArea.appendChild(img);
    }
  }
}

// init
const state = load();
applyState(state);

document.querySelectorAll('#checklist input[type=checkbox]').forEach(cb => {
  cb.addEventListener('change', () => {
    const s = readState();
    save(s);
  });
});

document.getElementById('clearBtn').addEventListener('click', () => {
  localStorage.removeItem(storageKey);
  applyState(defaults);
});

document.getElementById('exportBtn').addEventListener('click', () => {
  const s = load();
  const blob = new Blob([JSON.stringify(s, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'progress.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
});

// mini challenge: simple string question
const miniChallengeBtn = document.getElementById('miniChallengeBtn');
const miniResult = document.getElementById('miniResult');
miniChallengeBtn.addEventListener('click', () => {
  const ans = prompt('Quel est le nom de la commande pour initialiser un dépôt Git ?');
  if (!ans) return;
  if (ans.trim().toLowerCase() === 'git init') {
    miniResult.textContent = 'Bonne réponse !';
    miniResult.style.color = '#34d399';
  } else {
    miniResult.textContent = 'Incorrect — la bonne réponse est `git init`.';
    miniResult.style.color = '#f87171';
  }
});
