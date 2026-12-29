import { beforeEach, expect, test } from "vitest";
import { useDashboardStore } from "./useDashboardStore";

const store = () => useDashboardStore.getState();
const widgetsIn = (id) => store().categories.find((c) => c.id === id).widgets;

beforeEach(() => store().resetDashboard());

test("adds a widget to the chosen category only", () => {
  store().addWidget("cwpp", { name: "My widget", text: "Hello" });
  expect(widgetsIn("cwpp").at(-1)).toMatchObject({ name: "My widget", text: "Hello", visible: true });
  expect(widgetsIn("cspm")).toHaveLength(2);
});

test("removing a widget hides it but keeps it in the list", () => {
  store().removeWidget("cspm", widgetsIn("cspm")[0]);
  expect(widgetsIn("cspm")).toHaveLength(2);
  expect(widgetsIn("cspm")[0].visible).toBe(false);
});

test("undo brings a removed widget back", () => {
  store().removeWidget("cspm", widgetsIn("cspm")[0]);
  store().undo();
  expect(widgetsIn("cspm")[0].visible).toBe(true);
});

test("ticked widgets are shown and the rest are hidden", () => {
  store().setVisibleWidgets(["workload-alerts"]);
  const shown = store().categories.flatMap((c) => c.widgets).filter((w) => w.visible);
  expect(shown.map((w) => w.id)).toEqual(["workload-alerts"]);
});
