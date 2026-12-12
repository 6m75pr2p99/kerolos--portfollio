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
let currentLanguage = "en";

function toggleLanguage() {
    const german = currentLanguage === "en";

    const translations = {
        nav: german
            ? ["Startseite", "Über mich", "Ausbildung", "Fähigkeiten", "Projekte", "Kontakt"]
            : ["Home", "About", "Education", "Skills", "Projects", "Contact"],

        welcome: german ? "WILLKOMMEN IN MEINER DIGITALEN WELT" : "WELCOME TO MY DIGITAL WORLD",
        typing: german ? "WEBENTWICKLER" : "WEB DEVELOPER",
        tagline: german
            ? "Die Zukunft gestalten, eine Codezeile nach der anderen."
            : "Building the future, one line of code at a time.",
        explore: german ? "Meine Projekte ansehen" : "Explore My Work",

        aboutTitle: german ? "ÜBER MICH" : "ABOUT ME",
        about: german
            ? [
                "Ich bin Kerolos und studiere Informatik. Ich interessiere mich für Programmierung und Technologie.",
                "Ich lerne derzeit Webentwicklung und verbessere meine Programmierkenntnisse.",
                "Mein Ziel ist es, ein professioneller Entwickler zu werden und kreative digitale Lösungen zu entwickeln."
            ]
            : [
                "I'm Kerolos, a Computer Science student interested in programming and technology.",
                "I'm currently learning web development and improving my coding skills.",
                "My goal is to become a professional developer and build creative digital solutions."
            ],

        educationTitle: german ? "MEINE AUSBILDUNG" : "MY EDUCATION",
        academy: german ? "New Cairo Akademie" : "New Cairo Academy",
        computer: german ? "Informatik" : "Computer Science",
        department: german ? "Fachrichtung Informationssysteme" : "Information Systems Department",
        graduation: german ? "Voraussichtlicher Abschluss: 2027" : "Expected Graduation: 2027",

        skillsTitle: german ? "MEINE FÄHIGKEITEN" : "MY SKILLS",
        skillsDescription: german
            ? "Meine aktuelle Lernreise in Programmierung und Technologie."
            : "My current learning journey in programming and technology.",

        projectsTitle: german ? "MEINE PROJEKTE" : "MY PROJECTS",
        projectsDescription: german ? "Meine Lernprojekte und kreativen Experimente." : "My learning projects and creative experiments.",

projectNames: german
    ? [
        "Meine erste Website",
        "JavaScript-Projekt",
        "Demnächst",
        "Fußballanalyse-App",
        "Deutsch-Lern-App"
    ]
    : [
        "My First Website",
        "JavaScript Project",
        "Coming Soon",
        "Football Analytics App",
        "German Learning App"
    ],

projectDescriptions: german
    ? [
        "Meine persönliche Portfolio-Website, erstellt mit HTML und CSS.",
        "Ein Anfängerprojekt zum Üben von JavaScript.",
        "Weitere kreative Projekte und Programmierexperimente.",
        "Eine App zur Analyse von Fußballspielern anhand von Videos und Statistiken.",
        "Eine App zum Deutschlernen mit Wortschatz, Grammatik und Aussprache."
    ]
    : [
        "My personal portfolio website built using HTML and CSS.",
        "A beginner project to practice JavaScript.",
        "More creative projects and programming experiments.",
        "A football performance analysis app using video and statistics.",
        "A language learning app for German vocabulary, grammar and pronunciation."
    ],
        projectNames: german
            ? ["Meine erste Website", "JavaScript-Projekt", "Demnächst", "Fußballanalyse-App", "Deutsch-Lern-App"]
            : ["My First Website", "JavaScript Project", "Coming Soon", "Football Analytics App", "German Learning App"],

        projectDescriptions: german
            ? [
                "Meine persönliche Portfolio-Website, erstellt mit HTML und CSS.",
                "Ein Anfängerprojekt zum Üben von JavaScript und interaktiven Funktionen.",
                "Weitere kreative Projekte und Programmierexperimente.",
                "Eine App zur Analyse von Fußballspielern anhand von Videos und Statistiken.",
                "Eine App zum Deutschlernen mit Wortschatz, Grammatik und Aussprache."
            ]
            : [
                "My personal portfolio website built using HTML and CSS.",
                "A beginner project to practice JavaScript and interactive features.",
                "More creative projects and programming experiments.",
                "A football performance analysis app using video and statistics.",
                "A language learning app for German vocabulary, grammar and pronunciation."
            ],

        contactTitle: german ? "KONTAKT" : "CONTACT ME",
        contactIntro: german
            ? "Hast du ein Projekt oder eine Gelegenheit? Kontaktiere mich gerne."
            : "Have a project or an opportunity? Feel free to contact me.",
        email: german ? "Schreib mir" : "Email Me",
        whatsapp: german ? "WhatsApp kontaktieren" : "WhatsApp Me"
    };

    const navLinks = document.querySelectorAll("nav a");
    translations.nav.forEach((text, i) => {
        if (navLinks[i]) navLinks[i].textContent = text;
    });

    document.querySelector(".welcome").textContent = translations.welcome;
    document.querySelector("#typing").textContent = translations.typing;
    document.querySelector(".home-description").textContent = translations.tagline;
    document.querySelector(".main-button").textContent = translations.explore;

    document.querySelector("#about h2").textContent = translations.aboutTitle;
    document.querySelectorAll(".about-content p").forEach((p, i) => {
        if (translations.about[i]) p.textContent = translations.about[i];
    });

    document.querySelector("#education h2").textContent = translations.educationTitle;
    document.querySelector(".education-card h3").textContent = translations.academy;
    document.querySelector(".education-card h4").textContent = translations.computer;
    document.querySelectorAll(".education-card p")[0].textContent = translations.department;
    document.querySelectorAll(".education-card p")[1].textContent = translations.graduation;

    document.querySelector("#skills h2").textContent = translations.skillsTitle;
    document.querySelector("#skills .section-description").textContent = translations.skillsDescription;

    document.querySelector("#projects h2").textContent = translations.projectsTitle;
    document.querySelector("#projects .section-description").textContent = translations.projectsDescription;
document.querySelectorAll(".project-card").forEach((card, i) => {
    if (translations.projectNames[i]) {
        card.querySelector("h3").textContent = translations.projectNames[i];
    }

    if (translations.projectDescriptions[i]) {
        card.querySelector("p").textContent = translations.projectDescriptions[i];
    }
});
    document.querySelectorAll(".project-card").forEach((card, i) => {
        if (translations.projectNames[i]) {
            card.querySelector("h3").textContent = translations.projectNames[i];
        }
        if (translations.projectDescriptions[i]) {
            card.querySelector("p").textContent = translations.projectDescriptions[i];
        }
    });

    document.querySelector("#contact h2").textContent = translations.contactTitle;
    document.querySelector(".contact-intro").textContent = translations.contactIntro;

    const contactButtons = document.querySelectorAll(".contact-btn");
    if (contactButtons[0]) contactButtons[0].textContent = translations.email;
    if (contactButtons[1]) contactButtons[1].textContent = translations.whatsapp;

    const button = document.querySelector("#languageBtn");
    button.textContent = german ? "🇬🇧 English" : "🇩🇪 Deutsch";

    document.documentElement.lang = german ? "de" : "en";
    currentLanguage = german ? "de" : "en";
}
let currentLanguage = "en";

function toggleLanguage() {
    const german = currentLanguage === "en";

    const translations = {
        nav: german
            ? ["Startseite", "Über mich", "Ausbildung", "Fähigkeiten", "Projekte", "Kontakt"]
            : ["Home", "About", "Education", "Skills", "Projects", "Contact"],

        welcome: german ? "WILLKOMMEN IN MEINER DIGITALEN WELT" : "WELCOME TO MY DIGITAL WORLD",
        typing: german ? "WEBENTWICKLER" : "WEB DEVELOPER",
        tagline: german ? "Die Zukunft gestalten, eine Codezeile nach der anderen." : "Building the future, one line of code at a time.",
        explore: german ? "Meine Projekte ansehen" : "Explore My Work",

        aboutTitle: german ? "ÜBER MICH" : "ABOUT ME",
        about: german
            ? [
                "Ich bin Kerolos und studiere Informatik. Ich interessiere mich für Programmierung und Technologie.",
                "Ich lerne derzeit Webentwicklung und verbessere meine Programmierkenntnisse.",
                "Mein Ziel ist es, ein professioneller Entwickler zu werden und kreative digitale Lösungen zu entwickeln."
            ]
            : [
                "I'm Kerolos, a Computer Science student interested in programming and technology.",
                "I'm currently learning web development and improving my coding skills.",
                "My goal is to become a professional developer and build creative digital solutions."
            ],

        educationTitle: german ? "MEINE AUSBILDUNG" : "MY EDUCATION",
        academy: german ? "New Cairo Akademie" : "New Cairo Academy",
        computer: german ? "Informatik" : "Computer Science",
        department: german ? "Fachrichtung Informationssysteme" : "Information Systems Department",
        graduation: german ? "Voraussichtlicher Abschluss: 2027" : "Expected Graduation: 2027",

        skillsTitle: german ? "MEINE FÄHIGKEITEN" : "MY SKILLS",
        skillsDescription: german ? "Meine aktuelle Lernreise in Programmierung und Technologie." : "My current learning journey in programming and technology.",

        projectsTitle: german ? "MEINE PROJEKTE" : "MY PROJECTS",
        projectsDescription: german ? "Meine Lernprojekte und kreativen Experimente." : "My learning projects and creative experiments.",

        contactTitle: german ? "KONTAKT" : "CONTACT ME",
        contactIntro: german ? "Hast du ein Projekt oder eine Gelegenheit? Kontaktiere mich gerne." : "Have a project or an opportunity? Feel free to contact me.",
        email: german ? "Schreib mir" : "Email Me",
        whatsapp: german ? "WhatsApp kontaktieren" : "WhatsApp Me"
    };

    const navLinks = document.querySelectorAll("nav a");
    translations.nav.forEach((text, i) => {
        if (navLinks[i]) navLinks[i].textContent = text;
    });

    document.querySelector(".welcome").textContent = translations.welcome;
    document.querySelector("#typing").textContent = translations.typing;
    document.querySelector(".home-description").textContent = translations.tagline;
    document.querySelector(".main-button").textContent = translations.explore;

    document.querySelector("#about h2").textContent = translations.aboutTitle;
    document.querySelectorAll(".about-content p").forEach((p, i) => {
        if (translations.about[i]) p.textContent = translations.about[i];
    });

    document.querySelector("#education h2").textContent = translations.educationTitle;
    document.querySelector(".education-card h3").textContent = translations.academy;
    document.querySelector(".education-card h4").textContent = translations.computer;
    document.querySelectorAll(".education-card p")[0].textContent = translations.department;
    document.querySelectorAll(".education-card p")[1].textContent = translations.graduation;

    document.querySelector("#skills h2").textContent = translations.skillsTitle;
    document.querySelector("#skills .section-description").textContent = translations.skillsDescription;

    document.querySelector("#projects h2").textContent = translations.projectsTitle;
    document.querySelector("#projects .section-description").textContent = translations.projectsDescription;

    document.querySelector("#contact h2").textContent = translations.contactTitle;
    document.querySelector(".contact-intro").textContent = translations.contactIntro;

    const contactButtons = document.querySelectorAll(".contact-btn");
    if (contactButtons[0]) contactButtons[0].textContent = translations.email;
    if (contactButtons[1]) contactButtons[1].textContent = translations.whatsapp;

    const button = document.querySelector("#languageBtn");
    button.textContent = german ? "🇬🇧 English" : "🇩🇪 Deutsch";

    document.documentElement.lang = german ? "de" : "en";
    currentLanguage = german ? "de" : "en";
}
