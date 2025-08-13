const canvas = document.getElementById("confettiCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let confetti = [];

function launchConfetti() {
  for (let i = 0; i < 150; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      color: `hsl(${Math.random() * 360}, 100%, 60%)`,
      vx: (Math.random() - 0.5) * 2,
      vy: Math.random() * -2
    });
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confetti.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.05;

    if (p.y > canvas.height || p.x < 0 || p.x > canvas.width) {
      confetti.splice(i, 1);
    }
  });
  requestAnimationFrame(drawConfetti);
}

launchConfetti();
drawConfetti();

function showPopup() {
  triggerConfettiBlast(); // 🎊
  spawnFloatingHeart();   // 💘
  document.getElementById("popup").style.display = "flex";
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function triggerConfettiBlast() {
  for (let i = 0; i < 200; i++) {
    setTimeout(() => {
      confetti.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 8 + 4,
        color: `hsl(${Math.random() * 360}, 100%, 60%)`,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * -5
      });
    }, i * 5);
  }
}

function spawnFloatingHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.innerHTML = "❤️";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 2500);
}