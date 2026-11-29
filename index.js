function showMessage() {
    alert("Thanks for visiting my portfolio!");
}

// Light and Dark Mode
function toggleTheme() {
    document.body.classList.toggle("light-mode");

    let button = document.getElementById("themeBtn");

    if (document.body.classList.contains("light-mode")) {
        button.innerText = "🌙 Dark Mode";
    } else {
        button.innerText = "☀️ Light Mode";
    }
}

// Contact Form
let contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("This demo contact form is not connected yet. No message was sent.");

        contactForm.reset();
    });
}

// Back to Top
function goToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Changing Text Animation
const messages = [
    "Beginner Web Developer",
    "HTML & CSS Learner",
    "JavaScript Learner"
];

let messageIndex = 0;

const typingElement = document.getElementById("typingText");

if (typingElement) {
    setInterval(function() {
        messageIndex = (messageIndex + 1) % messages.length;

        typingElement.innerText = messages[messageIndex];

    }, 2000);
}