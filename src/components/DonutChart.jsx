import Legend from "./Legend.jsx";

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Each slice is a full circle with a dashed outline. The dash is as long as
// the slice, and the offset moves it to where the previous slice ended.
export default function DonutChart({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let used = 0;

  const slices = data.map((item) => {
    const length = total ? (item.value / total) * CIRCUMFERENCE : 0;
    const slice = { ...item, length, offset: -used };
    used += length;
    return slice;
  });

  return (
    <div className="flex items-center gap-5">
      <svg viewBox="0 0 100 100" className="size-32 shrink-0" role="img" aria-label={`Total ${total}`}>
        <g transform="rotate(-90 50 50)" fill="none" strokeWidth="14">
          {slices.map((slice) => (
            <circle
              key={slice.label}
              cx="50"
              cy="50"
              r={RADIUS}
              stroke={slice.color}
              strokeDasharray={`${slice.length} ${CIRCUMFERENCE}`}
              strokeDashoffset={slice.offset}
            />
          ))}
        </g>
        <text x="50" y="49" textAnchor="middle" fontSize="14" fontWeight="600">{total}</text>
        <text x="50" y="61" textAnchor="middle" fontSize="9">Total</text>
      </svg>
      <Legend data={data} />
    </div>
  );
}
