
/* =========================================
   1. SLIDESHOW NAVIGATION
========================================= */

const sectionIds = [
    "home",
    "about",
    "education",
    "skills",
    "projects",
    "contact"
];

const sections = sectionIds.map(id =>
    document.getElementById(id)
);

const navLinks = document.querySelectorAll("nav a");

const backToTop = document.getElementById("backToTop");
const nextSection = document.getElementById("nextSection");

let currentIndex = 0;

function showSection(index, updateHistory = true) {

    if (index < 0 || index >= sections.length) return;

    const current = sections[index];

    if (!current) return;

    currentIndex = index;

    // Show and hide arrow buttons
    if (backToTop) {
        backToTop.classList.toggle("hidden", index === 0);
    }

    if (nextSection) {
        nextSection.classList.toggle(
            "hidden",
            index === sections.length - 1
        );
    }

    // Activate selected slide
    sections.forEach((section, i) => {

        if (!section) return;

        section.classList.toggle("active-slide", i === index);

        section.classList.remove("content-active");
    });

    // Update navigation
    navLinks.forEach(link => {

        link.classList.toggle(
            "active-link",
            link.getAttribute("href") === `#${sectionIds[index]}`
        );

    });

    // Reset section scroll
    current.scrollTop = 0;

    // Restart content animations
    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            current.classList.add("content-active");

        });

    });

    // Update browser history
    if (updateHistory) {
        history.pushState(null, "", `#${sectionIds[index]}`);
    }
}


/* =========================================
   2. NAVIGATION CLICK
========================================= */

navLinks.forEach(link => {

    link.addEventListener("click", event => {

        const id = link.getAttribute("href").substring(1);

        const index = sectionIds.indexOf(id);

        if (index === -1) return;

        event.preventDefault();

        if (index !== currentIndex) {
            showSection(index);
        }

    });

});


/* =========================================
   3. BROWSER BACK / FORWARD
========================================= */

window.addEventListener("popstate", () => {

    const id = location.hash.substring(1) || "home";

    const index = sectionIds.indexOf(id);

    showSection(index === -1 ? 0 : index, false);

});


/* =========================================
   4. INITIAL SLIDE
========================================= */

const initialId = location.hash.substring(1) || "home";

const initialIndex = sectionIds.indexOf(initialId);

showSection(initialIndex === -1 ? 0 : initialIndex, false);


/* =========================================
   5. TYPING EFFECT
========================================= */

const typingText = document.querySelector("#typing-text");

const words = [
    "Full Stack Developer",
    "Software Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    if (!deleting) {

        charIndex++;

        typingText.textContent = currentWord.substring(0, charIndex);

        if (charIndex === currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);

            return;
        }

    } else {

        charIndex--;

        typingText.textContent = currentWord.substring(0, charIndex);

        if (charIndex === 0) {

            deleting = false;

            wordIndex = (wordIndex + 1) % words.length;

        }

    }

    setTimeout(typeEffect, deleting ? 45 : 90);

}

typeEffect();


/* =========================================
   6. BACK TO TOP BUTTON
========================================= */

if (backToTop) {

    backToTop.addEventListener("click", () => {

        showSection(0);

    });

}


/* =========================================
   7. NEXT SECTION BUTTON
========================================= */

if (nextSection) {

    nextSection.addEventListener("click", () => {

        showSection(
            Math.min(currentIndex + 1, sections.length - 1)
        );

    });

}


/* =========================================
   8. KEYBOARD NAVIGATION
========================================= */

document.addEventListener("keydown", event => {

    if (
        ["INPUT", "TEXTAREA"].includes(
            document.activeElement.tagName
        )
    ) return;

    if (event.key === "ArrowDown") {

        showSection(
            Math.min(currentIndex + 1, sections.length - 1)
        );

    }

    if (event.key === "ArrowUp") {

        showSection(
            Math.max(currentIndex - 1, 0)
        );

    }

});
