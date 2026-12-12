/* =========================
   TYPING ANIMATION
========================= */

const typingElement = document.getElementById("typing");

const words = [
    "WEB DEVELOPER",
    "PROGRAMMER",
    "TECH ENTHUSIAST",
    "FUTURE SOFTWARE DEVELOPER"
];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeeffect() {

    const currentWord = words[wordIndex];

    if (isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, letterIndex - 1);

        letterIndex--;

    } else {

        typingElement.textContent =
            currentWord.substring(0, letterIndex + 1);

        letterIndex++;

    }

    let speed = isDeleting ? 50 : 100;

    if (!isDeleting && letterIndex === currentWord.length) {

        speed = 1500;
        isDeleting = true;

    } else if (isDeleting && letterIndex === 0) {

        isDeleting = false;

        wordIndex++;

        if (wordIndex === words.length) {
            wordIndex = 0;
        }

        speed = 500;

    }

    setTimeout(typeeffect, speed);

}

typeeffect();


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
    "#about, #education, #skills, #projects, #contact, .project-card, .education-card, .skill"
);

const revealObserver = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-active");

            }

        });

    },

    {
        threshold: 0.1
    }

);


revealElements.forEach(function(element) {

    element.classList.add("reveal");

    revealObserver.observe(element);

});