# DevPulse Task Studio

A local-first Kanban board, sprint tracker, and Pomodoro focus studio built with **HTML5**, **CSS3**, **JavaScript (ES Modules)**, and **Vite**.

## Screenshot & UI Walkthrough

![DevPulse Task Studio Screenshot](./docs/screenshot.png)

- **Top Toolbar**: Filter cards instantaneously by title or `#tag`, filter by priority (`High`, `Medium`, `Low`), switch between dark and light themes, or export/import the entire board as JSON.
- **Quick-Add Bar & Focus Timer**: Add new tasks directly into `Backlog` and run a built-in `25:00` Pomodoro countdown timer beside the board.
- **4-Column Drag-and-Drop Board**: Drag task cards across `Backlog`, `In Progress`, `Review`, and `Done` with automatic `localStorage` persistence and live summary counters.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | Semantic HTML5 (`header`, `main`, `section`, `article`) |
| Styling | CSS3 with CSS Custom Properties (Dark/Light themes) & Responsive Grid |
| Logic | Vanilla JavaScript (ES2022 Modules, HTML5 Drag & Drop API) |
| Persistence | Browser `localStorage` + JSON Import / Export |
| Tooling | Vite 6 |

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for state flow, DOM rendering, and storage schema details.
