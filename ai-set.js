// AI set picker. A small language model turns the visitor's words and each piece's
// description into numbers that capture meaning, and the closest pieces win.
// It runs in the browser: no server, no API key, no cost.
const AI_LIBRARY = 'https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2';
const AI_MODEL = 'Xenova/all-MiniLM-L6-v2';
const AI_MODEL_VERSION = '751bff37182d3f1213fa05d7196b954e230abad9';

const aiForm = document.getElementById('ai-form');
const aiRoom = document.getElementById('ai-room');
const aiStatus = aiForm.querySelector('.ai-status');
const aiButton = aiForm.querySelector('[type="submit"]');
const aiResult = document.querySelector('.ai-result');
let aiReady;    // scores every piece against some words, once the model is loaded
let aiSet = []; // the set on screen

async function loadAi() {
  const { pipeline } = await import(AI_LIBRARY);
  const model = await pipeline('feature-extraction', AI_MODEL, {
    dtype: 'q8',
    revision: AI_MODEL_VERSION,
    progress_callback: info => {
      if (info.status === 'progress' && info.file.endsWith('.onnx')) {
        const percent = Math.round(info.progress);
        aiStatus.textContent = percent < 100 ? `Loading the AI: ${percent}%` : 'Starting the AI.';
      }
    }
  });
  const toNumbers = async texts => (await model(texts, { pooling: 'mean', normalize: true })).tolist();
  // Looks and uses are compared separately: mixed into one sentence, they blur each other.
  const looks = await toNumbers(PIECES.map(piece =>
    `${piece.name} for the ${ROOMS[piece.room].name.toLowerCase()}. ${piece.text} ${piece.tone} wood ${piece.type}.`));
  const uses = await toNumbers(PIECES.map(piece => piece.uses));
  const closeness = (a, b) => a.reduce((sum, n, i) => sum + n * b[i], 0);
  // One score per piece, from about 0 (unrelated) to 1 (same meaning)
  return async words => {
    const [room] = await toNumbers([words]);
    return PIECES.map((piece, i) => (closeness(looks[i], room) + closeness(uses[i], room)) / 2);
  };
}

// The closest piece leads. The other two are different types, and a shared room and wood tone count in their favour.
function chooseSet(scores) {
  const ranked = PIECES.map((piece, i) => ({ piece, score: scores[i] })).sort((a, b) => b.score - a.score);
  const set = [ranked[0].piece];
  while (set.length < 3) {
    const rest = ranked.filter(({ piece }) => !set.some(chosen => chosen.type === piece.type));
    const value = ({ piece, score }) => score
      + (piece.room === set[0].room ? 0.15 : 0)
      + (piece.tone === set[0].tone ? 0.1 : 0);
    set.push(rest.reduce((best, next) => value(next) > value(best) ? next : best).piece);
  }
  return { set, best: ranked[0].score };
}

function showSet(set) {
  aiSet = set;
  const sameTone = set.every(piece => piece.tone === set[0].tone);
  aiResult.querySelector('.ai-reason').textContent =
    `We started with the ${set[0].name}, the closest match to your words, and added two pieces to go with it`
    + (sameTone ? `, all in ${set[0].tone} wood.` : '.');
  aiResult.querySelector('ul').innerHTML = set.map(pieceCard).join('');
  aiResult.querySelector('.ai-ask-link').href = askLink(set.map(piece => piece.name));
  aiResult.hidden = false;
  Saved.refresh();
}

aiForm.addEventListener('submit', async event => {
  event.preventDefault();
  const words = aiRoom.value.trim();
  if (!words || aiButton.disabled) return;
  aiButton.disabled = true;
  aiStatus.textContent = aiReady ? 'Picking a set.' : 'Loading the AI.';
  try {
    aiReady ??= loadAi();
    const scorePieces = await aiReady;
    const { set, best } = chooseSet(await scorePieces(words));
    if (best < 0.22) {
      aiResult.hidden = true;
      aiStatus.textContent = 'That does not sound like a room. Say which room it is and what you use it for, in English.';
    } else {
      showSet(set);
      aiStatus.textContent = 'Your set is ready below.';
      aiResult.scrollIntoView({ block: 'nearest' });
    }
  } catch (error) {
    console.error(error);
    aiReady = undefined; // let the next press try again
    aiStatus.textContent = 'The AI did not load. Check your internet connection and press the button again.';
  } finally {
    aiButton.disabled = false;
  }
});

aiForm.querySelector('.ai-examples').addEventListener('click', event => {
  const example = event.target.closest('button');
  if (!example) return;
  aiRoom.value = example.textContent;
  aiForm.requestSubmit();
});

aiResult.querySelector('.ai-save').addEventListener('click', () => {
  aiSet.filter(piece => !Saved.has(piece.id)).forEach(piece => Saved.toggle(piece.id));
  aiStatus.textContent = 'Saved. Press the heart at the top to see them.';
});
