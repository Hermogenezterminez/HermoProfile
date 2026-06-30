// ============== FIREBASE CONFIG ==============
const firebaseConfig = {
  apiKey: "AIzaSyCHabx2D8aPxmaAzgtlGsKtic0IZFAlwXQ",
  authDomain: "hermos-portfolio.firebaseapp.com",
  projectId: "hermos-portfolio",
  storageBucket: "hermos-portfolio.firebasestorage.app",
  messagingSenderId: "568672293556",
  appId: "1:568672293556:web:9c72eb64eac6d5aa4c3de1",
  measurementId: "G-K98BRV0DY4"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// ============== PRELOADER ==============
window.addEventListener('load', () => {
    document.getElementById('preloader').classList.add('hidden');
});

// ============== DARK/LIGHT MODE WITH LOCAL STORAGE ==============
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light');
    themeToggle.textContent = '🌙';
} else {
    themeToggle.textContent = '☀';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light');
    if (body.classList.contains('light')) {
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    } else {
        themeToggle.textContent = '☀';
        localStorage.setItem('theme', 'dark');
    }
});

// ============== HAMBURGER MENU ==============
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ============== ACTIVE NAV LINK ON SCROLL ==============
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-item');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active');
        }
    });
    const backToTop = document.getElementById('backToTop');
    if (pageYOffset > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

// ============== SMOOTH SCROLL ==============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

document.getElementById('backToTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ============== TYPING ANIMATION ==============
const typingElement = document.getElementById('typing');
const text = "BSCS 4A | Graduating Computer Science Student";
let index = 0;

function typeText() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeText, 60);
    }
}
typingElement.textContent = '';
typeText();

// ============== SKILL BAR ANIMATION ON SCROLL ==============
const skillSection = document.getElementById('skills');
const skillBars = document.querySelectorAll('.fill');
const percentLabels = document.querySelectorAll('.skill-percent');
let animated = false;

function animateSkills() {
    if (animated) return;
    const triggerBottom = window.innerHeight * 0.8;
    const sectionTop = skillSection.getBoundingClientRect().top;
    if (sectionTop < triggerBottom) {
        skillBars.forEach((bar, idx) => {
            const width = bar.dataset.width;
            bar.style.width = width + '%';
            let start = 0;
            const end = parseInt(width);
            const duration = 1500;
            const increment = end / (duration / 30);
            const timer = setInterval(() => {
                start += increment;
                if (start >= end) {
                    start = end;
                    clearInterval(timer);
                }
                percentLabels[idx].textContent = Math.floor(start) + '%';
            }, 30);
        });
        animated = true;
    }
}

window.addEventListener('scroll', animateSkills);

// ============== PROJECT MODALS ==============
const projectsData = [
    {
        title: 'Smart Waste Segregation System',
        description: 'An IoT-powered trash bin that uses sensors and machine learning to automatically classify waste into recyclable, organic, and non-recyclable categories. Built with Arduino, Python, and a mobile app for monitoring.',
        tech: ['Arduino', 'Python', 'TensorFlow', 'React Native'],
        image: 'https://via.placeholder.com/600x300?text=Smart+Waste+System',
        live: '#',
        github: '#'
    },
    {
        title: 'Bus Ticket Information System',
        description: 'A full-stack web application that manages bus routes, fares, and seat reservations. Features real-time seat availability, payment integration, and an admin dashboard.',
        tech: ['Java', 'Spring Boot', 'MySQL', 'React'],
        image: 'https://via.placeholder.com/600x300?text=Bus+Ticket+System',
        live: '#',
        github: '#'
    },
    {
        title: 'Portfolio Website',
        description: 'The very portfolio you are viewing! A responsive, interactive personal site with dark/light mode, particle effects, and smooth animations. Built with vanilla HTML, CSS, and JavaScript.',
        tech: ['HTML5', 'CSS3', 'JavaScript'],
        image: 'https://via.placeholder.com/600x300?text=Portfolio+Website',
        live: '#',
        github: '#'
    }
];

const projectCards = document.querySelectorAll('.project-card');
const projectModal = document.getElementById('projectModal');
const closeModalBtns = document.querySelectorAll('.close-modal');

projectCards.forEach((card, index) => {
    card.addEventListener('click', () => {
        const project = projectsData[index];
        document.getElementById('modalImage').src = project.image;
        document.getElementById('modalTitle').textContent = project.title;
        document.getElementById('modalDescription').textContent = project.description;
        const techDiv = document.getElementById('modalTech');
        techDiv.innerHTML = project.tech.map(t => `<span>${t}</span>`).join('');
        document.getElementById('modalLive').href = project.live;
        document.getElementById('modalGitHub').href = project.github;
        projectModal.classList.add('active');
    });
});

closeModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    });
});

window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// ============== HIRE ME FORM -> FIRESTORE (cloud database) ==============
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const hireModal = document.getElementById('hireModal');

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
        formFeedback.style.display = 'block';
        formFeedback.textContent = '❌ Please fill all fields.';
        formFeedback.style.color = '#f87171';
        return;
    }

    try {
        // Save to Firestore 'contacts' collection
        await db.collection('contacts').add({
            name,
            email,
            message,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });

        formFeedback.style.display = 'block';
        formFeedback.textContent = '✅ Message sent successfully!';
        formFeedback.style.color = '#38bdf8';
        contactForm.reset();
        setTimeout(() => {
            hireModal.classList.remove('active');
            formFeedback.style.display = 'none';
        }, 2000);
    } catch (error) {
        console.error('Firestore error:', error);
        formFeedback.style.display = 'block';
        formFeedback.textContent = '❌ Something went wrong. Try again.';
        formFeedback.style.color = '#f87171';
    }
});

// ============== HIRE ME BUTTON OPENS MODAL ==============
document.getElementById('hireMeBtn').addEventListener('click', () => {
    hireModal.classList.add('active');
});

// ============== MORE ABOUT ME MODAL ==============
const aboutModal = document.getElementById('aboutModal');
document.getElementById('moreAboutBtn').addEventListener('click', () => {
    aboutModal.classList.add('active');
});

// ============== DOWNLOAD CV (dummy) ==============
document.getElementById('downloadCV').addEventListener('click', () => {
    const dummyContent = 'This is a placeholder for Hermogenez CV.\nDownload the real file when available.';
    const blob = new Blob([dummyContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Hermogenez_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// ============== PARTICLE CANVAS BACKGROUND ==============
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];

function resizeCanvas() {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.8;
        this.speedY = (Math.random() - 0.5) * 0.8;
    }
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;
    }
    draw() {
        ctx.fillStyle = '#38bdf8';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const particleCount = Math.floor(width * height / 8000);
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}
initParticles();

function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {
            const dx = particles[a].x - particles[b].x;
            const dy = particles[a].y - particles[b].y;
            const distance = Math.sqrt(dx*dx + dy*dy);
            if (distance < 100) {
                ctx.strokeStyle = `rgba(56,189,248,${0.2 - distance/500})`;
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    connectParticles();
    requestAnimationFrame(animateParticles);
}
animateParticles();

window.addEventListener('resize', () => {
    resizeCanvas();
    initParticles();
});