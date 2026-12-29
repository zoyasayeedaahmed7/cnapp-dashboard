import { useDashboardStore } from "../store/useDashboardStore";
import DonutChart from "./DonutChart.jsx";
import StackedBar from "./StackedBar.jsx";

// The "type" in the JSON decides what goes inside the card.
function WidgetBody({ widget }) {
  switch (widget.type) {
    case "donut":
      return <DonutChart data={widget.data} />;
    case "bar":
      return <StackedBar data={widget.data} unit={widget.unit} />;
    case "text":
      return <p className="text-sm leading-6 break-words whitespace-pre-wrap">{widget.text}</p>;
    default:
      return <p className="m-auto text-sm text-muted">No graph data available!</p>;
  }
}

export default function WidgetCard({ widget, categoryId }) {
  const removeWidget = useDashboardStore((state) => state.removeWidget);

  return (
    <article
      id={widget.id}
      tabIndex={-1}
      className="flex min-h-52 flex-col rounded-lg border border-line bg-white p-5 focus:outline-2 focus:outline-navy"
    >
      <div className="mb-4 flex items-start justify-between gap-2">
        <h3 className="min-w-0 text-sm font-semibold break-words">{widget.name}</h3>
        <button
          title="Remove"
          aria-label={`Remove ${widget.name}`}
          onClick={() => removeWidget(categoryId, widget)}
          className="-mt-1.5 -mr-1.5 size-8 shrink-0 rounded-md text-muted hover:bg-red-50 hover:text-red-700"
        >
          ✕
        </button>
      </div>
      <WidgetBody widget={widget} />
    </article>
  );
}
