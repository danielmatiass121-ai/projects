// Particle Background System
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let particles = [];
const particleCount = 80;

function initCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2;
        this.alpha = Math.random() * 0.5 + 0.2;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 242, 255, ${this.alpha})`;
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.update();
        p.draw();
    });
    
    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(0, 242, 255, ${0.1 * (1 - distance/150)})`;
                ctx.lineWidth = 0.5;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(particles[j].x, particles[j].y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animateParticles);
}

// Profile Persistence
const nameElement = document.getElementById('user-name');
const gradeElement = document.getElementById('user-grade');
const imageElement = document.getElementById('profile-image');
const imageBtn = document.getElementById('profile-img-btn');
const imageInput = document.getElementById('image-upload');

function loadProfile() {
    const savedName = localStorage.getItem('userName');
    const savedGrade = localStorage.getItem('userGrade');
    const savedImg = localStorage.getItem('userImage');

    if (savedName) nameElement.innerText = savedName;
    if (savedGrade) gradeElement.innerText = savedGrade;
    if (savedImg) imageElement.src = savedImg;
}

function saveProfile() {
    localStorage.setItem('userName', nameElement.innerText);
    localStorage.setItem('userGrade', gradeElement.innerText);
}

nameElement.addEventListener('input', saveProfile);
gradeElement.addEventListener('input', saveProfile);

imageBtn.addEventListener('click', () => imageInput.click());

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            const dataUrl = event.target.result;
            imageElement.src = dataUrl;
            localStorage.setItem('userImage', dataUrl);
        };
        reader.readAsDataURL(file);
    }
});

// Fibonacci Logic
const fibInput = document.getElementById('fib-input');
const fibBtn = document.getElementById('gen-btn');
const fibOutput = document.getElementById('fib-output');

function generateFibonacci() {
    const n = parseInt(fibInput.value);
    if (isNaN(n) || n < 1) {
        fibOutput.innerText = "Please enter a valid positive number.";
        return;
    }

    let a = 0, b = 1;
    let sequence = [];
    
    for (let i = 0; i < n; i++) {
        sequence.push(a);
        let temp = a;
        a = b;
        b = temp + b;
    }

    fibOutput.innerText = sequence.join(', ');
    
    // Tiny animation effect
    fibOutput.style.color = '#fff';
    setTimeout(() => {
        fibOutput.style.color = 'var(--neon-cyan)';
    }, 300);
}

fibBtn.addEventListener('click', generateFibonacci);
fibInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') generateFibonacci();
});

// Orientation/Resize Handling
window.addEventListener('resize', () => {
    initCanvas();
    initParticles();
});

// Initialization
initCanvas();
initParticles();
animateParticles();
loadProfile();
