const detailsBtn = document.getElementById('detailsBtn');
const music = document.getElementById('weddingMusic');
const musicBtn = document.getElementById('musicToggle');
const envelopeIntro = document.getElementById('envelopeIntro');
const openEnvelopeBtn = document.getElementById('openEnvelopeBtn');
let musicStarted = false;

document.body.classList.add('envelope-locked');

openEnvelopeBtn.addEventListener('click', async () => {
  if (envelopeIntro.classList.contains('opening')) return;
  envelopeIntro.classList.add('opening');
  // This click is a direct user gesture, so browsers may allow music playback.
  await playMusic();
  window.setTimeout(() => {
    envelopeIntro.classList.add('dismissed');
    document.body.classList.remove('envelope-locked');
    document.getElementById('home').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1550);
});

detailsBtn.addEventListener('click', () => {
  document.getElementById('details').scrollIntoView({ behavior: 'smooth' });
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
    music.volume = 0.42;
    await music.play();
    musicStarted = true;
    musicBtn.textContent = 'Ⅱ';
    musicBtn.setAttribute('aria-label', 'Pause wedding music');
    musicBtn.title = 'Pause wedding music';
    musicBtn.classList.add('is-playing');
  } catch (error) {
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
