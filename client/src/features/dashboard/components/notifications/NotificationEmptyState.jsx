import { ShieldCheck } from "lucide-react";

const NotificationEmptyState = () => {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-6 text-center">
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-success/20 bg-success/10">
        <ShieldCheck size={24} strokeWidth={1.7} className="text-success" />
      </div>

      <h3 className="text-sm font-semibold text-text">You're all clear!</h3>

      <p className="mt-1.5 max-w-55 text-xs leading-relaxed text-text-dim">
        No security notifications right now. We'll let you know if anything
        needs your attention.
      </p>
    </div>
  );
};

export default NotificationEmptyState;
