const phrases = [
    "Systems Administrator",
    "Cloud Enthusiast",
    "Linux Lover",
    "Tech Explorer",
    "Problem Solver",
    "Murgis Enthusiast",
];

const el = document.querySelector('.typing-effect');
let phraseIndex = 0;
let charIndex = 0;
let typingSpeed = 100;
let pauseTime = 1200;
let cursorVisible = true;

function type() {
    if (!el) return;
    const phrase = phrases[phraseIndex];
    if (charIndex <= phrase.length) {
        el.innerHTML = phrase.substring(0, charIndex) + '<span class="typing-cursor">' + (cursorVisible ? '|' : '&nbsp;') + '</span>';
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(() => {
            // Pick a new random phrase index different from the current
            let nextIndex;
            do {
                nextIndex = Math.floor(Math.random() * phrases.length);
            } while (nextIndex === phraseIndex);
            phraseIndex = nextIndex;
            charIndex = 0;
            type();
        }, pauseTime);
    }
}

// Blinking cursor effect
setInterval(() => {
    cursorVisible = !cursorVisible;
}, 500);

type();
