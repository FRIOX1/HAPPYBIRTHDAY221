// MUSIC PLAYER
function playSong(file) {
  const audio = document.getElementById('audio-player');
  audio.src = file;
  audio.play();
}

// COUNTDOWN TIMER
const partyDate = new Date("Apr 21, 2027 00:00:00").getTime();
const timer = document.getElementById("timer");

setInterval(() => {
  const now = new Date().getTime();
  const distance = partyDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  timer.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;

  if (distance < 0) {
    timer.innerHTML = "🎉 It's Party Time! 🎉";
  }
}, 1000);

// PUZZLE GAME (simple shuffle grid)
const canvas = document.getElementById("puzzleCanvas");
const ctx = canvas.getContext("2d");
const img = new Image();
img.src = "images/couple2.png";

let gridSize = 3;
let tiles = [];
let tileSize = canvas.width / gridSize;

img.onload = drawPuzzle;

function drawPuzzle() {
  tileSize = canvas.width / gridSize;
  tiles = Array.from({ length: gridSize * gridSize }, (_, i) => i);
  shuffleArray(tiles);
  render();
}

function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

function render() {
  for (let i = 0; i < gridSize * gridSize; i++) {
    const sx = (tiles[i] % gridSize) * tileSize;
    const sy = Math.floor(tiles[i] / gridSize) * tileSize;
    const dx = (i % gridSize) * tileSize;
    const dy = Math.floor(i / gridSize) * tileSize;

    ctx.drawImage(img, sx, sy, tileSize, tileSize, dx, dy, tileSize, tileSize);
  }
}

document.getElementById("shuffle").addEventListener("click", () => {
  shuffleArray(tiles);
  render();
});
