import { ChevronLeft, ChevronRight } from "lucide-react";

const VaultPagination = () => {
  return (
    <div className="flex items-center justify-between pt-4 text-sm">
      <p className="text-text-dim">
        Page <span className="font-semibold text-text">1</span> of{" "}
        <span className="font-semibold text-text">5</span> · 34 items
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled
          className="inline-flex h-9 w-24 items-center justify-center gap-1 rounded-lg border border-border/60 bg-bg-tertiary/50 px-2 py-1.5 font-medium text-text-faint opacity-60 cursor-not-allowed">
          <ChevronLeft size={14} />
          Previous
        </button>

        <button
          type="button"
          className="h-9 w-9 rounded-lg bg-accent font-semibold text-bg">
          1
        </button>

        <button
          type="button"
          className="h-9 w-9 rounded-lg border border-border bg-bg-tertiary font-medium text-text-dim transition-colors hover:border-border-intense hover:bg-bg-secondary hover:text-dim">
          2
        </button>

        <span className="px-1 text-text-faint">...</span>

        <button
          type="button"
          className="h-9 w-9 rounded-lg border border-border bg-bg-tertiary font-medium text-text-dim transition-colors hover:border-border-intense hover:bg-bg-secondary hover:text-dim">
          5
        </button>

        <button
          type="button"
          className="inline-flex h-9 w-24 items-center justify-center gap-1 rounded-lg border border-border bg-bg-tertiary px-2 py-1.5 font-medium text-text-dim transition-colors hover:border-border-intense hover:bg-bg-secondary hover:text-dim">
          Next
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default VaultPagination;
