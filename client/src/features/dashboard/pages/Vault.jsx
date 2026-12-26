import { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import useGetVaultItems from "../hooks/useGetVaultItems.js";
import VaultItemCard from "../components/vault/VaultItemCard.jsx";
import VaultItemList from "../components/vault/VaultItemList.jsx";
import VaultEmptyState from "../components/vault/VaultEmptyState.jsx";
import VaultPagination from "../components/vault/VaultPagination.jsx";
import VaultToolbar from "../components/vault/VaultToolbar.jsx";
import DeleteVaultItemDialog from "../components/vault/DeleteVaultItemDialog.jsx";
import VaultItemFormModal from "../components/vault/VaultItemFormModal.jsx";
import VaultItemDetailsDrawer from "../components/vault/VaultItemDetailsDrawer.jsx";
import Toast from "../../../components/ui/Toast.jsx";
import useDeleteVaultItem from "../hooks/useDeleteVaultItem.js";

const categoryTypes = {
  All: "all",
  Logins: "login",
  Cards: "card",
  Notes: "note",
  Identities: "identity",
};

const Vault = () => {
  const { vaultRefreshKey } = useOutletContext() || {};
  const { vaultItems, setVaultItems, isLoading, error, fetchVaultItems } =
    useGetVaultItems();
  const {
    deleteVaultItem,
    isLoading: isDeleting,
    error: deleteError,
  } = useDeleteVaultItem();

  useEffect(() => {
    fetchVaultItems();
  }, [vaultRefreshKey]);

  const [activeCategory, setActiveCategory] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState("updated");

  const [openMenuId, setOpenMenuId] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  const activeSelectedItem =
    vaultItems.find((item) => item._id === selectedItem?._id) || null;

  const handleSaveEdit = (updatedItem) => {
    setVaultItems((currentItems) =>
      currentItems.map((vaultItem) =>
        vaultItem._id === updatedItem._id ? updatedItem : vaultItem,
      ),
    );
    setItemToEdit(null);
    setToastMessage("Vault item updated successfully.");
    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  const handleToggleFavorite = (clickedItem) => {
    setVaultItems((currentItems) =>
      currentItems.map((vaultItem) =>
        vaultItem._id === clickedItem._id
          ? { ...vaultItem, favorite: !vaultItem.favorite }
          : vaultItem,
      ),
    );
  };

    const handleConfirmDelete = async () => {
      if (!itemToDelete) return;

      const deleted = await deleteVaultItem(itemToDelete._id);
      if (!deleted) return;

      setVaultItems((currentItems) =>
        currentItems.filter((vaultItem) => vaultItem._id !== itemToDelete._id),
      );

      if (currentPage > 1 && paginatedItems.length === 1) {
        setCurrentPage((prev) => prev - 1);
      }

      if (selectedItem?._id === itemToDelete._id) {
        setSelectedItem(null);
      }

      setItemToDelete(null);
      setToastMessage("Vault item deleted successfully.");
      setTimeout(() => {
        setToastMessage("");
      }, 3000);
    };


  const filteredItems =
    activeCategory === "All"
      ? vaultItems
      : vaultItems.filter(
          (item) => item.type === categoryTypes[activeCategory],
        );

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

  if (isLoading) {
    return <p>Loading vault items...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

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
                  <VaultItemCard
                    key={item._id}
                    item={item}
                    openMenuId={openMenuId}
                    setOpenMenuId={setOpenMenuId}
                    onSelect={setSelectedItem}
                    onEdit={(item) => {
                      setSelectedItem(null);
                      setItemToEdit(item);
                    }}
                    onToggleFavorite={handleToggleFavorite}
                    onDelete={setItemToDelete}
                  />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-4">
                {paginatedItems.map((item) => (
                  <VaultItemList
                    key={item._id}
                    item={item}
                    openMenuId={openMenuId}
                    setOpenMenuId={setOpenMenuId}
                    onSelect={setSelectedItem}
                    onEdit={(item) => {
                      setSelectedItem(null);
                      setItemToEdit(item);
                    }}
                    onToggleFavorite={handleToggleFavorite}
                    onDelete={setItemToDelete}
                  />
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

      <VaultItemDetailsDrawer
        item={activeSelectedItem}
        onClose={() => setSelectedItem(null)}
        onEdit={setItemToEdit}
        onToggleFavorite={handleToggleFavorite}
        onDelete={setItemToDelete}
      />

      <VaultItemFormModal
        isOpen={Boolean(itemToEdit)}
        initialItem={itemToEdit}
        onClose={() => setItemToEdit(null)}
        onSave={handleSaveEdit}
      />

      <DeleteVaultItemDialog
        item={itemToDelete}
        isDeleting={isDeleting}
        error={deleteError}
        onClose={() => setItemToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      {toastMessage && <Toast message={toastMessage} />}
    </>
  );
};

export default Vault;
