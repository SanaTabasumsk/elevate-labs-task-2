# DOIT — Task Manager

> Stop planning. Start doing.

A sleek, minimal To-Do List web app built with pure HTML, CSS, and Vanilla JavaScript — no frameworks, no dependencies, no excuses.

---

## Features

- **Add tasks** — Type and press `Enter` or click the `+` button
- **Complete tasks** — Click any task to toggle it done (with animated strikethrough)
- **Delete tasks** — Hover a task and hit the `×` to remove it
- **Filter view** — Switch between All / Active / Completed views
- **Clear completed** — Bulk-remove all finished tasks in one click
- **Live stats bar** — Real-time count of total, done, and remaining tasks
- **Progress bar** — Visual completion percentage
- **Character counter** — Tracks input length up to 120 characters
- **Live clock** — Current time displayed in the header
- **localStorage persistence** — Tasks survive page refresh and browser restarts
- **Smooth animations** — Slide-in on add, slide-out on delete, shake on empty submit

---

## How to Run

No build step. No server required.

1. Download or clone the project folder
2. Open `index.html` in any modern browser

```
todo-app/
├── index.html   ← open this
├── style.css
├── script.js
└── README.md
```

That's it. The app runs entirely in the browser.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic structure |
| CSS3 | Styling, animations, CSS variables |
| Vanilla JavaScript (ES6+) | DOM manipulation, state management |
| localStorage API | Persistent task storage |
| Google Fonts | Bebas Neue, DM Mono, DM Sans |

---

## JavaScript Concepts Used

- `const` / `let` throughout (no `var`)
- Arrow functions for all callbacks and helpers
- Array methods: `.map()`, `.filter()`, `.forEach()`
- Spread operator for immutable state updates (`{ ...t, completed: true }`)
- Template literals for HTML generation
- `localStorage.getItem` / `setItem` with `JSON.parse` / `JSON.stringify`
- Event delegation and `{ once: true }` listener option
- DOM: `createElement`, `innerHTML`, `classList`, `dataset`, `appendChild`

---

## Design Notes

The UI follows an **industrial dark** aesthetic:
- Near-black background (`#0e0e0e`) with layered surfaces
- Acid green (`#d4ff00`) as the sole accent colour
- **Bebas Neue** for the display heading, **DM Mono** for metadata, **DM Sans** for body
- Subtle noise texture overlay for depth
- All interactions are instant — no page reloads

---

## Browser Support

Works in all modern browsers: Chrome, Firefox, Safari, Edge.
