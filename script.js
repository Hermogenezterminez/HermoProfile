// Dark / Light Mode Toggle
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
        themeToggle.textContent = "🌙";
    } else {
        themeToggle.textContent = "☀";
    }
});

// Typing Animation
const typingElement = document.getElementById("typing");
const text = "BSCS 4A | Graduating Computer Science Student";
let index = 0;

function typeText() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 60);
    }
}

typeText();

// Skill Bar Animation
const skillBars = document.querySelectorAll(".fill");

window.addEventListener("load", () => {
    skillBars.forEach(bar => {
        bar.style.width = bar.dataset.width;
    });
});

// Fade-in Animation on Scroll
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.2
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.8s ease";
    observer.observe(card);
});