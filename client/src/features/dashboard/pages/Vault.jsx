import { useState } from "react";
import { vaultData } from "../data/vaultData.js";
import VaultItemCard from "../components/vault/VaultItemCard.jsx";
import VaultItemGrid from "../components/vault/VaultItemGrid.jsx";
import VaultEmptyState from "../components/vault/VaultEmptyState.jsx";
import VaultPagination from "../components/vault/VaultPagination.jsx";
import VaultToolbar from "../components/vault/VaultToolbar.jsx";

const categoryTypes = {
  All: "all",
  Logins: "login",
  Cards: "card",
  Notes: "note",
  Identities: "identity",
};

const Vault = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("name-asc");

  const filteredItems =
    activeCategory === "All"
      ? vaultData
      : vaultData.filter((item) => item.type === categoryTypes[activeCategory]);

  // Sorting
  const sortedItems = [...filteredItems].sort((a, b) => {
    switch (sortBy) {
      case "name-asc":
        return a.title.localeCompare(b.title);

      case "name-desc":
        return b.title.localeCompare(a.title);

      case "updated":
        return new Date(b.updatedAt) - new Date(a.updatedAt);

      default:
        return 0;
    }
  });

  // Pagination
  const itemsPerPage = viewMode === "grid" ? 8 : 5;

  const totalPages = Math.ceil(sortedItems.length / itemsPerPage);

  const startIndex = (currentPage - 1) * itemsPerPage;

  const paginatedItems = sortedItems.slice(
    startIndex,
    startIndex + itemsPerPage,
  );

  return (
    <>
      <div className="flex flex-col min-h-[calc(100vh-8rem)]">
        <div className="mb-6">
          <h1 className="text-4xl font-bold text-text">Your vault</h1>
          <p className="text-text-dim text-sm mt-1">
            Showing {paginatedItems.length} of {sortedItems.length} items
          </p>
        </div>

        <VaultToolbar
          activeCategory={activeCategory}
          onCategoryChange={(category) => {
            setActiveCategory(category);
            setCurrentPage(1);
          }}
          sortBy={sortBy}
          onSortChange={(sort) => {
            setSortBy(sort);
            setCurrentPage(1);
          }}
          viewMode={viewMode}
          onViewModeChange={(mode) => {
            setViewMode(mode);
            setCurrentPage(1);
          }}
        />

        {filteredItems.length === 0 ? (
          <VaultEmptyState />
        ) : (
          <div className="pt-8 flex-1 flex flex-col">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-12 gap-4">
                {paginatedItems.map((item) => (
                  <VaultItemCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-4">
                {paginatedItems.map((item) => (
                  <VaultItemGrid key={item.id} item={item} />
                ))}
              </div>
            )}

            <div className="mb-1 mt-auto border-t border-border" />

            <VaultPagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={sortedItems.length}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default Vault;
