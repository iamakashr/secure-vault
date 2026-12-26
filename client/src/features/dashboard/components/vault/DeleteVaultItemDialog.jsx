const DeleteVaultItemDialog = ({
  item,
  isDeleting = false,
  error = null,
  onClose,
  onConfirm,
}) => {
  if (!item) return null;

  return (
    <div
      onClick={() => {
        if (!isDeleting) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060a11]/75 p-4 backdrop-blur-[2px]">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-border bg-bg-tertiary p-6 shadow-2xl">
        <h3 className="text-lg font-bold text-text">Delete "{item.title}"?</h3>
        <p className="mt-2 text-sm text-text-dim">
          This removes the item from your vault. You can't undo this.
        </p>

        {error && <p className="mt-3 text-sm text-danger">{error}</p>}

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="rounded-lg border border-border bg-bg-secondary px-4 py-2 text-sm font-medium text-text hover:bg-surface-raised disabled:cursor-not-allowed disabled:opacity-50">
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="rounded-lg border border-danger/40 bg-danger-soft px-4 py-2 text-sm font-medium text-danger hover:bg-danger/20 disabled:cursor-not-allowed disabled:opacity-50">
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteVaultItemDialog;
