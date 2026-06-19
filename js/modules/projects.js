/**
 * projects.js — Projects Showcase Controller
 * Dynamically builds and inserts OJT project cards based on projectsData.
 */

import { projectsData } from '../data/projectsData.js';

export function renderProjects() {
  const projectsGrid = document.getElementById('projects-grid');
  if (!projectsGrid) return;

  projectsGrid.innerHTML = '';

  projectsData.forEach((project, index) => {
    const card = document.createElement('div');
    card.className = 'card project-card reveal';
    card.style.transitionDelay = `${(index % 3 + 1) * 100}ms`;

    const techHtml = project.tech.map(t => 
      `<span class="code-badge">${t}</span>`
    ).join('');

    const statusBadgeClass = project.status === 'live' ? 'badge-success' : 'badge-warning';

    card.innerHTML = `
      <div class="project-card__header">
        <div class="project-card__icon">${project.icon}</div>
        <span class="badge ${statusBadgeClass}">${project.statusLabel}</span>
      </div>
      
      <h3 class="project-card__title">${project.name}</h3>
      <p class="project-card__desc">${project.description}</p>
      
      <div class="project-card__tags">
        ${techHtml}
      </div>

      <div class="project-card__progress-wrap">
        <div class="project-card__progress-header">
          <span>Project Completion</span>
          <span>${project.progress}%</span>
        </div>
        <div class="project-card__progress-track">
          <div class="project-card__progress-fill" style="width: ${project.progress}%"></div>
        </div>
      </div>

      <div class="project-card__footer">
        <span class="badge badge-accent">${project.category}</span>
        <a href="${project.repo}" target="_blank" class="btn btn-outline btn-sm" rel="noopener noreferrer">
          <i class="fa-brands fa-github"></i> Repository
        </a>
      </div>
    `;

    projectsGrid.appendChild(card);
  });
}
