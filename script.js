// Typing Animation

const text = "CSE - Data Science Student";
const typingText = document.getElementById("typing-text");

let index = 0;

function typeText() {
    if (typingText && index < text.length) {
        typingText.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 80);
    }
}

typeText();


// Scroll Reveal Animation

const sections = document.querySelectorAll(
    "#about, #skills, #education, #learning, #projects, #contact"
);

sections.forEach(section => {
    section.classList.add("reveal");
});

function revealSections() {
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealSections);
window.addEventListener("load", revealSections);


// Active Navbar Link

const navLinks = document.querySelectorAll("nav ul li a");
const pageSections = document.querySelectorAll("section[id]");

function updateActiveLink() {
    let currentSection = "home";

    pageSections.forEach(section => {
        if (section.getBoundingClientRect().top <= 200) {
            currentSection = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.toggle(
            "active-link",
            link.getAttribute("href") === "#" + currentSection
        );
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);


// Back To Top Button

const topButton = document.getElementById("top-btn");

if (topButton) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 400) {
            topButton.classList.add("show");
        } else {
            topButton.classList.remove("show");
        }
    });

    topButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}