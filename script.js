
function createParticles() {
  const particlesContainer = document.createElement('div');
  particlesContainer.className = 'particles';
  document.body.appendChild(particlesContainer);

  for (let i = 0; i < 20; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 100 + 50;
    const x = Math.random() * 100;
    const duration = Math.random() * 30 + 20;
    const delay = Math.random() * 10;
    
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${x}%`;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;
    
    particlesContainer.appendChild(particle);
  }
}

// Typing Animation
const text = ["Web Developer", "Frontend Developer", "JavaScript Lover", "Node.js Enthusiast"];
let index = 0;
let char = 0;
let isDeleting = false;
let typingSpeed = 100;

function type() {
  const currentText = text[index];
  const typingElement = document.querySelector(".typing");
  
  if (isDeleting) {
    typingElement.textContent = currentText.substring(0, char - 1);
    char--;
    typingSpeed = 50;
  } else {
    typingElement.textContent = currentText.substring(0, char + 1);
    char++;
    typingSpeed = 100;
  }

  if (!isDeleting && char === currentText.length) {
    isDeleting = true;
    typingSpeed = 1500;
  } else if (isDeleting && char === 0) {
    isDeleting = false;
    index = (index + 1) % text.length;
    typingSpeed = 500;
  }

  setTimeout(type, typingSpeed);
}

// Mobile Menu Toggle
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
  menuIcon.classList.toggle('bx-x');
  navbar.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.navbar a').forEach(link => {
  link.addEventListener('click', () => {
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
  });
});

// Theme Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  
  if (document.body.classList.contains('light-mode')) {
    themeIcon.classList.remove('bx-sun');
    themeIcon.classList.add('bx-moon');
    localStorage.setItem('theme', 'light');
  } else {
    themeIcon.classList.remove('bx-moon');
    themeIcon.classList.add('bx-sun');
    localStorage.setItem('theme', 'dark');
  }
});

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
  document.body.classList.add('light-mode');
  themeIcon.classList.remove('bx-sun');
  themeIcon.classList.add('bx-moon');
}

// Scroll Animation
const sections = document.querySelectorAll('section');
const scrollProgress = document.createElement('div');
scrollProgress.className = 'scroll-progress';
document.body.appendChild(scrollProgress);

const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, observerOptions);

sections.forEach(section => {
  observer.observe(section);
});

// Update scroll progress
window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  const totalHeight = document.body.scrollHeight - window.innerHeight;
  const progress = (scrollPos / totalHeight) * 100;
  scrollProgress.style.width = `${progress}%`;

  // Active Navigation Link on Scroll
  const scrollPosition = window.scrollY + 100;
  
  document.querySelectorAll('.navbar a[href^="#"]').forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    
    if (section) {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
});

// Form Submission
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  // Get form values
  const name = contactForm.querySelector('input[type="text"]').value;
  const email = contactForm.querySelector('input[type="email"]').value;
  const subject = contactForm.querySelectorAll('input[type="text"]')[1].value;
  const message = contactForm.querySelector('textarea').value;
  
  // Simple validation
  if (name && email && message) {
    const button = contactForm.querySelector('button');
    const originalText = button.textContent;
    
    button.textContent = 'Sending...';
    button.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
      alert(`Thank you, ${name}! Your message has been sent. I'll get back to you soon.`);
      contactForm.reset();
      button.textContent = originalText;
      button.disabled = false;
    }, 1500);
  } else {
    alert('Please fill in all required fields.');
  }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  setTimeout(type, 1000);
  
  // Add hover effects
  document.querySelectorAll('.btn, .skill-box, .portfolio-box').forEach(element => {
    element.addEventListener('mouseenter', function() {
      this.style.transform = this.style.transform || 'translateY(0)';
    });
    
    element.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });
});


const supabaseClient = window.supabase.createClient(
  "https://macnximgjvglojvyosrc.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1hY254aW1nanZnbG9qdnlvc3JjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI5MzU1NDUsImV4cCI6MjA2ODUxMTU0NX0.cxiqGh-zt2NTSZqR6mOJK7Pp_kyWWU9vR6YWW3nGj50"
);



contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(contactForm);

  const { error } = await supabaseClient
    .from("contacts")
    .insert([{
      name: formData.get("name"),
      email: formData.get("email"),
      subject: formData.get("subject"),
      message: formData.get("message")
    }]);

  if (error) {
    alert(" Message send nahi hua");
    console.error(error);
  } else {
    alert(" Message successfully sent");
    contactForm.reset();
  }
});
