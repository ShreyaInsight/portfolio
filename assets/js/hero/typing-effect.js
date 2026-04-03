document.addEventListener('DOMContentLoaded', function () {
  const phrases = [
    'Systems Administrator',
    'Cloud Enthusiast',
    'Linux Lover',
    'Tech Explorer',
    'Problem Solver',
    'Murgis Enthusiast'
  ];

  const element = document.querySelector('.typing-effect');
  if (!element) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let cursorVisible = true;
  const typingSpeed = 100;
  const pauseTime = 1200;

  function renderCurrentPhrase() {
    const phrase = phrases[phraseIndex];
    element.innerHTML = phrase.substring(0, charIndex) + '<span class="typing-cursor">' + (cursorVisible ? '|' : '&nbsp;') + '</span>';
  }

  function pickNextPhrase() {
    let nextIndex = phraseIndex;
    while (nextIndex === phraseIndex) {
      nextIndex = Math.floor(Math.random() * phrases.length);
    }
    phraseIndex = nextIndex;
    charIndex = 0;
  }

  function type() {
    const phrase = phrases[phraseIndex];

    if (charIndex <= phrase.length) {
      renderCurrentPhrase();
      charIndex += 1;
      window.setTimeout(type, typingSpeed);
      return;
    }

    window.setTimeout(function () {
      pickNextPhrase();
      type();
    }, pauseTime);
  }

  window.setInterval(function () {
    cursorVisible = !cursorVisible;
  }, 500);

  type();
});
