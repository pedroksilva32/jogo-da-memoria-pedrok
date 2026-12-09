const SYMBOLS = ['🎅', '🎄', '🎁', '⛄', '🦌', '🔔', '🕯️', '🍪'];

const boardEl = document.getElementById('board');
const scoreEl = document.getElementById('score');
const matchesEl = document.getElementById('matches');
const gameOverEl = document.getElementById('game-over');
const finalScoreEl = document.getElementById('final-score');
const restartBtn = document.getElementById('restart-btn');

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let score = 0;
let matchedPairs = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function updateHUD() {
  scoreEl.textContent = score;
  matchesEl.textContent = `${matchedPairs} / ${SYMBOLS.length}`;
}

function createCard(symbol) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'card';
  card.dataset.symbol = symbol;
  card.setAttribute('aria-label', 'Carta de Natal');

  card.innerHTML = `
    <span class="card-face card-front">❄️</span>
    <span class="card-face card-back">${symbol}</span>
  `;

  card.addEventListener('click', () => handleCardClick(card));
  return card;
}

function handleCardClick(card) {
  if (lockBoard) return;
  if (card === firstCard || card.classList.contains('matched')) return;

  card.classList.add('flipped');

  if (!firstCard) {
    firstCard = card;
    return;
  }

  secondCard = card;
  checkMatch();
}

function checkMatch() {
  const isMatch = firstCard.dataset.symbol === secondCard.dataset.symbol;

  if (isMatch) {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    score += 100;
    matchedPairs += 1;
    updateHUD();
    resetTurn();

    if (matchedPairs === SYMBOLS.length) {
      setTimeout(showGameOver, 450);
    }
  } else {
    lockBoard = true;
    score = Math.max(0, score - 10);
    updateHUD();

    setTimeout(() => {
      firstCard.classList.remove('flipped');
      secondCard.classList.remove('flipped');
      resetTurn();
    }, 800);
  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function showGameOver() {
  finalScoreEl.textContent = score;
  gameOverEl.classList.remove('hidden');
}

function startGame() {
  score = 0;
  matchedPairs = 0;
  resetTurn();
  updateHUD();
  gameOverEl.classList.add('hidden');
  boardEl.innerHTML = '';

  const deck = shuffle([...SYMBOLS, ...SYMBOLS]);
  deck.forEach((symbol) => {
    boardEl.appendChild(createCard(symbol));
  });
}

restartBtn.addEventListener('click', startGame);

startGame();
