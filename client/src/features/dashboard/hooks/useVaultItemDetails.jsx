import { useState } from "react";
import { getVaultItemById } from "../../../services/vaultService.js";

const useVaultItemDetails = () => {
  const [itemDetails, setItemDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchItemDetails = async (itemId) => {
    try {
      setIsLoading(true);
      setError(null);
      const res = await getVaultItemById(itemId);
      const details = res?.data || res;
      setItemDetails(details);
      return details;
    } catch (err) {
      const message =
        err.response?.data?.message || "Failed to load item details.";
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  return { fetchItemDetails, itemDetails, isLoading, error };
};

export default useVaultItemDetails;
