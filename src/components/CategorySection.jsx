import WidgetCard from "./WidgetCard.jsx";

export default function CategorySection({ category, onAddWidget }) {
  const visibleWidgets = category.widgets.filter((widget) => widget.visible);

  return (
    <section className="mb-10" aria-label={category.name}>
      <h2 className="font-semibold">{category.name} ({visibleWidgets.length})</h2>
      <p className="mb-3 text-sm text-muted">{category.description}</p>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleWidgets.map((widget) => (
          <WidgetCard key={widget.id} widget={widget} categoryId={category.id} />
        ))}
        <button
          onClick={onAddWidget}
          className="min-h-24 rounded-lg border-2 border-dashed border-[#bcc6dd] text-sm font-medium text-muted hover:border-navy hover:bg-white hover:text-navy md:min-h-52"
        >
          + Add Widget
        </button>
      </div>
    </section>
  );
}
