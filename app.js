import { ITEMS, BINS, RULESETS } from './items.js';

const $ = id => document.getElementById(id);
const store = {
  get() { try { return JSON.parse(localStorage.getItem('sortright') || '{}'); } catch { return {}; } },
  set(v) { try { localStorage.setItem('sortright', JSON.stringify(v)); } catch {} },
};
let stats = Object.assign({ items: 0, caught: 0, kg: 0, guesses: 0, correctGuesses: 0, ruleset: 'nsw' }, store.get());
let classifier = null;
let current = null; // { item, ranked }

// rule set picker
for (const [k, v] of Object.entries(RULESETS)) {
  const o = document.createElement('option'); o.value = k; o.textContent = v; $('ruleset').appendChild(o);
}
$('ruleset').value = stats.ruleset;
$('ruleset').onchange = () => { stats.ruleset = $('ruleset').value; save(); if (current) showResult(current.item, current.ranked); };

// guess buttons
for (const [code, b] of Object.entries(BINS)) {
  const btn = document.createElement('button');
  btn.textContent = b.name; btn.style.background = b.color; btn.style.color = b.text;
  btn.onclick = () => onGuess(code);
  $('guessBtns').appendChild(btn);
}

function save() { store.set(stats); renderStats(); }
function renderStats() {
  $('sItems').textContent = stats.items;
  $('sCaught').textContent = stats.caught;
  $('sKg').textContent = stats.kg.toFixed(2);
  $('sAcc').textContent = stats.guesses
    ? `Your gut was right ${Math.round(100 * stats.correctGuesses / stats.guesses)}% of the time.` : '';
}
renderStats();
$('reset').onclick = () => { stats = { items: 0, caught: 0, kg: 0, guesses: 0, correctGuesses: 0, ruleset: stats.ruleset }; save(); };

// camera
async function startCamera() {
  try {
    const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
    $('video').srcObject = s;
  } catch { $('video').classList.add('hidden'); }
}
startCamera();

// model
(async () => {
  try {
    const { pipeline, env } = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2');
    env.allowLocalModels = false;
    classifier = await pipeline('zero-shot-image-classification', 'Xenova/clip-vit-base-patch32');
    $('status').textContent = 'Ready. Snap or upload an item.';
  } catch (e) {
    $('status').textContent = 'Could not load the AI model: ' + e.message;
  }
})();

$('snap').onclick = () => {
  const v = $('video');
  if (!v.videoWidth) { $('file').click(); return; }
  const c = document.createElement('canvas');
  c.width = v.videoWidth; c.height = v.videoHeight;
  c.getContext('2d').drawImage(v, 0, 0);
  classify(c.toDataURL('image/jpeg', 0.9));
};
$('uploadBtn').onclick = () => $('file').click();
$('file').onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader(); r.onload = () => classify(r.result); r.readAsDataURL(f);
};

async function classify(dataUrl) {
  $('preview').src = dataUrl; $('preview').style.display = 'block';
  if (!classifier) { $('status').textContent = 'Model still loading, try again in a moment.'; return; }
  $('status').textContent = 'Thinking…';
  const labels = ITEMS.map(i => i.label);
  const out = await classifier(dataUrl, labels, { hypothesis_template: 'a photo of a {}' });
  const ranked = out.map(o => ({ item: ITEMS.find(i => i.label === o.label), score: o.score }));
  current = { item: ranked[0].item, ranked, guessed: false };
  $('status').textContent = '';
  $('resultCard').classList.add('hidden');
  $('guessCard').classList.remove('hidden');
}

function onGuess(code) {
  if (!current || current.guessed) return;
  current.guessed = true; current.guess = code;
  $('guessCard').classList.add('hidden');
  const right = current.item.bin[stats.ruleset];
  stats.items++; stats.guesses++;
  if (code === right) stats.correctGuesses++;
  else if (code === 'R' || right === 'D') { stats.caught++; stats.kg += current.item.kg; }
  save();
  showResult(current.item, current.ranked);
}

function showResult(item, ranked) {
  const code = item.bin[stats.ruleset];
  const b = BINS[code];
  $('itemName').textContent = item.label;
  $('binBox').textContent = b.name; $('binBox').style.background = b.color; $('binBox').style.color = b.text;
  $('tip').textContent = item.tip;
  const g = current && current.guess;
  if (g) {
    $('verdict').textContent = g === code ? '✅ You had it right.'
      : (g === 'R' || code === 'D') ? `⚠️ Caught one: ${BINS[g].name} would have contaminated the load.`
      : `↪️ Not quite, it goes in ${b.name}.`;
  }
  $('alts').innerHTML = 'Not that? ' + ranked.slice(1, 4).map((r, i) =>
    `<span class="chip" data-i="${i + 1}">${r.item.label}</span>`).join('');
  $('alts').querySelectorAll('.chip').forEach(ch => ch.onclick = () => {
    const r = ranked[+ch.dataset.i]; current.item = r.item; showResult(r.item, ranked);
  });
  $('resultCard').classList.remove('hidden');
}
