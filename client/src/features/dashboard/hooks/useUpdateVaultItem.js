import { useState } from "react";
import { updateVaultItemById } from "../../../services/vaultService";

const useUpdateVaultItem = () => {
  const [updatedItem, setUpdatedItem] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateVaultItem = async (itemId, updatedData) => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await updateVaultItemById(itemId, updatedData);
      const updated = res?.data || res;
      setUpdatedItem(updated);
      return updated;
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to Update the Item";
      setError(message);
      return null;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    updatedItem,
    isLoading,
    updateVaultItem,
    error,
  };
};

export default useUpdateVaultItem;
