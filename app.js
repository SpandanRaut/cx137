// State
let deck = [];
let idx = 0;
let flipped = false;
let known = new Set();
let unsure = new Set();
let activeModule = 'all';
let deckFilter = 'all';

function getKey(c) { return c.m + '|' + c.q.slice(0, 30); }

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getFiltered() {
  let base = ALL_CARDS.filter(c => activeModule === 'all' || String(c.m) === activeModule);
  if (deckFilter === 'unsure') base = base.filter(c => unsure.has(getKey(c)));
  return base;
}

function loadDeck() {
  deck = shuffle(getFiltered());
  idx = 0;
  showCard();
  buildModuleGrid();
}

function showCard() {
  flipped = false;
  const wrap = document.getElementById('card-wrap');
  wrap.classList.remove('flipped');

  const total = deck.length;

  if (total === 0) {
    document.getElementById('q-text').textContent =
      deckFilter === 'unsure'
        ? "No 'still learning' cards — great work! Switch back to 'All cards' to keep practising."
        : 'No cards match this filter.';
    document.getElementById('mod-tag').textContent = '—';
    document.getElementById('card-counter').textContent = '—';
    document.getElementById('prog-text').textContent = 'No cards';
    document.getElementById('prog-fill').style.width = '100%';
    return;
  }

  const c = deck[idx];
  const modName = 'Module ' + c.m;

  document.getElementById('mod-tag').textContent = modName;
  document.getElementById('mod-tag-back').textContent = modName;
  document.getElementById('card-counter').textContent = (idx + 1) + ' / ' + total;
  document.getElementById('card-counter-back').textContent = (idx + 1) + ' / ' + total;
  document.getElementById('q-text').textContent = c.q;
  document.getElementById('a-text').textContent = c.a;

  const knownInDeck = deck.filter(x => known.has(getKey(x))).length;
  const pct = total > 0 ? Math.round((knownInDeck / total) * 100) : 0;

  document.getElementById('prog-text').textContent = 'Card ' + (idx + 1) + ' of ' + total;
  document.getElementById('score-text').textContent = pct + '% known';
  document.getElementById('prog-fill').style.width = pct + '%';

  const totalKnown = known.size;
  const totalUnsure = unsure.size;
  const totalLeft = ALL_CARDS.length - totalKnown;
  document.getElementById('b-know').textContent = totalKnown + ' known';
  document.getElementById('b-unsure').textContent = totalUnsure + ' still learning';
  document.getElementById('b-left').textContent = totalLeft + ' to go';

  updateModuleGrid();
}

function flipCard() {
  if (!flipped) {
    document.getElementById('card-wrap').classList.add('flipped');
    flipped = true;
  }
}

function markCard(isKnown) {
  if (!flipped) { flipCard(); return; }
  const c = deck[idx];
  const key = getKey(c);
  if (isKnown) { known.add(key); unsure.delete(key); }
  else { unsure.add(key); known.delete(key); }
  nextCard();
}

function nextCard() {
  if (deck.length === 0) return;
  idx = (idx + 1) % deck.length;
  showCard();
}

function prevCard() {
  if (deck.length === 0) return;
  idx = (idx - 1 + deck.length) % deck.length;
  showCard();
}

// keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.target.tagName === 'SELECT') return;
  if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flipCard(); }
  if (e.key === 'ArrowRight') nextCard();
  if (e.key === 'ArrowLeft') prevCard();
  if (e.key === 'g' || e.key === 'G') markCard(true);
  if (e.key === 's' || e.key === 'S') markCard(false);
});

// Module grid
function buildModuleGrid() {
  const grid = document.getElementById('module-grid');
  grid.innerHTML = '';
  const modules = [...new Set(ALL_CARDS.map(c => c.m))].sort((a, b) => a - b);
  modules.forEach(m => {
    const cards = ALL_CARDS.filter(c => c.m === m);
    const knownCount = cards.filter(c => known.has(getKey(c))).length;
    const pct = Math.round((knownCount / cards.length) * 100);
    const el = document.createElement('div');
    el.className = 'module-card' + (String(m) === activeModule ? ' active' : '');
    el.dataset.m = m;
    el.innerHTML = `
      <div class="module-card-title">Module ${m}</div>
      <div class="module-card-sub">${MODULE_NAMES[m]}</div>
      <div class="module-card-bar"><div class="module-card-fill" style="width:${pct}%"></div></div>
      <div class="module-card-stats">${knownCount}/${cards.length} known</div>
    `;
    el.addEventListener('click', () => {
      activeModule = String(m);
      document.getElementById('module-filter').value = String(m);
      loadDeck();
    });
    grid.appendChild(el);
  });
}

function updateModuleGrid() {
  const cards = document.querySelectorAll('.module-card');
  cards.forEach(el => {
    const m = parseInt(el.dataset.m);
    const moduleCards = ALL_CARDS.filter(c => c.m === m);
    const knownCount = moduleCards.filter(c => known.has(getKey(c))).length;
    const pct = Math.round((knownCount / moduleCards.length) * 100);
    el.querySelector('.module-card-fill').style.width = pct + '%';
    el.querySelector('.module-card-stats').textContent = knownCount + '/' + moduleCards.length + ' known';
    el.classList.toggle('active', String(m) === activeModule);
  });
}

// Wire up controls
document.getElementById('module-filter').addEventListener('change', function () {
  activeModule = this.value;
  loadDeck();
});
document.getElementById('deck-filter').addEventListener('change', function () {
  deckFilter = this.value;
  loadDeck();
});
document.getElementById('shuffle-btn').addEventListener('click', loadDeck);

// Tap to flip
document.getElementById('scene').addEventListener('click', flipCard);

// Init
loadDeck();
