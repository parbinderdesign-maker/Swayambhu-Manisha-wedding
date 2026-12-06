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


// English / Nepali language switcher
const translations = {
  en: {
    topLabel:'A WEDDING INVITATION', invited:"You're Invited", introSubtitle:'A Celebration of Love & Togetherness',
    openInvitation:'Open wedding invitation', previewLabel:"YOU'RE CORDIALLY INVITED", previewNames:'Swayambhu <i>&amp;</i> Manisha', previewDate:'MANGSIR 25 · 2083 B.S.',
    tapOpen:'Tap to Open Invitation', motto:'Two hearts. Two families. One beautiful beginning.', heroKicker:'TOGETHER WITH OUR FAMILIES', groomName:'Swayambhu', brideName:'Manisha', familySurname:'Kunwar',
    heroMessage:'joyfully invite you to celebrate our wedding', saveDate:'SAVE THE DATE', dateLarge:'Mangsir 25, 2083 BS', heroScroll:'OUR CELEBRATION AWAITS',
    storyKicker:'A CELEBRATION OF LOVE', storyTitle:'Two hearts, one beautiful journey.',
    storyCopy:'With the love and blessings of our families, we joyfully invite you to join us as we begin a new chapter together. Your presence will make our celebration truly memorable.',
    groomLabel:'THE GROOM', groomFull:'Swayambhu Kunwar', groomParents:'Son of Late Tek Nar Singh Kunwar<br>&amp; Mrs. Ishwari Kunwar',
    brideLabel:'THE BRIDE', brideFull:'Manisha Kunwar', brideParents:'Daughter of Mr. Dhruv Kunwar<br>&amp; Mrs. Sabitri Raskota (Kunwar)',
    eventsKicker:'SAVE THE DATES', eventsTitle:'Wedding Celebrations', weddingLabel:'THE WEDDING CEREMONY', weddingDate:'Friday, 25 Mangsir 2083 B.S.', weddingTime:'10:15 AM onwards',
    receptionLabel:'RECEPTION &amp; FEAST', receptionDate:'Sunday, 27 Mangsir 2083 B.S.', receptionTime:'3:00 PM – 6:00 PM', viewLocation:'VIEW LOCATION ↗',
    closingScript:'Your presence is our present', closingTitle:"We can't wait to celebrate with you.", closingCopy:'With warm regards,<br><strong>Ishwari Kunwar &amp; the Kunwar Family</strong>', footerNote:'MADE WITH LOVE · POKHARA, NEPAL'
  },
  ne: {
    topLabel:'विवाहको निमन्त्रणा', invited:'हार्दिक निमन्त्रणा', introSubtitle:'प्रेम र आत्मीयताको सुन्दर उत्सव',
    openInvitation:'विवाहको निमन्त्रणा खोल्नुहोस्', previewLabel:'यहाँलाई हार्दिक निमन्त्रणा', previewNames:'स्वयम्भु <i>&amp;</i> मनिषा', previewDate:'मंसिर २५ · २०८३',
    tapOpen:'निमन्त्रणा खोल्न यहाँ थिच्नुहोस्', motto:'दुई मन, दुई परिवार, एउटा सुन्दर सुरुवात।', heroKicker:'आफ्ना परिवारजनसहित', groomName:'स्वयम्भु', brideName:'मनिषा', familySurname:'कुँवर',
    heroMessage:'हाम्रो विवाह समारोहमा यहाँलाई सादर निमन्त्रणा गर्दछौँ', saveDate:'मिति सुरक्षित राख्नुहोस्', dateLarge:'मंसिर २५, २०८३', heroScroll:'हाम्रो उत्सव यहाँलाई पर्खिरहेको छ',
    storyKicker:'प्रेमको उत्सव', storyTitle:'दुई मनको एउटै सुन्दर यात्रा।',
    storyCopy:'आफ्ना परिवारजनको माया र आशीर्वादसहित जीवनको नयाँ अध्याय सुरु गर्न लागेका हामी यस सुखद अवसरमा यहाँको गरिमामय उपस्थितिका लागि हार्दिक निमन्त्रणा गर्दछौँ। यहाँको उपस्थितिले हाम्रो खुसी अझ विशेष बन्नेछ।',
    groomLabel:'वर', groomFull:'स्वयम्भु कुँवर', groomParents:'स्व. टेक नरसिंह कुँवर तथा<br>श्रीमती ईश्वरी कुँवरका सुपुत्र',
    brideLabel:'वधू', brideFull:'मनिषा कुँवर', brideParents:'श्री ध्रुव कुँवर तथा<br>श्रीमती सावित्री रास्कोटी (कुँवर) की सुपुत्री',
    eventsKicker:'कार्यक्रमका मितिहरू', eventsTitle:'विवाह समारोह', weddingLabel:'विवाह समारोह', weddingDate:'शुक्रबार, मंसिर २५, २०८३', weddingTime:'बिहान १०:१५ बजेदेखि',
    receptionLabel:'स्वागत तथा भोज', receptionDate:'आइतबार, मंसिर २७, २०८३', receptionTime:'दिउँसो ३:०० देखि ६:०० बजेसम्म', viewLocation:'स्थान हेर्नुहोस् ↗',
    closingScript:'यहाँको उपस्थिति नै हाम्रो उपहार हो', closingTitle:'यहाँसँगै यो खुसी मनाउन हामी आतुर छौँ।', closingCopy:'सादर,<br><strong>ईश्वरी कुँवर तथा कुँवर परिवार</strong>', footerNote:'मायासहित · पोखरा, नेपाल'
  }
};
function setLanguage(language){
  const words = translations[language] || translations.en;
  document.documentElement.lang = language === 'ne' ? 'ne' : 'en';
  document.title = language === 'ne' ? 'स्वयम्भु र मनिषा | विवाहको निमन्त्रणा' : 'Swayambhu & Manisha | Wedding Invitation';
  document.documentElement.classList.toggle('nepali', language === 'ne');
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(words[key] !== undefined) el.innerHTML = words[key];
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el=>{
    const key = el.getAttribute('data-i18n-aria');
    if(words[key] !== undefined) el.setAttribute('aria-label', words[key]);
  });
  document.querySelectorAll('.language-option').forEach(btn=>{
    const active = btn.dataset.language === language;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', String(active));
  });
}
document.querySelectorAll('.language-option').forEach(btn=>btn.addEventListener('click',()=>setLanguage(btn.dataset.language)));
setLanguage('en');
