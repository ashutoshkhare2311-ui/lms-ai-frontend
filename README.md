# Learnly — LMS with AI Tutor (Frontend)

A React + TypeScript frontend foundation based on the uploaded LMS-AI PRD.

## Included
- Student, Instructor and Admin workspaces (switch using the workspace selector in the sidebar)
- Student dashboard, course catalog, enrollments and progress views
- AI Tutor chat interface with explanation-level selector (demo responses only)
- Assignments, certificates, instructor course builder, analytics and admin approvals
- Responsive layout, dark mode, persistent demo role/enrollment/theme state
- React Router, Zustand, TanStack Query provider and Tailwind CSS setup

## Run locally
Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build
```bash
npm run build
npm run preview
```

## Project structure
```text
lms-ai-frontend/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
└── src/
    ├── App.tsx       # App shell, routes, dashboards and screens
    ├── data.ts       # Seed course data for frontend demo
    ├── store.ts      # Zustand persisted UI/demo state
    ├── index.css     # Tailwind directives + responsive application styles
    └── main.tsx      # React entry point and providers
```

## Important implementation notes
This deliverable is the **frontend-only** choice from the PRD. It uses local seed data and browser-persisted demo state. It does not yet connect to a real API, database, authentication provider, object storage, email service, or LLM/RAG service. The AI Tutor deliberately labels its replies as demo responses; connect it to the PRD's Python/FastAPI RAG endpoints for grounded answers and lecture citations.

The course builder, assignment upload, certificate PDF download, notifications, admin user management and analytics currently provide frontend interaction/demo placeholders. They require backend endpoints and file services to become production features.

## PRD alignment
Frontend framework and UI direction follow the PRD's React 18 + TypeScript + Vite and Tailwind CSS recommendations. The screens reflect the Student, Instructor and Admin role workspaces and the functional areas listed in the PRD (pages 5–6, 20–23). This frontend package does not implement the backend/API/database architecture described in the PRD.
