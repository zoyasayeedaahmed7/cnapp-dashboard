import { useEffect, useRef, useState } from "react";
import { useDashboardStore } from "../store/useDashboardStore";

const inputStyle = "mt-1.5 w-full rounded-md border border-line px-3 py-2.5 font-normal placeholder:text-muted";

export default function AddWidgetPanel({ initialCategoryId, onClose }) {
  const categories = useDashboardStore((state) => state.categories);
  const addWidget = useDashboardStore((state) => state.addWidget);
  const setVisibleWidgets = useDashboardStore((state) => state.setVisibleWidgets);

  const [activeId, setActiveId] = useState(initialCategoryId);
  const [name, setName] = useState("");
  const [text, setText] = useState("");

  // Ticks are kept here until Save, so Cancel can throw them away.
  const [checkedIds, setCheckedIds] = useState(() =>
    categories.flatMap((c) => c.widgets).filter((w) => w.visible).map((w) => w.id)
  );

  const dialog = useRef(null);
  const activeCategory = categories.find((category) => category.id === activeId);

  // showModal() gives us the dark background, Escape to close, and keeps the
  // keyboard inside the panel.
  useEffect(() => {
    dialog.current.showModal();
  }, []);

  const toggle = (id) =>
    setCheckedIds((ids) =>
      ids.includes(id) ? ids.filter((other) => other !== id) : [...ids, id]
    );

  const saveTicks = () => {
    setVisibleWidgets(checkedIds);
    onClose();
  };

  const createWidget = (event) => {
    event.preventDefault();
    if (!name.trim() || !text.trim()) return;
    addWidget(activeId, { name: name.trim(), text: text.trim() });
    onClose();
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Add Widget"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && onClose()}
      className="mr-0 ml-auto h-dvh max-h-none w-full max-w-lg bg-white text-ink backdrop:bg-ink/60"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between bg-navy py-3 pr-3 pl-5 text-white">
          <h2 className="font-semibold">Add Widget</h2>
          <button aria-label="Close" onClick={onClose} className="size-9 rounded-md outline-white hover:bg-white/15">✕</button>
        </div>

        <div role="tablist" className="flex border-b border-line px-3">
          {categories.map((category) => (
            <button
              key={category.id}
              role="tab"
              aria-selected={category.id === activeId}
              onClick={() => setActiveId(category.id)}
              className={`-mb-px border-b-2 px-3 py-3 text-sm sm:px-4 ${
                category.id === activeId
                  ? "border-navy font-semibold text-navy"
                  : "border-transparent text-muted hover:text-ink"
              }`}
            >
              {category.tab}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-auto p-5">
          <form onSubmit={createWidget} className="space-y-4">
            <div>
              <h3 className="font-semibold">Make a new widget</h3>
              <p className="text-sm text-muted">It will appear in {activeCategory.name}.</p>
            </div>
            <label className="block text-sm font-medium">
              Widget name
              <input
                required
                maxLength={60}
                placeholder="e.g. Weekly report"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={inputStyle}
              />
            </label>
            <label className="block text-sm font-medium">
              Widget text
              <textarea
                required
                rows={3}
                placeholder="What should it say?"
                value={text}
                onChange={(event) => setText(event.target.value)}
                className={inputStyle}
              />
            </label>
            <button className="rounded-md bg-navy px-5 py-2.5 text-sm font-medium text-white hover:bg-ink">
              Add to dashboard
            </button>
          </form>

          <fieldset className="mt-7 border-t border-line pt-6">
            <legend className="float-left w-full font-semibold">Show or hide widgets</legend>
            <p className="mb-3 text-sm text-muted">Ticked widgets are on your dashboard.</p>
            <div className="space-y-2">
              {activeCategory.widgets.map((widget) => (
                <label
                  key={widget.id}
                  className="flex cursor-pointer items-center gap-3 rounded-md border border-line px-4 py-3 text-sm hover:bg-page"
                >
                  <input
                    type="checkbox"
                    checked={checkedIds.includes(widget.id)}
                    onChange={() => toggle(widget.id)}
                    className="size-4 shrink-0 accent-navy"
                  />
                  <span className="min-w-0 break-words">{widget.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="flex justify-end gap-2 border-t border-line p-4">
          <button onClick={onClose} className="rounded-md px-5 py-2.5 text-sm font-medium text-muted hover:bg-page">
            Cancel
          </button>
          <button onClick={saveTicks} className="rounded-md border border-navy px-5 py-2.5 text-sm font-medium text-navy hover:bg-page">
            Save ticks
          </button>
        </div>
      </div>
    </dialog>
  );
}
