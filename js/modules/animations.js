/**
 * animations.js — Scroll Reveal, Skill Bars, & Background Particle Canvas
 * Manages premium micro-animations and physics-based particle grids.
 */

export function initAnimations() {
  initScrollReveals();
  initSkillBars();
  initParticleCanvas();
}

/**
 * Scroll Reveal using Intersection Observer
 */
function initScrollReveals() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealElements.forEach(el => observer.observe(el));
}

/**
 * Skill Bar fill animation triggered on scroll
 */
function initSkillBars() {
  const skillBars = document.querySelectorAll('.skill-bar__fill');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fillElement = entry.target;
        const targetPercent = fillElement.getAttribute('data-percent') || '0%';
        fillElement.style.width = targetPercent;
        observer.unobserve(fillElement); // Animate once
      }
    });
  }, { threshold: 0.2 });

  skillBars.forEach(bar => observer.observe(bar));
}

/**
 * Background Particle Canvas
 * Renders high-quality floating developer nodes/particles.
 */
function initParticleCanvas() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let particles = [];
  const particleCount = 45;

  // Track page theme
  let currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
  window.addEventListener('themechanged', (e) => {
    currentTheme = e.detail.theme;
  });

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    initParticles();
  }

  class Particle {
    constructor() {
      this.reset();
      this.y = Math.random() * canvas.height; // Distribute across vertical space initially
    }

    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 10;
      this.size = Math.random() * 2 + 1;
      this.speedY = Math.random() * 0.4 + 0.15;
      this.speedX = Math.random() * 0.2 - 0.1;
      this.alpha = Math.random() * 0.5 + 0.1;
    }

    update() {
      this.y -= this.speedY;
      this.x += this.speedX;

      if (this.y < -10 || this.x < -10 || this.x > canvas.width + 10) {
        this.reset();
      }
    }

    draw() {
      const color = currentTheme === 'light' ? 'rgba(99, 102, 241,' : 'rgba(99, 102, 241,';
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `${color}${this.alpha})`;
      ctx.fill();
    }
  }

  function initParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Optional node connection lines
    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 110) {
          const lineAlpha = (1 - dist / 110) * 0.08;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          const lineColor = currentTheme === 'light' ? 'rgba(99, 102, 241,' : 'rgba(6, 182, 212,';
          ctx.strokeStyle = `${lineColor}${lineAlpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  animate();
}
