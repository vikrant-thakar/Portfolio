// DOM Elements
const navbar = document.querySelector(".navbar");
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");
const navLinksItems = document.querySelectorAll(".nav-links li a");
const sections = document.querySelectorAll("section");

// Canvas Background Animation
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

let particlesArray;

// Set canvas size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2 + 1; // Random size between 1 and 3
    this.speedX = Math.random() * 1 - 0.5; // Random speed between -0.5 and 0.5
    this.speedY = Math.random() * 1 - 0.5;
    this.color = "rgba(0, 243, 255, 0.3)"; // Cyan color
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Boundary check
    if (this.x > canvas.width || this.x < 0) {
      this.speedX = -this.speedX;
    }
    if (this.y > canvas.height || this.y < 0) {
      this.speedY = -this.speedY;
    }
  }

  draw() {
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particlesArray = [];
  const numberOfParticles = (canvas.width * canvas.height) / 9000; // Density
  for (let i = 0; i < numberOfParticles; i++) {
    particlesArray.push(new Particle());
  }
}

function connectParticles() {
  let opacityValue = 1;
  for (let a = 0; a < particlesArray.length; a++) {
    for (let b = a; b < particlesArray.length; b++) {
      let distance =
        (particlesArray[a].x - particlesArray[b].x) *
          (particlesArray[a].x - particlesArray[b].x) +
        (particlesArray[a].y - particlesArray[b].y) *
          (particlesArray[a].y - particlesArray[b].y);

      if (distance < (canvas.width / 7) * (canvas.height / 7)) {
        opacityValue = 1 - distance / 20000;
        ctx.strokeStyle = "rgba(0, 243, 255," + opacityValue + ")";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
        ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw();
  }
  connectParticles();
  requestAnimationFrame(animateParticles);
}

// Resize event
window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});

initParticles();
animateParticles();

// Mobile Navigation
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // Animate hamburger
  const lines = hamburger.querySelectorAll(".line");
  lines[0].style.transform = navLinks.classList.contains("active")
    ? "rotate(45deg) translate(5px, 5px)"
    : "none";
  lines[1].style.opacity = navLinks.classList.contains("active") ? "0" : "1";
  lines[2].style.transform = navLinks.classList.contains("active")
    ? "rotate(-45deg) translate(5px, -5px)"
    : "none";
});

// Close mobile menu when clicking a link
navLinksItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    const lines = hamburger.querySelectorAll(".line");
    lines[0].style.transform = "none";
    lines[1].style.opacity = "1";
    lines[2].style.transform = "none";
  });
});

// Active Link Highlighting on Scroll
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (pageYOffset >= sectionTop - sectionHeight / 3) {
      current = section.getAttribute("id");
    }
  });

  navLinksItems.forEach((li) => {
    li.classList.remove("active");
    if (li.getAttribute("href").includes(current)) {
      li.classList.add("active");
    }
  });

  // Navbar Background on Scroll
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(10, 10, 10, 0.95)";
    navbar.style.boxShadow = "0 2px 10px rgba(0,0,0,0.5)";
  } else {
    navbar.style.background = "rgba(10, 10, 10, 0.8)";
    navbar.style.boxShadow = "none";
  }
});

// Typing Effect
const text = "Developer and Designer";
const typingText = document.querySelector(".typing-text");
let i = 0;

function typeWriter() {
  if (i < text.length) {
    typingText.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}

// Start typing effect when page loads
window.onload = typeWriter;

// Scroll Reveal Animation
const observerOptions = {
  threshold: 0.2,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

const hiddenElements = document.querySelectorAll(
  ".glass, .section-title, .skill-category"
);
hiddenElements.forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(30px)";
  el.style.transition = "all 0.8s ease-out";
  observer.observe(el);
});

// Add 'show' class styles dynamically
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    .show {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(styleSheet);

// Custom Cursor Logic
const cursorDot = document.querySelector("[data-cursor-dot]");
const cursorOutline = document.querySelector("[data-cursor-outline]");

let mouseX = 0;
let mouseY = 0;
let outlineX = 0;
let outlineY = 0;

window.addEventListener("mousemove", function (e) {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Dot follows instantly
  cursorDot.style.left = `${mouseX}px`;
  cursorDot.style.top = `${mouseY}px`;
});

function animateCursor() {
  // Lerp (Linear Interpolation) for smooth trailing effect
  // current = current + (target - current) * speed
  let speed = 0.2; // Adjust this value to change the "catch up" speed (lower = slower/smoother)

  outlineX += (mouseX - outlineX) * speed;
  outlineY += (mouseY - outlineY) * speed;

  cursorOutline.style.left = `${outlineX}px`;
  cursorOutline.style.top = `${outlineY}px`;

  requestAnimationFrame(animateCursor);
}

animateCursor();

// Add hover effect to interactive elements
const interactiveElements = document.querySelectorAll(
  "a, button, .glass, .skill-tags span"
);

interactiveElements.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorOutline.style.transform = "translate(-50%, -50%) scale(1.5)";
    cursorOutline.style.backgroundColor = "rgba(0, 243, 255, 0.1)";
    cursorDot.style.transform = "translate(-50%, -50%) scale(0.5)";
  });

  el.addEventListener("mouseleave", () => {
    cursorOutline.style.transform = "translate(-50%, -50%) scale(1)";
    cursorOutline.style.backgroundColor = "transparent";
    cursorDot.style.transform = "translate(-50%, -50%) scale(1)";
  });
});

/* =========================================
   Theme Toggle Logic
   ========================================= */

const themeRope = document.getElementById("theme-rope");
const body = document.body;

// Check Local Storage
if (localStorage.getItem("theme") === "light") {
  body.classList.add("light-mode");
}

themeRope.addEventListener("click", () => {
  // Rope Animation
  themeRope.classList.add("pull-anim");
  setTimeout(() => {
    themeRope.classList.remove("pull-anim");
  }, 600);

  // Toggle Theme
  body.classList.toggle("light-mode");

  // Save Preference
  if (body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
  } else {
    localStorage.setItem("theme", "dark");
  }

  // Update Particles Color
  updateParticlesColor();
});

function updateParticlesColor() {
  const accentColor = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent-color")
    .trim();
  // Convert hex to rgba for particles if needed, or just use the variable
  // Since the original code used rgba, let's try to parse it or just use a new color

  // We need to reset particles to pick up new colors
  particlesArray.forEach((particle) => {
    particle.color = body.classList.contains("light-mode")
      ? "rgba(255, 158, 0, 0.3)"
      : "rgba(123, 44, 191, 0.3)";
  });
}

// Initialize particles with correct color
updateParticlesColor();

// Overwrite connectParticles to support theme
function connectParticles() {
    let opacityValue = 1;
    const isLight = document.body.classList.contains('light-mode');
    const colorBase = isLight ? '255, 158, 0' : '123, 44, 191';

    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
                ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));

            if (distance < (canvas.width / 7) * (canvas.height / 7)) {
                opacityValue = 1 - (distance / 20000);
                ctx.strokeStyle = 'rgba(' + colorBase + ',' + opacityValue + ')';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

/* =========================================
   Chatbot Logic
   ========================================= */
const chatWidget = document.getElementById('chat-widget');
const chatToggleBtn = document.getElementById('chat-toggle-btn');
const chatContainer = document.getElementById('chat-container');
const chatCloseBtn = document.getElementById('chat-close-btn');
const chatInput = document.getElementById('chat-input');
const chatSendBtn = document.getElementById('chat-send-btn');
const chatMessages = document.getElementById('chat-messages');

if (chatToggleBtn && chatContainer) {
    // Toggle Chat Window
    chatToggleBtn.addEventListener('click', () => {
        chatContainer.classList.toggle('hidden');
        if (!chatContainer.classList.contains('hidden')) {
            chatInput.focus();
        }
    });

    // Close Chat Window
    chatCloseBtn.addEventListener('click', () => {
        chatContainer.classList.add('hidden');
    });

    // Send Message on Click
    chatSendBtn.addEventListener('click', sendMessage);

    // Send Message on Enter
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });
}

async function sendMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add User Message
    addMessage(message, 'user-message');
    chatInput.value = '';

    // Show Loading/Typing Indicator (Simple version)
    const loadingId = 'loading-' + Date.now();
    addMessage('...', 'bot-message', loadingId);

    try {
        const response = await fetch('/api/chat', { // Updated relative path for Vercel
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();
        
        // Remove Loading Message
        const loadingMsg = document.getElementById(loadingId);
        if (loadingMsg) loadingMsg.remove();

        if (data.response) {
            addMessage(data.response, 'bot-message');
        } else if (data.error) {
            addMessage("Error: " + data.error, 'bot-message');
        } else {
            addMessage("Something went wrong.", 'bot-message');
        }

    } catch (error) {
        console.error("Chat Error:", error);
        const loadingMsg = document.getElementById(loadingId);
        if (loadingMsg) loadingMsg.remove();
        addMessage("Failed to connect to the server. Make sure app.py is running.", 'bot-message');
    }
}

function addMessage(text, className, id = null) {
    const div = document.createElement('div');
    div.classList.add('message', className);
    div.textContent = text;
    if (id) div.id = id;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}
