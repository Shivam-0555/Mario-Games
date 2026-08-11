const player = document.getElementById("player");
const enemy = document.getElementById("enemy");
const coin = document.getElementById("coin");
const scoreElement = document.getElementById("score");
const livesElement = document.getElementById("lives");
const levelElement = document.getElementById("level");
const startScreen = document.getElementById("startScreen");
const gameOverScreen = document.getElementById("gameOver");
const levelComplete = document.getElementById("levelComplete");

const finalScore = document.getElementById("finalScore");
const jumpSound = document.getElementById("jumpSound");

let playerX = 120;
let playerY = 90;
let velocityY = 0;

let jumping = false;
let running = false;
let enemyX = window.innerWidth - 150;
let enemySpeed = 5;
let score = 0;
let lives = 3;
let level = 1;

let gameStarted = false;
let gameEnded = false;
const gravity = 0.8;
const jumpPower = 16;
const keys = {};

document.addEventListener("keydown", function(event) {

    keys[event.key] = true;

    if (!gameStarted || gameEnded) return;
    if (
        (event.key === "ArrowUp" ||
        event.key === " " ||
        event.key === "w") &&
        !jumping
    ) {
        jump();
    }
});

document.addEventListener("keyup", function(event) {

    keys[event.key] = false;
});
function startGame() {
 gameStarted = true;
    startScreen.classList.add("hidden");
    gameLoop();
}

function jump() {
    jumping = true;
    velocityY = jumpPower;
    jumpSound.currentTime = 0;
    jumpSound.play().catch(() => {});
}
function updatePlayer() {
    running = false;
    if (keys["ArrowLeft"] || keys["a"]) {
        playerX -= 6;
        running = true;
    }
    if (keys["ArrowRight"] || keys["d"]) {
        playerX += 6;
        running = true;
    }
    if (playerX < 0) {
        playerX = 0;
    }
    if (playerX > window.innerWidth - 70) {
        playerX = window.innerWidth - 70;
    }

    if (jumping) {
        playerY += velocityY;
        velocityY -= gravity;
        if (playerY <= 90) {
            playerY = 90;
            velocityY = 0;
            jumping = false;
        }
    }

    player.style.left = playerX + "px";
    player.style.bottom = playerY + "px";

    if (running && !jumping) {
        player.style.transform =
            "scaleX(" +
            (keys["ArrowLeft"] || keys["a"] ? "-1" : "1") +
            ")";
    }
}

function updateEnemy() {
    enemyX -= enemySpeed;
    if (enemyX < -100) {
        enemyX = window.innerWidth + 100;
        score += 10;
        scoreElement.innerText = score;
    }
    enemy.style.left = enemyX + "px";
    checkEnemyCollision();
}
function checkEnemyCollision() {
    const playerRect = player.getBoundingClientRect();
    const enemyRect = enemy.getBoundingClientRect();
    if (
        playerRect.left < enemyRect.right &&
        playerRect.right > enemyRect.left &&
        playerRect.top < enemyRect.bottom &&
        playerRect.bottom > enemyRect.top
    ) {

        if (jumping && playerRect.bottom < enemyRect.top + 35) {
            enemyX = window.innerWidth + 150;
            score += 20;
            scoreElement.innerText = score;
            velocityY = jumpPower;
        } else {
            loseLife();
        }
    }
}

function checkCoinCollision() {
    if (coin.style.display === "none") return;
    const playerRect = player.getBoundingClientRect();
    const coinRect = coin.getBoundingClientRect();
    if (
        playerRect.left < coinRect.right &&
        playerRect.right > coinRect.left &&
        playerRect.top < coinRect.bottom &&
        playerRect.bottom > coinRect.top
    ) {

        score += 50;
        scoreElement.innerText = score;
        coin.style.display = "none";
        setTimeout(() => {
            coin.style.display = "block";
            coin.style.right =
                Math.floor(Math.random() * 70 + 10) + "%";
            coin.style.bottom =
                Math.floor(Math.random() * 300 + 150) + "px";

        }, 1500);
    }
}

function loseLife() {
    lives--;
    livesElement.innerText = lives;
    playerX = 120;
    enemyX = window.innerWidth - 150;
    if (lives <= 0) {
        endGame();
    }
}
function checkLevel() {
    if (score >= level * 200) {
        levelComplete.classList.remove("hidden");
        gameEnded = true;
    }
}

function nextLevel() {
    level++;
    levelElement.innerText = level;
    enemySpeed += 2;
    levelComplete.classList.add("hidden");
    gameEnded = false;
}

function endGame() {
    gameEnded = true;
    finalScore.innerText = score;
    gameOverScreen.classList.remove("hidden");
}

function restartGame() {
    location.reload();
}

function gameLoop() {
    if (!gameStarted) return;
    if (!gameEnded) {
        updatePlayer();
        updateEnemy();
        checkCoinCollision();
        checkLevel();
    }
    requestAnimationFrame(gameLoop);
}
