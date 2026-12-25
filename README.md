# AlgoVerse – DSA Visualizer & Learning Platform

A full-stack web app for learning data structures and algorithms through
step-by-step visualizations, lessons and a practice tracker.

> **Status:** Phase 4 (sorting and searching visualizers live). Data structures, graphs, backend, and auth are planned for upcoming phases.

## Planned features

- Sorting visualizer: Bubble, Selection, Insertion, Merge, Quick and Heap sort
- Searching visualizer: Linear and Binary search
- Data structures: Stack, Queue, Linked List, Binary Search Tree, Graph
- Graph algorithms: BFS, DFS, Dijkstra
- Lessons with pseudocode, Java and JavaScript examples, and MCQs
- Practice tracker for LeetCode problems
- Dashboard, user accounts, and dark and light mode

## Tech stack

| Layer | Technology | Added in |
| --- | --- | --- |
| Frontend | React, Vite, Tailwind CSS | Phase 1 |
| UI | Lucide React, Framer Motion, React Router | Phase 2 |
| Backend | Node.js, Express | Phase 6 |
| Database | MongoDB Atlas, Mongoose | Phase 6 |
| Auth | JWT, bcrypt | Phase 7 |

## Architecture

```
AlgoVerse/
├── client/   React single-page app
├── server/   REST API
└── docs/     Project documentation
```

The client will talk to the API over HTTP, and only the API will access the database.
Algorithm logic will be kept separate from the UI components.

## Installation

Requires Node.js 22.12 or newer and Git.

```powershell
git clone <your-repository-url>
cd AlgoVerse-DSA-Visualizer\client
npm ci
npm run dev
```

Open http://localhost:5173.

| Command (in `client/`) | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Check the code |

## Environment variables

None are needed yet. From Phase 6, copy `.env.example` to `server/.env`
and fill in the values. Never commit `.env`.

## Screenshots

To be added as pages are built.

## Roadmap

- [x] Phase 1: Project setup
- [x] Phase 2: Landing page and navigation
- [x] Phase 3: Sorting visualizer
- [x] Phase 4: Searching visualizer
- [ ] Phase 5: Data structure and graph visualizers
- [ ] Phase 6: Backend and database
- [ ] Phase 7: Authentication
- [ ] Phase 8: Learning modules, practice tracker and dashboard
- [ ] Phase 9: Testing and optimization
- [ ] Phase 10: Deployment and documentation
