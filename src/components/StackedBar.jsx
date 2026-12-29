import Legend from "./Legend.jsx";

export default function StackedBar({ data, unit }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <div>
      <p className="mb-3 text-sm">
        <strong className="mr-1 text-2xl font-semibold">{total.toLocaleString()}</strong> {unit}
      </p>
      <div className="mb-4 flex h-3.5 overflow-hidden rounded">
        {data.map((item) => (
          // flexGrow shares the width in proportion to each value.
          <div key={item.label} style={{ flexGrow: item.value, background: item.color }} />
        ))}
      </div>
      <Legend data={data} />
    </div>
  );
}
