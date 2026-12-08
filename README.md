# DevPulse Task Studio

A local-first Kanban board, sprint tracker, and Pomodoro focus studio built with **HTML5**, **CSS3**, **JavaScript (ES Modules)**, and **Vite**.


## Screenshot

![DevPulse Task Studio Screenshot](./docs/screenshot.png)

## Tech Stack

| Layer | Technology |
| --- | --- |
| Markup | Semantic HTML5 (`header`, `main`, `section`, `article`) |
| Styling | CSS3 with CSS Custom Properties (Dark/Light themes) & Responsive Grid |
| Logic | Vanilla JavaScript (ES2022 Modules, HTML5 Drag & Drop API) |
| Persistence | Browser `localStorage` + JSON Import / Export |
| Tooling | Vite 6 |

## Features

- **4-Column Kanban Board** (`Backlog`, `In Progress`, `Review`, `Done`) with drag-and-drop transitions
- **Instant Filtering** by keyword, `#tag`, and priority (`High`, `Medium`, `Low`)
- **Built-in 25-Minute Pomodoro Timer** for deep-work sessions
- **Theme Switcher** with persistent dark and light color palettes
- **JSON Backup** for exporting and re-importing task boards

## Project Structure

```text
devpulse-task-studio/
├── docs/
│   └── ARCHITECTURE.md
├── src/
│   ├── styles/
│   │   └── main.css
│   ├── main.js
│   └── store.js
├── index.html
├── package.json
└── README.md
```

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
