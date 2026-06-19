/**
 * main.js — Application Entry Coordinator
 * Imports, sets up, and coordinates the modular portfolio features.
 */

import { initTheme } from './modules/theme.js';
import { renderTeam } from './modules/team.js';
import { renderProjects } from './modules/projects.js';
import { initStats } from './modules/stats.js';
import { initContact } from './modules/contact.js';
import { initAnimations } from './modules/animations.js';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize UI theme
  initTheme();

  // 2. Render dynamic content
  renderTeam();
  renderProjects();

  // 3. Initialize statistics and validation
  initStats();
  initContact();

  // 4. Initialize animations (Scroll triggers & background particles)
  initAnimations();

  // 5. Initialize Navigation interactions
  initNavigation();
});

/**
 * Navigation Scroll Interactions, Active Link Tracker, and Mobile Hamburger
 */
function initNavigation() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('navbar-hamburger');
  const mobileMenu = document.getElementById('navbar-mobile-menu');
  const navLinks = document.querySelectorAll('.navbar__link');
  const sections = document.querySelectorAll('section[id]');

  // Add scroll class to navbar
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile hamburger menu toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    // Close mobile menu when a link is clicked
    mobileMenu.addEventListener('click', (e) => {
      if (e.target.classList.contains('navbar__link')) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
      }
    });
  }

  // Active section link highlighting on scroll
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, { threshold: 0.35, rootMargin: '0px 0px -20% 0px' });

  sections.forEach(sec => navObserver.observe(sec));
}
