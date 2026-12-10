const VaultEmptyState = () => {
  return (
    <div className=" mt-8 flex flex-col items-center justify-center rounded-xl border border-dashed border-border-intense bg-bg px-6 py-15 text-center">
      <h2 className="text-base font-bold text-text">No items found</h2>
      <p className="mt-1.5 text-sm text-text-dim">
        Try a different search or filter, or add a new item.
      </p>
    </div>
  );
};

export default VaultEmptyState;
