import { LayoutGrid, List } from "lucide-react";
import SelectTrigger from "../../../../components/ui/SelectTrigger";

const categories = ["All", "Logins", "Cards", "Notes", "Identities"];

const sortOptions = [
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
  { value: "updated", label: "Recently updated" },
];

const VaultToolbar = ({
  activeCategory = "All",
  onCategoryChange,
  sortBy = "name-asc",
  onSortChange,
  viewMode = "grid",
  onViewModeChange,
}) => {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange?.(category)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-border bg-bg text-text-dim hover:border-border-intense hover:text-text"
              }`}>
              {category}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <SelectTrigger
          value={sortBy}
          onChange={(val) => onSortChange?.(val)}
          options={sortOptions}
          variant="filled"
          size="sm"
        />

        <div className="inline-flex h-9 items-center overflow-hidden divide-x divide-border rounded-lg border border-border bg-bg-tertiary">
          <button
            type="button"
            onClick={() => onViewModeChange?.("grid")}
            className={`flex h-full w-10 items-center justify-center transition-colors ${
              viewMode === "grid"
                ? "bg-bg-secondary text-text"
                : "text-text-dim hover:text-text"
            }`}>
            <LayoutGrid size={15} />
          </button>

          <button
            type="button"
            onClick={() => onViewModeChange?.("list")}
            className={`flex h-full w-10 items-center justify-center transition-colors ${
              viewMode === "list"
                ? "bg-bg-secondary text-text"
                : "text-text-dim hover:text-text"
            }`}>
            <List size={15} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VaultToolbar;
