const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const box = 10;
const canvasSize = canvas.width;

// ===== IMÁGENES =====
const background = new Image();
background.src = "images/adventureTime3.jpg";

const muffinImg = new Image();
muffinImg.src = "images/icons8-muffin-20.png";

// ===== JUEGO =====
let snake = [{ x: 150, y: 150 }];
let food = randomFood();
let dx = box;
let dy = 0;
let score = 0;
let speed = 100;

// ===== FUNCIONES =====
function randomFood() {
  return {
    x: Math.floor(Math.random() * (canvasSize / box)) * box,
    y: Math.floor(Math.random() * (canvasSize / box)) * box,
  };
}

function drawBackground() {
  ctx.drawImage(background, 0, 0, canvas.width, canvas.height);
}

function drawFood() {
  ctx.save();
  ctx.shadowColor = "#ffb703";
  ctx.shadowBlur = 15;

  ctx.drawImage(
    muffinImg,
    food.x - box / 2,
    food.y - box / 2,
    box * 2,
    box * 2,
  );

  ctx.restore();
}

function drawSnake() {
  snake.forEach((part, index) => {
    const hue = (index * 30 + Date.now() / 30) % 360;

    // === BOLITAS ARCOÍRIS ===
    ctx.beginPath();
    ctx.fillStyle = `hsl(${hue}, 100%, 60%)`;
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 10;
    ctx.arc(part.x + box / 2, part.y + box / 2, box / 2, 0, Math.PI * 2);
    ctx.fill();

    // === CUERNITO (solo en la cabeza) ===
    if (index === 0) {
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#ffd166"; // doradito

      ctx.beginPath();
      ctx.moveTo(part.x + box / 2, part.y - 6); // punta
      ctx.lineTo(part.x + box / 2 - 4, part.y + 4);
      ctx.lineTo(part.x + box / 2 + 4, part.y + 4);
      ctx.closePath();
      ctx.fill();
    }
  });

  ctx.shadowBlur = 0;
}

function collision(head) {
  return (
    head.x < 0 ||
    head.y < 0 ||
    head.x >= canvasSize ||
    head.y >= canvasSize ||
    snake.slice(1).some((p) => p.x === head.x && p.y === head.y)
  );
}

function resetGame() {
  alert(`Game Over 🌈\nPuntaje: ${score}`);
  snake = [{ x: 150, y: 150 }];
  dx = box;
  dy = 0;
  score = 0;
  scoreEl.textContent = score;
}

function draw() {
  drawBackground();
  drawFood();
  drawSnake();

  const head = {
    x: snake[0].x + dx,
    y: snake[0].y + dy,
  };

  if (collision(head)) {
    resetGame();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreEl.textContent = score;
    food = randomFood();
  } else {
    snake.pop();
  }
}

// ===== CONTROLES TECLADO =====
document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" && dy === 0) {
    dx = 0;
    dy = -box;
  }
  if (e.key === "ArrowDown" && dy === 0) {
    dx = 0;
    dy = box;
  }
  if (e.key === "ArrowLeft" && dx === 0) {
    dx = -box;
    dy = 0;
  }
  if (e.key === "ArrowRight" && dx === 0) {
    dx = box;
    dy = 0;
  }
});

// ===== CONTROLES TÁCTILES =====
document.getElementById("up").addEventListener("click", () => {
  if (dy === 0) {
    dx = 0;
    dy = -box;
  }
});

document.getElementById("down").addEventListener("click", () => {
  if (dy === 0) {
    dx = 0;
    dy = box;
  }
});

document.getElementById("left").addEventListener("click", () => {
  if (dx === 0) {
    dx = -box;
    dy = 0;
  }
});

document.getElementById("right").addEventListener("click", () => {
  if (dx === 0) {
    dx = box;
    dy = 0;
  }
});

// ===== INICIO =====
setInterval(draw, speed);
