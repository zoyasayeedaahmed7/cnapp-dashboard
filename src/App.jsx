import { useState } from "react";
import dashboard from "./data/dashboard.json";
import { useDashboardStore } from "./store/useDashboardStore";
import Header from "./components/Header.jsx";
import Tip from "./components/Tip.jsx";
import CategorySection from "./components/CategorySection.jsx";
import AddWidgetPanel from "./components/AddWidgetPanel.jsx";
import Message from "./components/Message.jsx";

export default function App() {
  const categories = useDashboardStore((state) => state.categories);
  const resetDashboard = useDashboardStore((state) => state.resetDashboard);

  // The category whose tab is open in the panel. null means it is closed.
  const [panelCategoryId, setPanelCategoryId] = useState(null);

  return (
    <>
      <Header onOpenPanel={setPanelCategoryId} />

      <main className="mx-auto max-w-7xl px-4 pt-7 pb-24 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">{dashboard.title}</h1>
          <div className="flex gap-2">
            <button
              onClick={resetDashboard}
              className="rounded-md px-4 py-2 text-sm font-medium text-muted hover:bg-white"
            >
              Reset
            </button>
            <button
              onClick={() => setPanelCategoryId(categories[0].id)}
              className="rounded-md bg-navy px-4 py-2 text-sm font-medium text-white hover:bg-ink"
            >
              + Add Widget
            </button>
          </div>
        </div>

        <Tip />

        {categories.map((category) => (
          <CategorySection
            key={category.id}
            category={category}
            onAddWidget={() => setPanelCategoryId(category.id)}
          />
        ))}
      </main>

      {panelCategoryId && (
        <AddWidgetPanel
          initialCategoryId={panelCategoryId}
          onClose={() => setPanelCategoryId(null)}
        />
      )}
      <Message />
    </>
  );
}
