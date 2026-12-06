const intro = document.getElementById('envelopeIntro');
const openBtn = document.getElementById('openEnvelopeBtn');
const tapBtn = document.getElementById('tapOpen');
const music = document.getElementById('weddingMusic');
const musicBtn = document.getElementById('musicToggle');
let musicStarted = false;

document.body.classList.add('locked');

async function openInvitation(){
  if (intro.classList.contains('opening')) return;
  intro.classList.add('opening');
  // Start audio only after the visitor's tap; browsers block unsolicited autoplay.
  startMusic();
  window.setTimeout(() => {
    intro.classList.add('dismissed');
    document.body.classList.remove('locked');
    document.getElementById('home').scrollIntoView({behavior:'smooth',block:'start'});
  }, 2050);
}
openBtn.addEventListener('click', openInvitation);
tapBtn.addEventListener('click', openInvitation);

async function startMusic(){
  try{
    music.volume = 0.42;
    await music.play();
    musicStarted = true;
    musicBtn.textContent = 'Ⅱ';
    musicBtn.classList.add('is-playing');
    musicBtn.setAttribute('aria-label','Pause wedding music');
    musicBtn.title = 'Pause wedding music';
  }catch(e){
    musicBtn.textContent = '♫';
  }
}
function pauseMusic(){
  music.pause();
  musicBtn.textContent = '♫';
  musicBtn.classList.remove('is-playing');
  musicBtn.setAttribute('aria-label','Play wedding music');
  musicBtn.title = 'Play wedding music';
}
musicBtn.addEventListener('click',()=>music.paused ? startMusic() : pauseMusic());

const observer = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
