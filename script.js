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
