alert("JavaScript is working!");
document.addEventListener("DOMContentLoaded", function () {

    // 1. Typing Animation

    const typingElement = document.getElementById("typing");

    let currentLanguage = "en";
    let typingTimer;
    let typingIndex = 0;

    const typingWords = {
        en: ["WEB DEVELOPER", "PROGRAMMER", "CREATIVE THINKER"],
        de: ["WEBENTWICKLER", "PROGRAMMIERER", "KREATIVER DENKER"]
    };

    function startTyping() {
        if (!typingElement) return;

        clearTimeout(typingTimer);

        const words = typingWords[currentLanguage];
        let wordIndex = 0;
        let deleting = false;
        typingIndex = 0;

        function type() {
            const word = words[wordIndex];

            if (!deleting) {
                typingIndex++;
                typingElement.textContent = word.substring(0, typingIndex);

                if (typingIndex === word.length) {
                    deleting = true;
                    typingTimer = setTimeout(type, 1200);
                    return;
                }
            } else {
                typingIndex--;
                typingElement.textContent = word.substring(0, typingIndex);

                if (typingIndex === 0) {
                    deleting = false;
                    wordIndex = (wordIndex + 1) % words.length;
                }
            }

            typingTimer = setTimeout(type, deleting ? 45 : 100);
        }

        type();
    }

    startTyping();


    // 2. Scroll Animation

    const revealElements = document.querySelectorAll(
        "section, .project-card, .education-card, .skill"
    );

    if ("IntersectionObserver" in window) {
        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("reveal-active");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        revealElements.forEach(function (element) {
            element.classList.add("reveal");
            revealObserver.observe(element);
        });
    } else {
        revealElements.forEach(function (element) {
            element.classList.add("reveal-active");
        });
    }


    // 3. Translations

    const translations = {
        en: {
            nav: ["Home", "About", "Education", "Skills", "Projects", "Contact"],
            welcome: "WELCOME TO MY DIGITAL WORLD",
            tagline: "Building the future, one line of code at a time.",
            explore: "Explore My Work",
            aboutTitle: "ABOUT ME",
            about: [
                "I'm Kerolos, a Computer Science student interested in programming and technology.",
                "I'm currently learning web development and improving my coding skills.",
                "My goal is to become a professional developer and build creative digital solutions."
            ],
            educationTitle: "MY EDUCATION",
            academy: "New Cairo Academy",
            computer: "Computer Science",
            department: "Information Systems Department",
            graduation: "Expected Graduation: 2027",
            skillsTitle: "MY SKILLS",
            skillsDescription: "My current learning journey in programming and technology.",
            projectsTitle: "MY PROJECTS",
            projectsDescription: "My learning projects and creative experiments.",
            projectNames: [
                "My First Website",
                "JavaScript Project",
                "Coming Soon",
                "Football Analytics App",
                "German Learning App"
            ],
            projectDescriptions: [
                "My personal portfolio website built using HTML and CSS.",
                "A beginner project to practice JavaScript and interactive features.",
                "More creative projects and programming experiments.",
                "A football performance analysis app using video and statistics to evaluate players, identify strengths and suggest improvements.",
                "A language learning app designed to help beginners learn German vocabulary, grammar, pronunciation and conversations."
            ],
            contactTitle: "CONTACT ME",
            contactIntro: "Have a project or an opportunity? Feel free to contact me.",
            email: "Email Me",
            whatsapp: "WhatsApp Me"
        },

        de: {
            nav: ["Startseite", "Über mich", "Ausbildung", "Fähigkeiten", "Projekte", "Kontakt"],
            welcome: "WILLKOMMEN IN MEINER DIGITALEN WELT",
            tagline: "Die Zukunft gestalten, eine Codezeile nach der anderen.",
            explore: "Meine Projekte ansehen",
            aboutTitle: "ÜBER MICH",
            about: [
                "Ich bin Kerolos und studiere Informatik. Ich interessiere mich für Programmierung und Technologie.",
                "Ich lerne derzeit Webentwicklung und verbessere meine Programmierkenntnisse.",
                "Mein Ziel ist es, ein professioneller Entwickler zu werden und kreative digitale Lösungen zu entwickeln."
            ],
            educationTitle: "MEINE AUSBILDUNG",
            academy: "New Cairo Akademie",
            computer: "Informatik",
            department: "Fachrichtung Informationssysteme",
            graduation: "Voraussichtlicher Abschluss: 2027",
            skillsTitle: "MEINE FÄHIGKEITEN",
            skillsDescription: "Meine aktuelle Lernreise in Programmierung und Technologie.",
            projectsTitle: "MEINE PROJEKTE",
            projectsDescription: "Meine Lernprojekte und kreativen Experimente.",
            projectNames: [
                "Meine erste Website",
                "JavaScript-Projekt",
                "Demnächst",
                "Fußballanalyse-App",
                "Deutsch-Lern-App"
            ],
            projectDescriptions: [
                "Meine persönliche Portfolio-Website, erstellt mit HTML und CSS.",
                "Ein Anfängerprojekt zum Üben von JavaScript und interaktiven Funktionen.",
                "Weitere kreative Projekte und Programmierexperimente.",
                "Eine App zur Analyse von Fußballspielern anhand von Videos und Statistiken.",
                "Eine App zum Deutschlernen mit Wortschatz, Grammatik, Aussprache und Gesprächen."
            ],
            contactTitle: "KONTAKT",
            contactIntro: "Hast du ein Projekt oder eine Gelegenheit? Kontaktiere mich gerne.",
            email: "Schreib mir",
            whatsapp: "WhatsApp kontaktieren"
        }
    };


    // 4. Change Language

    function toggleLanguage() {

        currentLanguage = currentLanguage === "en" ? "de" : "en";

        const t = translations[currentLanguage];

        document.querySelectorAll("nav a").forEach(function (link, index) {
            if (t.nav[index]) link.textContent = t.nav[index];
        });

        const welcome = document.querySelector(".welcome");
        if (welcome) welcome.textContent = t.welcome;

        const tagline = document.querySelector(".home-description");
        if (tagline) tagline.textContent = t.tagline;

        const explore = document.querySelector(".main-button");
        if (explore) explore.textContent = t.explore;

        const aboutTitle = document.querySelector("#about h2");
        if (aboutTitle) aboutTitle.textContent = t.aboutTitle;

        document.querySelectorAll(".about-content p").forEach(function (p, index) {
            if (t.about[index]) p.textContent = t.about[index];
        });

        const educationTitle = document.querySelector("#education h2");
        if (educationTitle) educationTitle.textContent = t.educationTitle;

        const academy = document.querySelector(".education-card h3");
        if (academy) academy.textContent = t.academy;

        const computer = document.querySelector(".education-card h4");
        if (computer) computer.textContent = t.computer;

        const educationParagraphs = document.querySelectorAll(".education-card p");

        if (educationParagraphs[0]) educationParagraphs[0].textContent = t.department;
        if (educationParagraphs[1]) educationParagraphs[1].textContent = t.graduation;

        const skillsTitle = document.querySelector("#skills h2");
        if (skillsTitle) skillsTitle.textContent = t.skillsTitle;

        const skillsDescription = document.querySelector("#skills .section-description");
        if (skillsDescription) skillsDescription.textContent = t.skillsDescription;

        const projectsTitle = document.querySelector("#projects h2");
        if (projectsTitle) projectsTitle.textContent = t.projectsTitle;

        const projectsDescription = document.querySelector("#projects .section-description");
        if (projectsDescription) projectsDescription.textContent = t.projectsDescription;

        document.querySelectorAll(".project-card").forEach(function (card, index) {
            const title = card.querySelector("h3");
            const description = card.querySelector("p");

            if (title && t.projectNames[index]) title.textContent = t.projectNames[index];
            if (description && t.projectDescriptions[index]) description.textContent = t.projectDescriptions[index];
        });

        const contactTitle = document.querySelector("#contact h2");
        if (contactTitle) contactTitle.textContent = t.contactTitle;

        const contactIntro = document.querySelector(".contact-intro");
        if (contactIntro) contactIntro.textContent = t.contactIntro;

        const contactButtons = document.querySelectorAll(".contact-btn");

        if (contactButtons[0]) contactButtons[0].textContent = t.email;
        if (contactButtons[1]) contactButtons[1].textContent = t.whatsapp;

        const languageButton = document.getElementById("languageBtn");

        if (languageButton) {
            languageButton.textContent =
                currentLanguage === "de" ? "🇬🇧 English" : "🇩🇪 Deutsch";
        }

        document.documentElement.lang = currentLanguage;

        startTyping();
    }

    // Make the function available to the HTML button
    window.toggleLanguage = toggleLanguage;

});
