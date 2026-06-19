/**
 * projectsData.js — OJT Project Data Array
 * All project information stored as a data-driven source.
 */

export const projectsData = [
  {
    id: 'team-agency-portfolio',
    name: 'Team Agency Portfolio',
    icon: '🏢',
    description: 'A production-quality agency portfolio website showcasing the team, OJT projects, skills, and a professional contact system. Built with modular Vanilla JS architecture.',
    tech: ['HTML5', 'CSS3', 'ES6 Modules', 'LocalStorage', 'Intersection Observer'],
    status: 'live',
    statusLabel: 'Live',
    progress: 100,
    repo: 'https://github.com/aditya-vawhal/team-agency-portfolio',
    demo: '#',
    category: 'Portfolio'
  },
  {
    id: 'interactive-quiz',
    name: 'Interactive Quiz App',
    icon: '🧠',
    description: 'A dynamic quiz application with category selection, timed questions, score tracking, leaderboard, and animated feedback. Features a full state machine pattern.',
    tech: ['Vanilla JS', 'CSS Animations', 'localStorage', 'Open Trivia API'],
    status: 'live',
    statusLabel: 'Live',
    progress: 100,
    repo: 'https://github.com/aditya-vawhal/interactive-quiz-app',
    demo: '#',
    category: 'Game'
  },
  {
    id: 'expense-tracker',
    name: 'Expense Tracker',
    icon: '💰',
    description: 'A personal finance management app with income/expense categorization, real-time chart visualization, budget alerts, and persistent data using localStorage.',
    tech: ['JavaScript', 'Chart.js-free', 'CSS Grid', 'LocalStorage'],
    status: 'live',
    statusLabel: 'Live',
    progress: 100,
    repo: 'https://github.com/anoop-vishwakarma/expense-tracker',
    demo: '#',
    category: 'Finance'
  },
  {
    id: 'live-news-feed',
    name: 'Live News Feed',
    icon: '📰',
    description: 'Real-time news aggregator fetching from NewsAPI with category filtering, search, bookmarking, dark mode, and infinite scroll pagination.',
    tech: ['Fetch API', 'Async/Await', 'NewsAPI', 'Intersection Observer'],
    status: 'live',
    statusLabel: 'Live',
    progress: 100,
    repo: 'https://github.com/ashu-singh/live-news-feed',
    demo: '#',
    category: 'API'
  },
  {
    id: 'github-explorer',
    name: 'GitHub Developer Explorer',
    icon: '🔍',
    description: 'Search GitHub users and organizations to explore repositories, contribution graphs, follower stats, and pinned projects using the GitHub REST API v3.',
    tech: ['GitHub API', 'REST', 'ES6+', 'CSS Variables', 'Debouncing'],
    status: 'live',
    statusLabel: 'Live',
    progress: 100,
    repo: 'https://github.com/ashu-singh/github-explorer',
    demo: '#',
    category: 'API'
  },
  {
    id: 'kanban-board',
    name: 'Kanban Task Board',
    icon: '📋',
    description: 'A fully functional project management board with drag-and-drop lanes, task priority levels, due-date tracking, and persistent storage. No external DnD libraries.',
    tech: ['Drag & Drop API', 'Custom Events', 'LocalStorage', 'MutationObserver'],
    status: 'live',
    statusLabel: 'Live',
    progress: 100,
    repo: 'https://github.com/arman-patel/kanban-board',
    demo: '#',
    category: 'Productivity'
  }
];
