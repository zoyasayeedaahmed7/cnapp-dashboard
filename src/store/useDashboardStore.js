import { create } from "zustand";
import { persist } from "zustand/middleware";
import dashboard from "../data/dashboard.json";

// Returns new categories with one category's widget list changed.
// Nothing is edited in place, so React can see what changed.
const updateWidgets = (categories, categoryId, change) =>
  categories.map((category) =>
    category.id === categoryId
      ? { ...category, widgets: change(category.widgets) }
      : category
  );

export const useDashboardStore = create(
  persist(
    (set, get) => {
      // Every change goes through here. It keeps the old categories, so Undo
      // can bring them back, and a message to show at the bottom of the page.
      const save = (categories, message) =>
        set({ categories, message, previous: get().categories });

      return {
        categories: dashboard.categories,
        previous: null,
        message: "",
        showTip: true,

        addWidget: (categoryId, { name, text }) =>
          save(
            updateWidgets(get().categories, categoryId, (widgets) => [
              ...widgets,
              { id: crypto.randomUUID(), name, text, type: "text", visible: true },
            ]),
            `"${name}" added`
          ),

        // The cross hides a widget. It stays in the Add Widget list,
        // unticked, so the user can bring it back.
        removeWidget: (categoryId, widget) =>
          save(
            updateWidgets(get().categories, categoryId, (widgets) =>
              widgets.map((other) =>
                other.id === widget.id ? { ...other, visible: false } : other
              )
            ),
            `"${widget.name}" removed`
          ),

        // Saves the ticked boxes from the Add Widget panel.
        setVisibleWidgets: (visibleIds) =>
          save(
            get().categories.map((category) => ({
              ...category,
              widgets: category.widgets.map((widget) => ({
                ...widget,
                visible: visibleIds.includes(widget.id),
              })),
            })),
            "Dashboard updated"
          ),

        resetDashboard: () => save(dashboard.categories, "Back to the original dashboard"),

        undo: () =>
          set((state) => ({ categories: state.previous, previous: null, message: "" })),

        clearMessage: () => set({ message: "" }),
        hideTip: () => set({ showTip: false }),
      };
    },
    {
      name: "cnapp-dashboard-v2", // localStorage key
      partialize: ({ categories, showTip }) => ({ categories, showTip }),
    }
  )
);
