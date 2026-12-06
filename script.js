const detailsBtn = document.getElementById('detailsBtn');
const music = document.getElementById('weddingMusic');
const musicBtn = document.getElementById('musicToggle');
let musicStarted = false;

detailsBtn.addEventListener('click', () => {
  document.getElementById('details').scrollIntoView({ behavior: 'smooth' });
  // A visitor's tap/click allows browsers to start audio.
  if (!musicStarted) playMusic();
});

const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}), { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

async function playMusic() {
  try {
    music.volume = 0.45;
    await music.play();
    musicStarted = true;
    musicBtn.textContent = 'Ⅱ';
    musicBtn.setAttribute('aria-label', 'Pause wedding music');
    musicBtn.title = 'Pause wedding music';
    musicBtn.classList.add('is-playing');
  } catch (error) {
    // Some browsers require an explicit tap on the music button.
    musicBtn.textContent = '♫';
  }
}

function pauseMusic() {
  music.pause();
  musicBtn.textContent = '♫';
  musicBtn.setAttribute('aria-label', 'Play wedding music');
  musicBtn.title = 'Play wedding music';
  musicBtn.classList.remove('is-playing');
}

musicBtn.addEventListener('click', () => {
  if (music.paused) playMusic();
  else pauseMusic();
});
