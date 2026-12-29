import { useState } from "react";
import { useDashboardStore } from "../store/useDashboardStore";

export default function Header({ onOpenPanel }) {
  const categories = useDashboardStore((state) => state.categories);
  const [query, setQuery] = useState("");

  const search = query.trim().toLowerCase();
  const results = search
    ? categories.flatMap((category) =>
        category.widgets
          .filter((widget) => widget.name.toLowerCase().includes(search))
          .map((widget) => ({ ...widget, category }))
      )
    : [];

  // Shown widget: scroll to it. Hidden widget: open the panel to tick it again.
  const openResult = (widget) => {
    setQuery("");
    if (widget.visible) {
      const card = document.getElementById(widget.id);
      card.scrollIntoView({ block: "center" });
      card.focus();
    } else {
      onOpenPanel(widget.category.id);
    }
  };

  return (
    <header className="sticky top-0 z-10 border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-3 sm:px-6">
        <p className="text-sm text-muted">
          Home <span className="mx-1">›</span>{" "}
          <span className="font-medium text-ink">Dashboard V2</span>
        </p>

        <div className="relative w-full sm:w-96">
          <input
            type="search"
            aria-label="Search widgets"
            placeholder="Find a widget, e.g. cloud"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => event.key === "Escape" && setQuery("")}
            className="w-full rounded-md border border-line bg-page px-4 py-2 text-sm placeholder:text-muted"
          />
          {search && (
            <ul className="absolute mt-2 max-h-80 w-full overflow-auto rounded-lg border border-line bg-white py-1 shadow-lg">
              {results.map((widget) => (
                <li key={widget.id}>
                  <button
                    onClick={() => openResult(widget)}
                    className="w-full px-4 py-2.5 text-left text-sm hover:bg-page"
                  >
                    <span className="block font-medium break-words">{widget.name}</span>
                    <span className="text-xs text-muted">
                      {widget.category.name}
                      {!widget.visible && ". Hidden, click to bring it back"}
                    </span>
                  </button>
                </li>
              ))}
              {results.length === 0 && (
                <li className="px-4 py-3 text-sm text-muted">
                  Nothing found. Try a shorter word.
                </li>
              )}
            </ul>
          )}
        </div>
      </div>
    </header>
  );
}
