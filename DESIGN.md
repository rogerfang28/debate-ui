# Debate UI — Design Specification

## Visual Theme

Dark-mode-first with near-black canvas (`#0a0a0c`). Content emerges from darkness through carefully calibrated luminance steps.

### Color Tokens

#### Surfaces
| Token | Value | Use |
|-------|-------|-----|
| `--bg` | `#0a0a0c` | Page background |
| `--bg-panel` | `#111114` | Sidebars, headers |
| `--bg-surface` | `#1a1a1f` | Cards, nodes |
| `--bg-elevated` | `#222228` | Elevated elements |

#### Text
| Token | Value | Use |
|-------|-------|-----|
| `--text-1` | `#f0f0f2` | Headlines, claim text |
| `--text-2` | `#b8b8c0` | Body, participant names |
| `--text-3` | `#787880` | Descriptions, metadata |
| `--text-4` | `#4a4a52` | Labels, timestamps |

#### Brand
| Token | Value | Use |
|-------|-------|-----|
| `--accent` | `#6366f1` | Primary CTA, active connections |
| `--accent-hover` | `#818cf8` | Hover states |

#### Semantic
| Token | Value | Use |
|-------|-------|-----|
| `--support` | `#22c55e` | Supported claims, convergent |
| `--challenge` | `#ef4444` | Challenged claims, objections |
| `--pending` | `#eab308` | Awaiting response |
| `--objection` | `#f97316` | Counter-arguments |

#### Edge Colors
| Token | Use |
|-------|--|
| `--line` `#2a2a32` | Default connector |
| `--line-strong` `#3a3a44` | Hover state |
| `--line-accent` `#6366f1` | Active inference |
| `--challenge-border` | Challenge edge |

### Typography

**Primary:** Inter Variable (System UI fallback)
**Mono:** JetBrains Mono (claim IDs, metadata)

| Role | Size | Weight | Letter-spacing |
|------|------|--------|----------------|
| Page title | 36px | 500 | -0.5px |
| Section heading | 22px | 500 | -0.3px |
| Claim text | 14px | 400 | normal |
| Node ID (mono) | 10px | 400 | 0.3px |
| Button | 12px | 500 | normal |
| Label | 10px | 590 | 0.6px (uppercase) |
| Tag | 10px | 500 | 0.3px (uppercase) |

### Spacing

Base unit: 8px. Scale: 4, 8, 10, 12, 14, 16, 20, 24, 32, 48, 64.

### Borders

```css
--border: rgba(255,255,255,0.06);      /* Default */
--border-strong: rgba(255,255,255,0.1);   /* Cards, inputs */
```

### Border Radius

| Size | Value | Use |
|------|-------|-----|
| `--radius-sm` | 5px | Buttons, inputs, badges |
| `--radius` | 8px | Cards, nodes |
| `--radius-lg` | 12px | Panels |

---

## Argument Map Theory

### Core Structures

**Convergent Premises** — Independent reasons, each supporting the conclusion alone.
```
        Conclusion
       /    |    \
     R1    R2    R3    ← Each independently supports
```
Visual: Horizontal layout, green labels.

**Serial Chain** — Each link depends on the previous.
```
  Conclusion ← C ← B ← A
```
Visual: Vertical layout, purple lines, "serial: chain of reasoning" label.

**Co-Premises** — Must work together, neither alone supports the conclusion.
```
     Conclusion
        ╱╲
      P1  P2      ← Both required (dashed border)
```
Visual: Dashed border on connector, "joint" label.

### Node Types

| Type | Style | Use |
|------|-------|-----|
| Conclusion | 2px border, gradient bg | Root claim |
| Claim | 1px border | Regular premise |
| Challenged | Red border | Under attack |
| Supported | Green accent | Defended successfully |
| Objection | Orange bg | Counter-argument |
| Pending | Amber border | Awaiting response |

### Edge Semantics

| Style | Meaning |
|-------|---------|
| Solid purple arrow | Active inference |
| Solid red arrow | Challenge / objection |
| Dashed line | Co-premise (joint) |
| Arrow direction | Points from premise → conclusion |

---

## Component Architecture

### ClaimNode

Each claim node renders:
1. **Header** — Claim ID (mono) + status badge
2. **Text** — The claim statement
3. **Evidence** (optional) — Left-border-accented citation box
4. **Footer** — Metadata tags (challenge count, sub-claim count)

States: `default`, `hover` (border glow), `focused` (selected, stronger glow), `challenged`, `pending`.

### Connector

Vertical line + directional arrow. Colors inherit from edge type:
- Default: `--line`
- Active: `--line-accent`
- Challenge: `--challenge-border`
- Co-premise: Dashed

### GraphCanvas

Scrollable flex container. Centers the argument map. Contains zoom minimap in bottom-right.

---

## Layout

### Three-Column (Debate View)

```
┌──────────────────────────────────────────────────────┐
│ TopBar: Logo / Breadcrumb / ID badge        [Home]  │
├──────────┬───────────────────────────┬───────────────┤
│ Sidebar  │  Claim Header             │  Sidebar      │
│ Left     │  ─────────────────        │  Right        │
│          │  Tabs + Toolbar           │               │
│ [Parts]  │  ─────────────────        │  [Actions]    │
│          │                           │               │
│ [Tree]   │  ┌─ Claim Map ──────┐    │  [Challenge]  │
│          │  │                  │    │               │
│          │  │  Conclusion      │    │  [Create      │
│          │  │     ↓            │    │   Challenge]  │
│          │  │  P1   P2   P3    │    │               │
│          │  │     ↓            │    │  [Guide]      │
│          │  │  Sub-claims      │    │               │
│          │  └──────────────────┘    │               │
│          │                           │               │
│ [Timeline]│                          │  [Sources]    │
└──────────┴───────────────────────────┴───────────────┘
248px      flexible                    280px
```

### Landing (Hub View)

Centered max-width(680px) with hero section + debate card grid.

### Breakpoints

| Width | Layout |
|-------|--------|
| > 1100px | Full three-column |
| 860-1100px | Narrower sidebars |
| < 860px | Single column (sidebars hidden) |

---

## Interaction Patterns

1. **Click a node** → Focus it (header updates, node glows)
2. **Click "Challenge"** → Scroll to challenge form in right sidebar
3. **Submit challenge** → New challenge card appears, node gets red border
4. **Click tree item in sidebar** → Navigate to that claim in the graph
5. **Zoom +/-** → Scale the graph viewport
6. **Layout toggle** → Switch between tree and (future) radial layout

---

## Accessibility

- All interactive elements have keyboard focus states
- Color is never the sole information carrier (text labels always present)
- Minimum contrast ratio: 4.5:1 for body text, 3:1 for large text
- `aria-label` on all icon buttons
- `role="tree"` on the argument tree, `role="treeitem"` on nodes
