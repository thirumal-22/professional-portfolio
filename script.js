
// ========================================
// 1. ANIMATION PREFERENCE
// ========================================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ========================================
// 2. PROFESSIONAL ROLE TYPING ANIMATION
// ========================================

const roles = [
    "Aspiring ML Engineer",
    "AI Enthusiast",
    "Data Science Enthusiast",
    "Python Developer",
    "Computer Vision Enthusiast"
];

const typingText = document.getElementById("typing-text");

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRole() {

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typingText.textContent = currentRole.substring(0, charIndex);

    let speed = isDeleting ? 45 : 85;

    if (!isDeleting && charIndex === currentRole.length) {

        isDeleting = true;
        speed = 1800;

    } else if (isDeleting && charIndex === 0) {

        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        speed = 350;

    }

    setTimeout(typeRole, speed);

}

if (!reducedMotion) {
    typingText.textContent = "";
    typeRole();
}


// ========================================
// 3. MONITOR CODING ANIMATION
// ========================================

const codeElement = document.getElementById("code-text");

const codeSnippets = [

`# Hello, World!

class Developer:
    def __init__(self):
        self.name = "Thirumala Raju"
        self.role = "ML Engineer"
        self.skills = ["Python", "AI"]

    def build(self):
        return "Intelligent Solutions"

me = Developer()
print(me.build())`,

`# Machine Learning Workflow

from sklearn.model_selection import (
    train_test_split
)

def workflow():
    steps = [
        "Data Preparation",
        "Model Training",
        "Evaluation"
    ]
    return steps

print(workflow())`,

`# My Development Philosophy

skills = [
    "Machine Learning",
    "Computer Vision",
    "Data Science",
    "Web Development"
]

for skill in skills:
    print(skill)

# Learn. Build. Improve.
print("Keep learning!")`

];


// Escape HTML characters before highlighting

function escapeHTML(text) {

    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

}


// Basic Python syntax highlighting

function highlightCode(code) {

    const pattern =
        /#[^\n]*|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|\b(?:class|def|return|from|import|for|in|self)\b|\b(?:print|__init__|build|workflow|train_test_split)\b/g;

    let output = "";
    let lastIndex = 0;

    for (const match of code.matchAll(pattern)) {

        output += escapeHTML(
            code.slice(lastIndex, match.index)
        );

        const token = match[0];
        let className;

        if (token.startsWith("#")) {

            className = "code-comment";

        } else if (
            token.startsWith('"') ||
            token.startsWith("'")
        ) {

            className = "code-string";

        } else if (
            /^(class|def|return|from|import|for|in|self)$/.test(token)
        ) {

            className = "code-keyword";

        } else {

            className = "code-function";

        }

        output +=
            `<span class="${className}">${escapeHTML(token)}</span>`;

        lastIndex = match.index + token.length;

    }

    output += escapeHTML(code.slice(lastIndex));

    return output;

}


let snippetIndex = 0;
let codeIndex = 0;

function typeCode() {

    const currentCode = codeSnippets[snippetIndex];

    if (codeIndex <= currentCode.length) {

        const visibleCode = currentCode.substring(0, codeIndex);

        codeElement.innerHTML = highlightCode(visibleCode);

        codeIndex++;

        setTimeout(typeCode, 28);

    } else {

        setTimeout(() => {

            codeIndex = 0;

            snippetIndex =
                (snippetIndex + 1) % codeSnippets.length;

            codeElement.textContent = "";

            typeCode();

        }, 3500);

    }

}

if (reducedMotion) {

    codeElement.innerHTML = highlightCode(codeSnippets[0]);

} else {

    typeCode();

}


// ========================================
// 4. MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

function closeMenu() {

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';

}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


// ========================================
// 5. SCROLL REVEAL ANIMATION
// ========================================

const revealElements = document.querySelectorAll(".reveal");

if (!reducedMotion && "IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.remove("pending");
                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.1
        }

    );

    revealElements.forEach(element => {

        element.classList.add("pending");

        revealObserver.observe(element);

    });

}


// ========================================
// 6. ACTIVE NAVIGATION ON SCROLL
// ========================================

const sections = document.querySelectorAll("main section[id]");
const navigationItems = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    let currentSection = "home";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 160) {

            currentSection = section.id;

        }

    });

    if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
    ) {
        currentSection = "contact";
    }

    navigationItems.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${currentSection}`;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

window.addEventListener("scroll", updateActiveLink, {
    passive: true
});

updateActiveLink();


// ========================================
// 7. CONTACT FORM
// ========================================

const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    const status = document.getElementById("form-status");

    if (!name || !email || !subject || !message) {

        status.textContent = "Please complete all fields.";

        return;

    }

    const emailBody =
        `Name: ${name}\nEmail: ${email}\n\n${message}`;

    const mailtoLink =
        `mailto:thirumalkummari62@gmail.com` +
        `?subject=${encodeURIComponent(subject)}` +
        `&body=${encodeURIComponent(emailBody)}`;

    status.textContent =
        "Opening your email application. Please send the email there.";

    window.location.href = mailtoLink;

});


// ========================================
// 8. AUTOMATIC COPYRIGHT YEAR
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();
