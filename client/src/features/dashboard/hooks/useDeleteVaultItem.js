import { useState } from "react";
import { deleteVaultItemById } from "../../../services/vaultService.js";

const useDeleteVaultItem = () => {
  const [deletedItem, setDeletedItem] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const deleteVaultItem = async (itemId) => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await deleteVaultItemById(itemId);
      const deleted = res?.data || res;
      setDeletedItem(deleted);
      return deleted;
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to delete the item";
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    deletedItem,
    isLoading,
    deleteVaultItem,
    error,
  };
};

export default useDeleteVaultItem;
