# Rheumatic Chart — Clinical Patient & Joint Evaluation App

A clinical patient management and interactive rheumatological joint-mapping web application built with **React**, **Tailwind CSS**, and **LocalStorage** persistence. Designed to turn a domain-specific clinical workflow into a clean, modular, and responsive front-end interface.

🔗 **Live Application:** [https://reumatico.vercel.app/](https://reumatico.vercel.app/)

---

## Key Highlights & Features

- **Patient Management & Instant Search:** Create, search (case-insensitive real-time filtering with quick-clear), open individual workspaces, delete specific patients, or clear all records with automatic `localStorage` synchronization.
- **Interactive Rheumatic Body Chart (`BodyChart`):** SVG joint and spine map covering bilateral TMJ/mouth opening, cervical/dorsal/lumbar spine, sacroiliac joints, coccyx, shoulders, elbows, wrists, hips, knees, ankles, and detailed MCP/PIP/DIP and MTP/IP hand and foot joints on both sides.
- **Smooth Zoom, Pan & Precision Hover:** Supports scroll-wheel and button zoom (`80%`–`300%`), pan navigation, and radius-based hover feedback without shifting joint coordinates during clicks.
- **Clinical Color Coding & Custom Legend (`ColorLegend`):** Pre-configured with **Artrite (plena)** (red), **Artralgia (dor)** (orange), **Calor** (yellow), and **Derrame articular** (salmon), alongside an eraser mode, custom color/meaning creation, and safe removal of custom colors.
- **Draggable Floating Text Boxes & Clinical Notes (`FloatingTextBoxes`, `ClinicalNotesPanel`):** Add editable note boxes positioned freely around the chart using `window`-level pointer tracking, plus a dedicated side panel for structured clinical observations saved per patient evaluation.

---

## Architecture & Component Structure

The application is split into focused, reusable functional components with predictable state flow from `App` down to specialized UI modules:

```text
src/
├── App.jsx                          # Global state, localStorage sync, search & view switching
└── components/
    ├── AddPatient.jsx               # Modal form with validation and resilient ID generation
    ├── SearchBar.jsx                # Real-time patient search input with clear action
    ├── DisplayPatients.jsx          # Patient list, selection trigger, and item deletion
    ├── PatientWorkspace.jsx         # Clinical evaluation screen and chart save state
    ├── BodyChart.jsx                # Zoomable/pannable SVG rheumatic joint & spine map
    ├── ColorLegend.jsx              # Default/custom clinical legend & color manager
    ├── FloatingTextBoxes.jsx        # Draggable and editable note boxes over the workspace
    └── ClinicalNotesPanel.jsx       # Side panel for timestamped clinical notes
