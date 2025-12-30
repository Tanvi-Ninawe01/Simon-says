// script.js
const buttons = document.querySelectorAll('.button');
const messageElement = document.getElementById('message');
const levelElement = document.getElementById('level');
const scoreElement = document.getElementById('score');
const startButton = document.getElementById('start-button');
const colors = ['red', 'green', 'yellow', 'blue'];

let gameSequence = [];
let playerSequence = [];
let level = 0;
let score = 0;
let canClick = false;

function updateScore() {
    scoreElement.textContent = `Score: ${score}`;
}

function getRandomColor() {
    return colors[Math.floor(Math.random() * colors.length)];
}

function flashButton(color) {
    const button = document.querySelector(`[data-color="${color}"]`);
    button.classList.add('active');
    setTimeout(() => {
        button.classList.remove('active');
    }, 500);
}

async function playSequence() {
    canClick = false;
    for (const color of gameSequence) {
        await new Promise(resolve => {
            flashButton(color);
            setTimeout(resolve, 750);
        });
    }
    messageElement.textContent = "Your turn!";
    playerSequence = [];
    canClick = true;
}

function handleButtonClick(event) {
    if (!canClick) return;

    const clickedColor = event.target.dataset.color;
    flashButton(clickedColor);
    playerSequence.push(clickedColor);

    if (playerSequence.length === gameSequence.length) {
        checkSequence();
    } else if (playerSequence[playerSequence.length - 1] !== gameSequence[playerSequence.length - 1]) {
        gameOver();
    }
}

function checkSequence() {
    for (let i = 0; i < gameSequence.length; i++) {
        if (gameSequence[i] !== playerSequence[i]) {
            gameOver();
            return;
        }
    }
    score += gameSequence.length; // Increase score based on the length of the correct sequence
    updateScore();
    setTimeout(nextLevel, 1000);
}

function nextLevel() {
    level++;
    levelElement.textContent = `Level: ${level}`;
    messageElement.textContent = "Simon's turn!";
    gameSequence.push(getRandomColor());
    setTimeout(playSequence, 1000);
}

function startGame() {
    level = 0;
    score = 0;
    levelElement.textContent = `Level: ${level}`;
    updateScore();
    messageElement.textContent = "Get ready...";
    gameSequence = [];
    playerSequence = [];
    setTimeout(nextLevel, 1500);
}

function gameOver() {
    messageElement.textContent = `Game Over! You reached level ${level} with a score of ${score}. Press Start to try again.`;
    canClick = false;
}

buttons.forEach(button => {
    button.addEventListener('click', handleButtonClick);
});

startButton.addEventListener('click', startGame);