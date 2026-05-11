# The Brogram — 30-Day Workout Tracker

A responsive React application that guides users through a structured 30-day bro-split training program (Push / Pull / Legs). Days unlock progressively as the user completes each workout, and all progress is persisted locally between sessions.

## Live Demo

>  _Deployment link here (Netlify)_

## Features

- **Progressive day unlocking** — each day becomes available only after the previous one is completed, keeping users on track
- **Weight tracking** — users log their max weight per exercise; data is saved and restored across sessions via `localStorage`
- **30 unique workouts** — a complete Push / Pull / Legs rotation with exercise variations to prevent monotony
- **Exercise guidance** — every exercise has a modal with detailed form cues and technique notes
- **Responsive grid layout** — adapts from 3 columns on mobile to 5 columns on desktop

## Tech Stack

| Layer | Technology |
|---|---|
| UI Framework | React 18 (hooks-based, no class components) |
| Build Tool | Vite |
| Styling | Custom CSS + FantaCSS design system |
| State | `useState` (lazy initializer) + `localStorage` |
| Routing | None (single-page) |

## Course

Built as part of the [Full Stack Course | Build & Deploy 4 Projects and Get Hired](https://www.udemy.com/share/10cLgP3@wi42egVyWvoPbUG_-r25jykx-iPwW2PcKI25YexTR5wvIcG-0pOFSamOlM9qPpd-uA==/) by [James McArthur](https://www.udemy.com/user/james-mcarthur-19/) on [Udemy](https://www.udemy.com/).

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── Grid.jsx          # Main workout grid, lock/unlock logic, localStorage sync
│   ├── WorkoutCard.jsx   # Expanded workout view with weight inputs
│   ├── Modal.jsx         # Exercise description modal (React Portal)
│   ├── Hero.jsx          # Program intro and rules
│   └── Layout.jsx        # Page shell (header + footer)
└── utils/
    └── index.js          # Workout data (30 days) + exercise descriptions
```

## Author

**Ivan Kovalov** — Software Developer based in Poland

- GitHub: [github.com/IvanKovalyoff](https://github.com/IvanKovalyoff)
- LinkedIn: [linkedin.com/in/ivan-kovalov-197759348](https://www.linkedin.com/in/ivan-kovalov-197759348)
- Email: [kovalevivan420@gmail.com](mailto:kovalevivan420@gmail.com)
