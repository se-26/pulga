// PARTÍCULAS
(function() {
  const container = document.getElementById('particles');
  const colors = ['#7B2FBE','#A855F7','#C084FC','#E9D5FF','#ffffff'];
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 10 + 4;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      animation-duration:${Math.random()*14+10}s;
      animation-delay:${Math.random()*12}s;
      opacity:0;
      box-shadow:0 0 6px rgba(168,85,247,0.5);
    `;
    container.appendChild(p);
  }
})();

// SCROLL REVEAL
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || 0);
      setTimeout(() => el.classList.add('revealed'), delay);
      observer.unobserve(el);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.card').forEach((el, i) => {
  el.dataset.delay = i * 100;
  observer.observe(el);
});
document.querySelectorAll('.photo-frame').forEach((el, i) => {
  el.dataset.delay = i * 120;
  observer.observe(el);
});
document.querySelectorAll('.lyrics-text, .lyrics-dedication, .finale-title, .finale-sub, .finale-firma, .confetti-btn').forEach(el => {
  observer.observe(el);
});

// MÚSICA
let isPlaying = false;
const audio     = document.getElementById('bgMusic');
const playIcon  = document.getElementById('playIcon');
const vinyl     = document.getElementById('vinyl');
const equalizer = document.getElementById('equalizer');

function toggleMusic() {
  if (isPlaying) {
    audio.pause();
    playIcon.textContent = '▶';
    vinyl.classList.remove('playing');
    equalizer.classList.add('eq-paused');
  } else {
    audio.play().catch(() => {});
    playIcon.textContent = '⏸';
    vinyl.classList.add('playing');
    equalizer.classList.remove('eq-paused');
  }
  isPlaying = !isPlaying;
}

// CONFETTI
function launchConfetti() {
  const colors = ['#7B2FBE','#A855F7','#C084FC','#E9D5FF','#ffffff','#9333EA','#6D28D9'];
  for (let i = 0; i < 160; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const size = Math.random() * 14 + 5;
    const round = Math.random() > 0.5;
    piece.style.cssText = `
      left:${Math.random()*100}vw;
      width:${size}px;
      height:${round ? size : size*0.4}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${round ? '50%' : '2px'};
      animation-duration:${Math.random()*2+2}s;
      animation-delay:${Math.random()*1.5}s;
      transform:rotate(${Math.random()*360}deg);
    `;
    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
  setTimeout(() => {
    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('div');
      piece.className = 'confetti-piece';
      const size = Math.random() * 10 + 4;
      piece.style.cssText = `
        left:${Math.random()*100}vw;
        width:${size}px; height:${size}px;
        background:${colors[Math.floor(Math.random()*colors.length)]};
        border-radius:50%;
        animation-duration:${Math.random()*2+2.5}s;
        animation-delay:${Math.random()}s;
      `;
      document.body.appendChild(piece);
      piece.addEventListener('animationend', () => piece.remove());
    }
  }, 600);
}

// Tecla espacio = confetti
document.addEventListener('keydown', e => {
  if (e.code === 'Space') { e.preventDefault(); launchConfetti(); }
});