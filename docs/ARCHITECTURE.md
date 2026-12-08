# DevPulse Architecture

## State & Persistence

All tasks live in an in-memory array hydrated from `localStorage` (`devpulse_tasks_v1`) via `src/store.js`.

Each task object follows this schema:

```json
{
  "id": "uuid-v4",
  "title": "Calibrate ESP-NOW packet retry timeout",
  "tag": "firmware",
  "priority": "high",
  "status": "in-progress",
  "createdAt": "2026-12-08T14:00:00.000Z"
}
```

## Rendering Pipeline

1. `getFilteredTasks()` applies search and priority filters without mutating stored tasks.
2. `render()` clears each `.dropzone`, mounts task `<article>` nodes via `createTaskCard()`, and updates column count pills and summary chips.
3. HTML5 Drag-and-Drop listeners update `task.status`, persist to `localStorage`, and trigger a re-render.
