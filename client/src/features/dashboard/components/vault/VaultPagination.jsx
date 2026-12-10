import { ChevronLeft, ChevronRight } from "lucide-react";

const VaultPagination = ({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-between pt-4 text-sm">
      <p className="text-text-dim">
        Page <span className="font-semibold text-text">{currentPage}</span> of{" "}
        <span className="font-semibold text-text">{totalPages}</span> ·{" "}
        {totalItems} items
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="inline-flex h-9 w-24 items-center justify-center gap-1 rounded-lg border border-border/60 bg-bg-tertiary/50 px-2 py-1.5 font-medium text-text-dim transition-colors hover:border-border-intense hover:bg-bg-secondary disabled:opacity-60 disabled:cursor-not-allowed">
          <ChevronLeft size={14} />
          Previous
        </button>

        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`h-9 w-9 rounded-lg font-medium transition-colors ${
              currentPage === page
                ? "bg-accent font-semibold text-bg"
                : "border border-border bg-bg-tertiary text-text-dim hover:border-border-intense hover:bg-bg-secondary"
            }`}>
            {page}
          </button>
        ))}

        <button
          type="button"
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="inline-flex h-9 w-24 items-center justify-center gap-1 rounded-lg border border-border bg-bg-tertiary px-2 py-1.5 font-medium text-text-dim transition-colors hover:border-border-intense hover:bg-bg-secondary disabled:opacity-60 disabled:cursor-not-allowed">
          Next
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default VaultPagination;
