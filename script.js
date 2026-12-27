// Kids Encyclopedia - Solar System
// Animated stars
const starsBox = document.getElementById('stars');
for (let i = 0; i < 140; i++) {
  const s = document.createElement('div');
  s.className = 'star';
  const size = Math.random() * 3 + 1;
  s.style.width = size + 'px';
  s.style.height = size + 'px';
  s.style.left = Math.random() * 100 + '%';
  s.style.top = Math.random() * 100 + '%';
  s.style.animationDelay = (Math.random() * 2) + 's';
  starsBox.appendChild(s);
}

const planets = [
  { name: 'Mercury', color: 'linear-gradient(135deg,#b8b0a6,#6e675f)', line: 'The smallest and fastest planet!', fact: 'Mercury is the closest planet to the Sun and zooms around it in only 88 days.' },
  { name: 'Venus', color: 'linear-gradient(135deg,#f2c879,#c97b2d)', line: 'The hottest planet!', fact: 'Venus is hotter than an oven and spins backwards compared to most planets.' },
  { name: 'Earth', color: 'linear-gradient(135deg,#4fc3f7,#2e7d32)', line: 'Our home planet!', fact: 'Earth is the only planet known to have life, oceans of water and air we can breathe.' },
  { name: 'Mars', color: 'linear-gradient(135deg,#ff8a65,#b71c1c)', line: 'The Red Planet!', fact: 'Mars looks red because of rusty dust. It has the tallest volcano in the solar system, Olympus Mons.' },
  { name: 'Jupiter', color: 'linear-gradient(135deg,#e0b48a,#a66a3f)', line: 'The biggest planet!', fact: 'Jupiter is so big that 1,300 Earths could fit inside it. Its Great Red Spot is a giant storm.' },
  { name: 'Saturn', color: 'linear-gradient(135deg,#f5deb3,#c2a15c)', line: 'The planet with rings!', fact: 'Saturn has beautiful rings made of ice and rock pieces.' },
  { name: 'Uranus', color: 'linear-gradient(135deg,#a7e8e0,#4db6ac)', line: 'The sideways planet!', fact: 'Uranus rolls around the Sun on its side, like a ball rolling on the floor.' },
  { name: 'Neptune', color: 'linear-gradient(135deg,#64b5f6,#1a237e)', line: 'The windiest planet!', fact: 'Neptune has the fastest winds in the solar system, faster than a racing car.' }
];

const grid = document.getElementById('planetGrid');
planets.forEach(p => {
  const card = document.createElement('article');
  card.className = 'card';
  card.innerHTML = '<div class="planet" style="background:' + p.color + '"></div><h3>' + p.name + '</h3><p>' + p.line + '</p>';
  card.addEventListener('click', () => {
    document.getElementById('planetFact').innerHTML = '<strong>' + p.name + ':</strong> ' + p.fact;
  });
  grid.appendChild(card);
});

const funFacts = [
  'The Sun is a star, and it is about 4.6 billion years old!',
  'One day on Venus is longer than one year on Venus!',
  'Footprints on the Moon can stay there for millions of years.',
  'Saturn would float in water because it is very light for its size!',
  'There are more stars in the universe than grains of sand on Earth.',
  'A year on Neptune lasts 165 Earth years!',
  'The Milky Way galaxy is shaped like a giant swirling pinwheel.'
];
document.getElementById('factBtn').addEventListener('click', () => {
  const fact = funFacts[Math.floor(Math.random() * funFacts.length)];
  document.getElementById('funFact').textContent = fact;
});

const quiz = [
  { q: 'Which planet is called the Red Planet?', options: ['Venus', 'Mars', 'Jupiter'], answer: 1 },
  { q: 'Which is the biggest planet?', options: ['Saturn', 'Earth', 'Jupiter'], answer: 2 },
  { q: 'What is the Sun?', options: ['A planet', 'A star', 'A moon'], answer: 1 },
  { q: 'Which planet has beautiful rings?', options: ['Saturn', 'Mercury', 'Mars'], answer: 0 },
  { q: 'Which galaxy do we live in?', options: ['Andromeda', 'Milky Way', 'Triangulum'], answer: 1 },
  { q: 'Which planet is our home?', options: ['Venus', 'Neptune', 'Earth'], answer: 2 }
];
let current = 0, score = 0, answered = false;
document.getElementById('total').textContent = quiz.length;

function showQuestion() {
  answered = false;
  document.getElementById('feedback').textContent = '';
  if (current >= quiz.length) {
    document.getElementById('question').textContent = '🎉 Quiz finished! You scored ' + score + ' out of ' + quiz.length + '. Great job, space explorer!';
    document.getElementById('options').innerHTML = '';
    return;
  }
  const item = quiz[current];
  document.getElementById('question').textContent = 'Question ' + (current + 1) + ': ' + item.q;
  const box = document.getElementById('options');
  box.innerHTML = '';
  item.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option';
    btn.textContent = option;
    btn.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      if (index === item.answer) {
        btn.classList.add('correct');
        score++;
        document.getElementById('feedback').textContent = '✅ Correct! Well done!';
      } else {
        btn.classList.add('wrong');
        document.getElementById('feedback').textContent = '❌ Oops! The correct answer is ' + item.options[item.answer] + '.';
      }
      document.getElementById('score').textContent = score;
    });
    box.appendChild(btn);
  });
}
document.getElementById('nextBtn').addEventListener('click', () => { current++; showQuestion(); });
showQuestion();

// Game 2: Match the Planet (memory cards)
const memoryEmojis = ['🌍','🔴','🪐','⭐','🌙','☀️'];
let firstCard = null, lockBoard = false, pairsFound = 0, moves = 0;
function startMemory() {
  firstCard = null; pairsFound = 0; moves = 0;
  document.getElementById('pairs').textContent = 0;
  document.getElementById('moves').textContent = 0;
  document.getElementById('memoryMsg').textContent = '';
  const cards = [...memoryEmojis, ...memoryEmojis].sort(() => Math.random() - 0.5);
  const gridBox = document.getElementById('memoryGrid');
  gridBox.innerHTML = '';
  cards.forEach(emoji => {
    const card = document.createElement('button');
    card.className = 'memory-card';
    card.textContent = '❓';
    card.dataset.emoji = emoji;
    card.addEventListener('click', () => {
      if (lockBoard || card.classList.contains('open') || card.classList.contains('matched')) return;
      card.textContent = emoji;
      card.classList.add('open');
      if (!firstCard) { firstCard = card; return; }
      moves++; document.getElementById('moves').textContent = moves;
      if (firstCard.dataset.emoji === emoji) {
        firstCard.classList.add('matched'); card.classList.add('matched');
        firstCard = null; pairsFound++;
        document.getElementById('pairs').textContent = pairsFound;
        if (pairsFound === 6) document.getElementById('memoryMsg').textContent = '🎉 You matched all planets in ' + moves + ' moves!';
      } else {
        lockBoard = true;
        const a = firstCard; firstCard = null;
        setTimeout(() => { a.textContent = '❓'; card.textContent = '❓'; a.classList.remove('open'); card.classList.remove('open'); lockBoard = false; }, 800);
      }
    });
    gridBox.appendChild(card);
  });
}
document.getElementById('memoryRestart').addEventListener('click', startMemory);
startMemory();

// Game 3: Guess the Planet from clues
const clues = [
  { clue: 'I am red and called the Red Planet. Who am I?', options: ['Mars','Venus','Earth'], answer: 0 },
  { clue: 'I have big beautiful rings around me. Who am I?', options: ['Jupiter','Saturn','Mercury'], answer: 1 },
  { clue: 'I am the biggest planet of all. Who am I?', options: ['Neptune','Earth','Jupiter'], answer: 2 },
  { clue: 'You live on me and I have oceans. Who am I?', options: ['Earth','Mars','Uranus'], answer: 0 },
  { clue: 'I am the hottest planet and spin backwards. Who am I?', options: ['Mercury','Venus','Saturn'], answer: 1 },
  { clue: 'I roll on my side around the Sun. Who am I?', options: ['Neptune','Jupiter','Uranus'], answer: 2 }
];
let clueIndex = 0, guessScore = 0, clueAnswered = false;
function showClue() {
  clueAnswered = false;
  document.getElementById('guessFeedback').textContent = '';
  if (clueIndex >= clues.length) {
    document.getElementById('clue').textContent = '🎉 Game finished! Your score is ' + guessScore + ' out of ' + clues.length;
    document.getElementById('guessOptions').innerHTML = '';
    return;
  }
  const item = clues[clueIndex];
  document.getElementById('clue').textContent = 'Clue: ' + item.clue;
  const box = document.getElementById('guessOptions'); box.innerHTML = '';
  item.options.forEach((option, index) => {
    const btn = document.createElement('button');
    btn.className = 'option'; btn.textContent = option;
    btn.addEventListener('click', () => {
      if (clueAnswered) return; clueAnswered = true;
      if (index === item.answer) { btn.classList.add('correct'); guessScore++; document.getElementById('guessFeedback').textContent = '✅ Correct!'; }
      else { btn.classList.add('wrong'); document.getElementById('guessFeedback').textContent = '❌ It was ' + item.options[item.answer] + '.'; }
      document.getElementById('guessScore').textContent = guessScore;
    });
    box.appendChild(btn);
  });
}
document.getElementById('guessNext').addEventListener('click', () => { clueIndex++; showClue(); });
showClue();

// Game 4: Catch the Star
let catchScore = 0, catchTimer = null, catchTimeLeft = 20;
const catchStar = document.getElementById('catchStar');
function moveStar() {
  const area = document.getElementById('catchArea');
  catchStar.style.left = Math.random() * (area.clientWidth - 70) + 'px';
  catchStar.style.top = Math.random() * (area.clientHeight - 70) + 'px';
}
catchStar.addEventListener('click', () => { catchScore++; document.getElementById('catchScore').textContent = catchScore; moveStar(); });
document.getElementById('catchStart').addEventListener('click', () => {
  catchScore = 0; catchTimeLeft = 20;
  document.getElementById('catchScore').textContent = 0;
  document.getElementById('catchTime').textContent = 20;
  document.getElementById('catchMsg').textContent = 'Go! Catch the star!';
  catchStar.style.display = 'block'; moveStar();
  clearInterval(catchTimer);
  catchTimer = setInterval(() => {
    catchTimeLeft--;
    document.getElementById('catchTime').textContent = catchTimeLeft;
    if (catchTimeLeft <= 0) {
      clearInterval(catchTimer);
      catchStar.style.display = 'none';
      document.getElementById('catchMsg').textContent = '⏰ Time up! You caught the star ' + catchScore + ' times!';
    }
  }, 1000);
});

// Learn about space topics - simple words for kids
const topics = [
  ['☀️ The Sun','The Sun is our nearest star. It is a huge ball of hot gas. It gives Earth light and heat, and plants need sunlight to grow.'],
  ['🌙 The Moon','The Moon goes around Earth. It does not make its own light, it reflects sunlight. Its shape looks different on different nights.'],
  ['🪨 Mercury','Mercury is the smallest planet and closest to the Sun. It has many craters, like the Moon.'],
  ['🌟 Venus','Venus is very hot and covered with thick clouds. It is the brightest planet we see in the sky.'],
  ['🌍 Earth','Earth is our home. It has water, air and land, so plants, animals and humans can live here.'],
  ['🔴 Mars','Mars is called the Red Planet because its dust looks red. Scientists send robots there to learn about it.'],
  ['🟠 Jupiter','Jupiter is the biggest planet. It has a giant storm called the Great Red Spot.'],
  ['🪐 Saturn','Saturn has beautiful rings made of ice and rock. It is a gas planet, not solid like Earth.'],
  ['🔵 Uranus','Uranus is a cold blue-green planet. It rolls on its side as it goes around the Sun.'],
  ['💙 Neptune','Neptune is far, cold and very windy. It is the last planet in our solar system.'],
  ['✨ Stars','Stars are huge balls of hot glowing gas. They look small because they are very far away.'],
  ['🌫️ Nebula','A nebula is a giant cloud of gas and dust in space. New stars are born inside nebulas.'],
  ['🌌 Galaxies','A galaxy is a huge family of stars, gas and dust. There are billions of galaxies in the universe.'],
  ['🥛 Milky Way','The Milky Way is our galaxy. Our Sun and all planets are inside it, with more than 100 billion stars.'],
  ['☄️ Asteroids and Comets','Asteroids are rocky pieces in space. Comets are icy balls that make a glowing tail when they come near the Sun.']
];
const topicSection = document.createElement('section');
topicSection.innerHTML = '<h2>📚 Learn About Space</h2>';
const topicGrid = document.createElement('div'); topicGrid.className = 'grid';
topics.forEach(topic => {
  const card = document.createElement('article'); card.className = 'card bounce';
  card.innerHTML = '<h3>' + topic[0] + '</h3><p>' + topic[1] + '</p>';
  topicGrid.appendChild(card);
});
topicSection.appendChild(topicGrid);
document.querySelector('main').appendChild(topicSection);

// Sound effects with Web Audio API - no sound files needed
let soundOn = true, audioCtx = null;
function playTone(freq, time, type, volume) {
  if (!soundOn) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
    osc.type = type || 'sine'; osc.frequency.value = freq;
    gain.gain.setValueAtTime(volume || 0.12, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + time);
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.start(); osc.stop(audioCtx.currentTime + time);
  } catch (e) { /* sound not supported */ }
}
function popSound() { playTone(620, 0.12, 'sine', 0.14); setTimeout(() => playTone(880, 0.12, 'sine', 0.1), 70); }
function correctSound() { [523,659,784].forEach((f,i) => setTimeout(() => playTone(f, 0.18, 'triangle', 0.14), i * 110)); }
function wrongSound() { playTone(220, 0.25, 'sawtooth', 0.07); setTimeout(() => playTone(180, 0.3, 'sawtooth', 0.07), 140); }
function chimeSound() { [1046,1318,1568].forEach((f,i) => setTimeout(() => playTone(f, 0.22, 'sine', 0.12), i * 80)); }
function whooshSound() { playTone(300, 0.18, 'sine', 0.06); setTimeout(() => playTone(520, 0.18, 'sine', 0.06), 80); }
const muteBtn = document.createElement('button');
muteBtn.textContent = '🔊 Sound On';
muteBtn.style.cssText = 'position:fixed;right:14px;bottom:14px;z-index:20;';
muteBtn.addEventListener('click', () => { soundOn = !soundOn; muteBtn.textContent = soundOn ? '🔊 Sound On' : '🔇 Sound Off'; if (soundOn) popSound(); });
document.body.appendChild(muteBtn);
document.addEventListener('click', event => {
  const el = event.target;
  if (el === muteBtn) return;
  if (el.id === 'catchStar') { chimeSound(); return; }
  if (el.classList && el.classList.contains('option')) { el.classList.contains('correct') ? correctSound() : wrongSound(); return; }
  if (el.closest && el.closest('.card')) { popSound(); return; }
  if (el.tagName === 'BUTTON') whooshSound();
});

// Real photos from NASA / Wikimedia Commons (public domain)
const wiki = name => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + name + '?width=700';
const spacePhotos = {
  Mercury: wiki('Mercury_in_color_-_Prockter07-edit1.jpg'),
  Venus: wiki('Venus-real_color.jpg'),
  Earth: wiki('The_Earth_seen_from_Apollo_17.jpg'),
  Mars: wiki('OSIRIS_Mars_true_color.jpg'),
  Jupiter: wiki('Jupiter_and_its_shrunken_Great_Red_Spot.jpg'),
  Saturn: wiki('Saturn_during_Equinox.jpg'),
  Uranus: wiki('Uranus2.jpg'),
  Neptune: wiki('Neptune_Full.jpg'),
  'The Sun': wiki('The_Sun_by_the_Atmospheric_Imaging_Assembly_of_NASA%27s_Solar_Dynamics_Observatory_-_20100819.jpg'),
  'The Moon': wiki('FullMoon2010.jpg'),
  Nebula: wiki('Orion_Nebula_-_Hubble_2006_mosaic_18000.jpg'),
  Galaxies: wiki('Andromeda_Galaxy_(with_h-alpha).jpg'),
  'Milky Way': wiki('Milky_Way_Night_Sky_Black_Rock_Desert_Nevada.jpg'),
  Stars: wiki('Hyades.jpg')
};
// put photo inside planet circle, gradient stays as fallback if image fails
document.querySelectorAll('#planetGrid .card').forEach(card => {
  const name = card.querySelector('h3').textContent.trim();
  const circle = card.querySelector('.planet');
  if (spacePhotos[name] && circle) {
    const img = document.createElement('img');
    img.src = spacePhotos[name]; img.alt = name + ' photo'; img.className = 'planet-photo'; img.loading = 'lazy';
    img.onerror = () => img.remove();
    circle.appendChild(img);
  }
});
// add photo on top of learn-topic cards and stars/galaxies cards
document.querySelectorAll('.card').forEach(card => {
  const heading = card.querySelector('h3'); if (!heading) return;
  const title = heading.textContent.replace(/[^a-zA-Z ]/g, '').trim();
  const key = Object.keys(spacePhotos).find(k => title.includes(k));
  if (key && !card.querySelector('.topic-photo')) {
    const img = document.createElement('img');
    img.src = spacePhotos[key]; img.alt = key + ' photo'; img.className = 'topic-photo'; img.loading = 'lazy';
    img.onerror = () => img.remove();
    card.prepend(img);
  }
});
