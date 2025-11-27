const btn = document.getElementById('openBtn');
const music = document.getElementById('bgMusic');
const canvas = document.getElementById('hearts');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let hearts = [];

btn.addEventListener('click', () => {
  document.querySelector('.message').innerText = 'Chúc bạn luôn xinh đẹp, rạng rỡ và hạnh phúc! 🌸💐';
  music.play();
  spawnHearts();
});

function spawnHearts() {
  for (let i = 0; i < 100; i++) {
    hearts.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 10 + 5,
      speedY: Math.random() * 1 + 0.5,
      color: `rgba(255,${Math.random() * 150 + 100},${Math.random() * 150 + 150},0.8)`
    });
  }
  animate();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  hearts.forEach(h => {
    ctx.beginPath();
    ctx.fillStyle = h.color;
    ctx.arc(h.x, h.y, h.size, 0, Math.PI * 2);
    ctx.fill();
    h.y -= h.speedY;
    if (h.y < -10) h.y = canvas.height + 10;
  });
  requestAnimationFrame(animate);
}
