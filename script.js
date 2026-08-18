const continueBtn = document.getElementById("continueBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const buttonArea = document.getElementById("buttonArea");

function changeScreen(currentId, nextId) {
  document.getElementById(currentId).classList.remove("active");
  document.getElementById(nextId).classList.add("active");
}

continueBtn.addEventListener("click", () => {
  changeScreen("welcome", "question");
});

let noClicks = 0;

noBtn.addEventListener("click", () => {
  noClicks++;

  const scale = Math.max(0, 1 - noClicks * 0.14);
  noBtn.style.transform = `scale(${scale})`;

  const maxX = Math.max(70, window.innerWidth - 170);
  const maxY = Math.max(80, window.innerHeight - 120);

  noBtn.style.position = "fixed";
  noBtn.style.zIndex = "10";
  noBtn.style.left = `${Math.random() * maxX + 20}px`;
  noBtn.style.top = `${Math.random() * maxY + 20}px`;

  if (noClicks >= 7) {
    noBtn.style.opacity = "0";
    noBtn.style.pointerEvents = "none";
  }
});

yesBtn.addEventListener("click", () => {
  changeScreen("question", "success");
  startConfetti();
});

function startConfetti() {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#ff9fbb", "#9bcfee", "#b8a4e9", "#ffe27a", "#ffffff"];
  const pieces = [];

  for (let i = 0; i < 180; i++) {
    pieces.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      size: Math.random() * 8 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      speed: Math.random() * 4 + 2,
      angle: Math.random() * 360,
      rotation: Math.random() * 0.15 - 0.075
    });
  }

  let animationId;
  const startTime = Date.now();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    pieces.forEach((piece) => {
      piece.y += piece.speed;
      piece.angle += piece.rotation;

      ctx.save();
      ctx.translate(piece.x, piece.y);
      ctx.rotate(piece.angle);
      ctx.fillStyle = piece.color;
      ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size);
      ctx.restore();
    });

    if (Date.now() - startTime < 2000) {
      animationId = requestAnimationFrame(animate);
    } else {
      cancelAnimationFrame(animationId);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  animate();
}
