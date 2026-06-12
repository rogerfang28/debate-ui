# Debate UI — Argument Map Interface

A modern, dark-mode-first UI for structured debate visualization. Built with React + TypeScript + Vite.

![Argument Map Preview](https://raw.githubusercontent.com/rogerfang28/debate-ui/main/preview.png)

## Features

- **Argument Map Graph** — Top-down tree visualization of claims, premises, and conclusions
- **Convergent & Serial Premises** — Visual distinction between independent reasons and chain reasoning
- **Challenge System** — Color-coded challenges, objections, and evidence inline on nodes
- **Three-Column Layout** — Participants sidebar, graph canvas, actions panel
- **Dark Mode Native** — Precision-engineered color system on near-black canvas
- **Responsive** — Collapses gracefully on tablet and mobile

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Tech Stack

- React 18 + TypeScript
- Vite (build tool)
- CSS Modules (no external UI library — full control over the design)
- Lucide React (icons)

## Project Structure

```
src/
├── components/
│   ├── ArgumentMap/        # Core graph visualization
│   │   ├── ClaimNode.tsx   # Individual claim card
│   │   ├── Connector.tsx   # Edge lines + arrows
│   │   ├── GraphCanvas.tsx # Scrollable graph viewport
│   │   └── index.ts
│   ├── Sidebar/
│   │   ├── SidebarLeft.tsx  # Participants + tree nav + activity
│   │   └── SidebarRight.tsx # Actions + challenge form + guide
│   ├── Hub/
│   │   ├── HubPage.tsx      # Landing / debate list
│   │   └── DebateCard.tsx   # Debate preview card
│   ├── shared/
│   │   ├── TopBar.tsx       # Navigation bar
│   │   ├── Tabs.tsx         # Tab bar
│   │   ├── Toolbar.tsx      # Zoom / layout controls
│   │   └── types.ts         # Shared TypeScript types
│   └── App.tsx
├── styles/
│   ├── tokens.css           # CSS custom properties (design tokens)
│   └── global.css           # Reset + base styles
├── data/
│   └── mockDebate.ts        # Sample debate data for development
└── main.tsx
```

## Design System

See [DESIGN.md](DESIGN.md) for the full design specification including:
- Color palette & semantic color roles
- Typography scale (Inter Variable + JetBrains Mono)
- Component patterns
- Argument map theory (convergent vs serial premises)

## License

MIT
