/**
 * stats.js — Statistics Dashboard Controller
 * Dynamically counts and calculates statistics, performing a count-up animation.
 */

import { teamData } from '../data/teamData.js';
import { projectsData } from '../data/projectsData.js';

export function initStats() {
  const statsSection = document.getElementById('statistics');
  if (!statsSection) return;

  // Calculate totals from dataset
  const totalProjects = projectsData.length;
  const totalMembers = teamData.length;
  const totalCommits = teamData.reduce((acc, m) => acc + m.stats.commits, 0);
  const totalPRs = teamData.reduce((acc, m) => acc + m.stats.prs, 0);
  const totalReviews = teamData.reduce((acc, m) => acc + m.stats.reviews, 0);

  // Update DOM values
  setTarget('stat-projects', totalProjects);
  setTarget('stat-members', totalMembers);
  setTarget('stat-commits', totalCommits);
  setTarget('stat-prs', totalPRs);
  setTarget('stat-issues', totalReviews);

  // Set target for hero stats if elements exist
  setTarget('hero-stat-members', totalMembers);
  setTarget('hero-stat-projects', totalProjects);

  // Set up Intersection Observer to trigger count-up when section is visible
  const statsElements = document.querySelectorAll('.stat-count');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, { threshold: 0.2 });

  statsElements.forEach(el => observer.observe(el));
}

function setTarget(id, val) {
  const el = document.getElementById(id);
  if (el) el.setAttribute('data-target', val);
}

function animateCount(el) {
  const target = parseInt(el.getAttribute('data-target'), 10) || 0;
  const duration = 2000; // 2 seconds animation
  const startTime = performance.now();

  function updateCount(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Easing function (easeOutQuad)
    const easeProgress = progress * (2 - progress);
    const currentValue = Math.floor(easeProgress * target);

    el.textContent = currentValue.toLocaleString();

    if (progress < 1) {
      requestAnimationFrame(updateCount);
    } else {
      el.textContent = target.toLocaleString();
    }
  }

  requestAnimationFrame(updateCount);
}
