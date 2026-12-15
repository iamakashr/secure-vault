const DeleteVaultItemDialog = ({ item, onClose, onConfirm }) => {
  if (!item) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl border border-border bg-bg-tertiary p-6 shadow-2xl">
        <h3 className="text-lg font-bold text-text">Delete "{item.title}"?</h3>
        <p className="mt-2 text-sm text-text-dim">
          This removes the item from your vault. You can't undo this.
        </p>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border bg-bg-secondary px-4 py-2 text-sm font-medium text-text hover:bg-surface-raised">
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-lg border border-danger/40 bg-danger-soft px-4 py-2 text-sm font-medium text-danger hover:bg-danger/20">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteVaultItemDialog;
