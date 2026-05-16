const button = document.getElementById('checkButton');
const select = document.getElementById('question');
const feedback = document.getElementById('feedback');
const challengeButton = document.getElementById('challengeButton');
const challengeAnswer = document.getElementById('challengeAnswer');

button.addEventListener('click', () => {
  const answer = select.value;

  if (!answer) {
    feedback.textContent = 'Choisissez une réponse avant de vérifier.';
    feedback.style.color = '#facc15';
    return;
  }

  if (answer === 'git init') {
    feedback.textContent = 'Bravo ! C’est la bonne commande pour initialiser un dépôt Git.';
    feedback.style.color = '#34d399';
  } else {
    feedback.textContent = 'Presque ! La commande correcte est "git init".';
    feedback.style.color = '#f87171';
  }
});

if (challengeButton && challengeAnswer) {
  challengeButton.addEventListener('click', () => {
    const isHidden = challengeAnswer.classList.toggle('hidden');
    challengeButton.textContent = isHidden ? 'Afficher la réponse' : 'Masquer la réponse';
  });
}
