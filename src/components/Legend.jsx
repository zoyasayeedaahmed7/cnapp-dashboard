export default function Legend({ data }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted">
      {data.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-sm" style={{ background: item.color }} />
          {item.label} <span className="font-medium text-ink">{item.value}</span>
        </li>
      ))}
    </ul>
  );
}
