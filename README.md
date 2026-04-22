# TNPSC Study Timeline App 📚⏳

A high-performance, immersive study tool built for **TNPSC (Tamil Nadu Public Service Commission)** aspirants. This application uses **TimelineJS3** to visualize historical and political milestones in a beautiful, interactive timeline, helping students memorize key dates for subjects like **Indian Polity** and **History**.

## 🚀 Features

- **Topic-Wise Dashboards:** Easily switch between different study units (Polity, History, etc.).
- **Immersive Full-Screen View:** Zero distractions—just you and the timeline.
- **Hierarchical Organization:** Supports deep sub-topic structures (e.g., `polity/constitution`, `history/rebellions`).
- **Responsive Design:** Optimized for both desktop and mobile viewing using **Tailwind CSS**.
- **Modern Tech Stack:** Powered by **Vite**, **React**, and **TypeScript** for lightning-fast performance.

## 📁 Project Structure

```text
src/
├── components/
│   └── Timeline.tsx        # React wrapper for TimelineJS3
├── data/
│   ├── polity/
│   │   └── constitution.ts # Indian Constitution timeline data
│   └── history/
│       └── rebellions.ts   # South Indian Rebellions timeline data
└── App.tsx                 # Dashboard and Routing logic
```

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/timeline.git
   cd timeline
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

## 📝 How to Add Your Own Data

To add new study events, follow these steps:

1. Create a new `.ts` file in the appropriate folder (e.g., `src/data/polity/new-topic.ts`).
2. Export your data using the `TimelineData` interface:
   ```typescript
   import type { TimelineData } from '../polity/constitution';

   export const timelineData: TimelineData = {
     title: { text: { headline: "Your Title", text: "Your Description" } },
     events: [
       {
         start_date: { year: "1947", month: "08", day: "15" },
         text: { headline: "Independence", text: "India gained independence." }
       }
     ]
   };
   ```
3. Register your new topic in `src/App.tsx` within the `timelineRegistry` and `Dashboard` component.

## 🛠️ Built With

- **[Vite](https://vitejs.dev/)** - Frontend Tooling
- **[React](https://reactjs.org/)** - UI Library
- **[TimelineJS3](https://timeline.knightlab.com/)** - Interactive Timeline Engine
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[React Router](https://reactrouter.com/)** - Routing & Navigation

---
*Developed to help aspirants master TNPSC Polity and History Unit-wise.*
