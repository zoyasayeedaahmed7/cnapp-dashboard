import { useDashboardStore } from "../store/useDashboardStore";

// Short help for first-time users. Once closed, it stays closed.
export default function Tip() {
  const showTip = useDashboardStore((state) => state.showTip);
  const hideTip = useDashboardStore((state) => state.hideTip);

  if (!showTip) return null;

  return (
    <div className="mb-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-lg bg-[#dfe5fb] px-5 py-4 text-sm">
      <p>
        <strong className="font-semibold">Make this page yours.</strong> Press{" "}
        <strong className="font-semibold">+ Add Widget</strong> to add a box and{" "}
        <strong className="font-semibold">✕</strong> to remove one. Changed your mind? Press Undo.
      </p>
      <button onClick={hideTip} className="rounded-md px-3 py-1.5 font-medium text-navy hover:bg-white/60">
        Got it
      </button>
    </div>
  );
}
