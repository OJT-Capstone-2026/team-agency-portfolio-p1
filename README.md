# Team Agency Portfolio

A premium, production-quality portfolio website showcasing a development team, six OJT projects, skill sets, and a professional validation form. Built strictly with raw HTML5, CSS3, and ES6 Modules without external framework overhead.

---

## 🚀 Features

- **Dynamic Showcase**: Team cards and project cards are rendered programmatically from decoupled JavaScript data structures.
- **Micro-Animations**: Features custom physics-based background particles and scroll-triggered cards/skill-bars powered by `IntersectionObserver`.
- **System Theme Sync**: Integrates a complete Light/Dark system toggle. Stores preference in `localStorage` and restores it on page reload.
- **Client Validation**: Comprehensive, real-time feedback loops on inputs (email checks, message character minimums, required fields).
- **Responsive Layout**: Designed mobile-first, supporting viewports from 320px up to 1440px+ without horizontal scrollbars.

---

## 📁 File Structure

```text
team-agency-portfolio/
│
├── index.html                  # Main application structure
├── README.md                   # Project instructions
│
├── docs/
│   └── architecture.md         # Technical architecture details
│
├── css/
│   ├── variables.css           # Design tokens & color palettes
│   ├── base.css                # Style reset & typography
│   ├── layout.css              # Container grids & layouts
│   ├── components.css          # Cards, buttons, & inputs
│   ├── animations.css          # Keyframes & scroll reveals
│   └── responsive.css          # Mobile-first breakpoints
│
└── js/
    ├── main.js                 # Global application coordinator
    ├── data/
    │   ├── teamData.js         # Decoupled team member datasets
    │   └── projectsData.js     # Decoupled projects datasets
    └── modules/
        ├── theme.js            # Light/Dark mode coordinator
        ├── team.js             # Team cards renderer
        ├── projects.js         # Projects cards renderer
        ├── stats.js            # Stats counting trigger
        ├── contact.js          # Form checks & alerts
        └── animations.js       # Particle canvases & reveals
```

---

## 🛠️ Getting Started

### Prerequisites
You only need a modern web browser to run this application.

### Run Locally
1. Clone or download this repository.
2. Open `index.html` directly in your browser, or run a simple local web server:
   ```bash
   # Using python
   python3 -m http.server 8000
   
   # Using node (http-server)
   npx http-server
   ```
3. Visit `http://localhost:8000` (or the port specified by your tool).

---

## 👥 Engineering Team

- **Aditya Vawhal** (Team Leader, QA & Testing Engineer, Project Integration Lead)
- **Arman Patel** (UI/UX Developer, Frontend Engineer)
- **Anoop Vishwakarma** (JavaScript Developer, State Management Engineer)
- **Ashu Singh** (API Integration Engineer, Backend Logic Developer)
- **Kaif Khan** (Git Workflow Specialist, Deployment Engineer)
