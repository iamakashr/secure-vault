import { useState } from "react";
import { createVaultItem } from "../../../services/vaultService.js";

const useCreateVaultItem = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const createItem = async (itemData) => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await createVaultItem(itemData);
      return data;
    } catch (error) {
      const message =
        error.response?.data?.message || "Could not create vault item.";

      setError(message);
      throw error;
    }
  };
  return {
    createItem,
    isLoading,
    error,
  };
};

export default useCreateVaultItem;
