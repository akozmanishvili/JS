'use strict';

const score1 = document.querySelector(`#score--0`);
const score2 = document.getElementById(`score--1`);
const diceEl = document.querySelector(`.dice`);
const currentScore1 = document.getElementById(`current--0`);
const currentScore2 = document.getElementById(`current--1`);
const btnRoll = document.querySelector(`.btn--roll`);
const btnNew = document.querySelector(`.btn--new`);
const btnHold = document.querySelector(`.btn--hold`);
const player1 = document.querySelector(`player--0`);
const player2 = document.querySelector(`player--1`);

let scores, activePlayer, playing, currentScore;

function init() {
  scores = [0, 0];
  currentScore1.textContent = 0;
  activePlayer = 0;
  currentScore = 0;
  currentScore2.textContent = 0;
  score1.textContent = 0;
  score2.textContent = 0;
  playing = true;

  if (!diceEl.classList.contains(`hidden`)) {
    diceEl.classList.add(`hidden`);
  }

  document.querySelector(`.player--0`).classList.remove(`player--winner`);
  document.querySelector(`.player--1`).classList.remove(`player--winner`);
  document.querySelector(`.player--0`).classList.add(`player--active`);
  document.querySelector(`.player--1`).classList.remove(`player--active`);
}

init();

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.remove(`player--active`);
  activePlayer = activePlayer === 0 ? 1 : 0;
  document
    .querySelector(`.player--${activePlayer}`)
    .classList.add(`player--active`);
};

btnRoll.addEventListener(`click`, function () {
  if (playing) {
    let diceNum = Math.trunc(Math.random() * 6) + 1;
    diceEl.classList.remove(`hidden`);

    switch (diceNum) {
      case 1:
        diceEl.src = `dice-1.png`;
        break;
      case 2:
        diceEl.src = `dice-2.png`;
        break;
      case 3:
        diceEl.src = `dice-3.png`;
        break;
      case 4:
        diceEl.src = `dice-4.png`;
        break;
      case 5:
        diceEl.src = `dice-5.png`;
        break;
      case 6:
        diceEl.src = `dice-6.png`;
        break;
    }

    if (diceNum !== 1) {
      currentScore += diceNum;
      document.getElementById(`current--${activePlayer}`).textContent =
        currentScore;
    } else {
      switchPlayer();
    }
  }
});

btnHold.addEventListener(`click`, function () {
  if (playing) {
    scores[activePlayer] += currentScore;

    document.getElementById(`score--${activePlayer}`).textContent =
      scores[activePlayer];

    if (scores[activePlayer] >= 50) {
      diceEl.classList.add(`hidden`);
      document
        .querySelector(`.player--${activePlayer}`)
        .classList.add(`player--winner`);

      document
        .querySelector(`.player--${activePlayer}`)
        .classList.remove(`player--active`);
      playing = false;
    } else {
      switchPlayer();
    }
  }
});

btnNew.addEventListener(`click`, function () {
  init();
});
