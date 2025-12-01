// Screen Navigation
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
}

// Show HomeScreen by default
showScreen('homeScreen');

// Affirmations
const affirmations = [
  "I speak with confidence!",
  "My voice matters!",
  "I improve every day!",
  "I am strong and confident!",
  "I inspire others with my words!"
];

function showAffirmation() {
  const text = affirmations[Math.floor(Math.random() * affirmations.length)];
  document.getElementById('affirmationText').innerText = text;
}

// Games
const sentences = [
  "I can do this confidently!",
  "My voice is clear and strong!",
  "I am improving every day!",
  "I can speak without fear!",
  "I inspire others with my words!"
];

function nextSentence() {
  const text = sentences[Math.floor(Math.random() * sentences.length