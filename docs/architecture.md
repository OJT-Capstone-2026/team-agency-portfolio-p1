# Software Architecture Document
## Team Agency Portfolio

This document provides a detailed breakdown of the software architecture, design patterns, and performance optimizations implemented in the Team Agency Portfolio.

---

## 1. Architectural Overview

The application is built using a **Modular Vanilla ES6+ Architecture** without high-overhead frameworks or build dependencies. It prioritizes loading speeds, minimal DOM paint latencies, and high accessibility ratings.

```mermaid
graph TD
    index[index.html] --> main[js/main.js]
    main --> theme[js/modules/theme.js]
    main --> team[js/modules/team.js]
    main --> projects[js/modules/projects.js]
    main --> stats[js/modules/stats.js]
    main --> contact[js/modules/contact.js]
    main --> anim[js/modules/animations.js]

    team --> teamData[js/data/teamData.js]
    projects --> projData[js/data/projectsData.js]
    stats --> teamData
    stats --> projData
```

---

## 2. Design Patterns & Modules

### A. Modular Structure & Separation of Concerns
Each functional aspect of the portfolio lives in its own ES module, ensuring a clean separation of concerns:
- **`main.js`**: Core orchestrator and initialization agent. Handles page-level events (scrolling headers, active link trackers, mobile hamburgers).
- **`theme.js`**: Central controller for theme settings. Subscribes/publishes theme changes to sync background systems.
- **`team.js` & `projects.js`**: View controllers that fetch information from raw JS matrices (`teamData.js`, `projectsData.js`) and render component markup on the fly using programmatic DOM insertion.
- **`stats.js`**: Computes totals and runs count-up timers.
- **`contact.js`**: Standardizes form logic and processes boundaries/checks.
- **`animations.js`**: Powers custom particle backgrounds and scroll animation triggers.

### B. View-Data Decoupling
The portfolio isolates hard data parameters from layout views:
- **Source of Truth**: `teamData.js` and `projectsData.js` export clean arrays of objects.
- **Dynamic Insertion**: View scripts map data nodes into HTML templates, allowing quick changes to content without touchpoints in structural HTML files.

### C. Intersection Observer Pattern
We use the native browser `IntersectionObserver` API rather than heavy scroll listeners. This prevents layout reflow bottlenecks (jank) and triggers reveals, skill-bar fillings, and numeric count-ups efficiently when elements enter the screen.

---

## 3. Style Sheets & Design System

The styling architecture uses CSS variables for tokenization:
- **`variables.css`**: Design tokens (HSL/HEX color palettes, spacings, radius scales, animations) and light/dark theme color definitions.
- **`base.css`**: Reset properties and typographic hierarchy settings.
- **`layout.css`**: Flexible grid systems and section parameters.
- **`components.css`**: Custom properties for visual blocks (buttons, badges, lists, cards, form fields).
- **`animations.css`**: Keyframe libraries, transitions, and scroll states.
- **`responsive.css`**: Media queries structuring layout rules down to 320px mobile screens.

---

## 4. Performance & Optimization

- **Zero-Dependency Core**: Zero dependency packages, ensuring minimal initial payload size.
- **Hardware-Accelerated Transitions**: Translation transitions (e.g., scroll reveals, sliding bars) use CSS transforms (`translateY`, `scale`) and custom cubic-bezier timing functions, running animation loops directly on the GPU.
- **Sub-100ms Page Load**: Clean standard page calls load the application frame instantly.
