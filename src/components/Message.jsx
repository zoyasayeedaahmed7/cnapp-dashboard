import { useEffect } from "react";
import { useDashboardStore } from "../store/useDashboardStore";

// Says what just changed and offers Undo. Disappears after 6 seconds.
export default function Message() {
  const message = useDashboardStore((state) => state.message);
  const categories = useDashboardStore((state) => state.categories);
  const undo = useDashboardStore((state) => state.undo);
  const clearMessage = useDashboardStore((state) => state.clearMessage);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(clearMessage, 6000);
    return () => clearTimeout(timer);
  }, [message, categories, clearMessage]);

  return (
    <div role="status" className="fixed inset-x-4 bottom-5 z-30 flex justify-center">
      {message && (
        <div className="flex max-w-full items-center gap-5 rounded-lg bg-ink px-5 py-3 text-sm text-white shadow-lg">
          <span className="min-w-0 break-words">{message}</span>
          <button onClick={undo} className="shrink-0 font-semibold underline underline-offset-4">
            Undo
          </button>
        </div>
      )}
    </div>
  );
}
