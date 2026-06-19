/**
 * team.js — Team Showcase Controller
 * Dynamically builds and inserts team cards based on teamData.
 */

import { teamData } from '../data/teamData.js';

export function renderTeam() {
  const teamGrid = document.getElementById('team-grid');
  if (!teamGrid) return;

  teamGrid.innerHTML = '';

  teamData.forEach((member, index) => {
    const card = document.createElement('div');
    card.className = 'card team-card reveal';
    card.style.transitionDelay = `${(index + 1) * 100}ms`;

    // Badges for roles
    const badgesHtml = member.roles.map(role => 
      `<span class="badge badge-primary">${role}</span>`
    ).join('');

    // Skills HTML
    const skillsHtml = member.skills.map(skill => 
      `<span class="code-badge">${skill}</span>`
    ).join('');

    card.innerHTML = `
      <div class="team-card__avatar-wrap">
        <div class="team-card__avatar-fallback" style="background: ${member.avatarColor};">
          ${member.initials}
        </div>
        <span class="team-card__online" title="Online & Active"></span>
      </div>
      <h3 class="team-card__name">${member.name}</h3>
      <p class="team-card__role">${member.primaryRole}</p>
      
      <div class="team-card__skills">
        ${skillsHtml}
      </div>

      <div class="team-card__contribution">
        <div class="team-card__contribution-label">
          <span>OJT Contribution</span>
          <span>${member.contribution}%</span>
        </div>
        <div class="project-card__progress-track">
          <div class="project-card__progress-fill" style="width: ${member.contribution}%"></div>
        </div>
      </div>

      <div class="team-card__links">
        <a href="${member.github}" target="_blank" class="team-card__link" aria-label="GitHub Profile" rel="noopener noreferrer">
          <i class="fa-brands fa-github"></i>
        </a>
        <a href="${member.linkedin}" class="team-card__link" aria-label="LinkedIn Profile">
          <i class="fa-brands fa-linkedin-in"></i>
        </a>
        <a href="${member.twitter}" class="team-card__link" aria-label="Twitter Profile">
          <i class="fa-brands fa-twitter"></i>
        </a>
      </div>
    `;

    teamGrid.appendChild(card);
  });
}
