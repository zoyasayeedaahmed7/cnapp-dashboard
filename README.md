# CNAPP Dashboard

A dashboard built from a JSON file. Widgets can be added, removed and searched, and changes are saved in the browser.

**Live site:** https://zoyasayeedaahmed7.github.io/cnapp-dashboard/

## Run it locally

You need Node.js 22 or newer.

```bash
git clone https://github.com/zoyasayeedaahmed7/cnapp-dashboard.git
cd cnapp-dashboard
npm install
npm run dev
```

Open the address shown in the terminal, usually http://localhost:5173.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm test` | Runs the store tests |
| `npm run build` | Creates the production build in `dist` |
| `npm run preview` | Serves the production build locally |

## Features

- The categories and widgets come from `src/data/dashboard.json`.
- **+ Add Widget** opens a panel where you enter a name and text for a new widget in that category.
- The cross on a widget removes it. You can also untick it in the panel, and tick it to bring it back.
- The search box looks through every widget, including hidden ones.
- Every change can be undone from the message at the bottom of the page.
- **Reset** goes back to the original JSON.

## Built with

React, Zustand (state), Tailwind CSS, Vite and Vitest. The charts are plain SVG and CSS.

Every push to `main` runs the tests and publishes the site with GitHub Pages (`.github/workflows/deploy.yml`).

## Structure

```
src/
  data/dashboard.json         categories and widgets
  store/useDashboardStore.js  state and actions, saved to localStorage
  components/
    Header.jsx                breadcrumb and search
    CategorySection.jsx       one category and its widgets
    WidgetCard.jsx            picks what to show from the widget type
    AddWidgetPanel.jsx        tabs, new widget form and checkboxes
    Tip.jsx, Message.jsx      first-time help, and the Undo message
    DonutChart.jsx, StackedBar.jsx, Legend.jsx
```
