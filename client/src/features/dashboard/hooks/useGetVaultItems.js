import { useState } from "react";
import { getVaultItems } from "../../../services/vaultService.js";

const useGetVaultItems = () => {
  
  const [vaultItems, setVaultItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchVaultItems = async () => {
    try {
      setIsLoading(true);
      setError(null);

      const data = await getVaultItems();

      setVaultItems(data.data);
    } catch (error) {
      const message =
        error.response?.data?.message || "Could not fetch vault items.";

      setError(message);
    } finally {
      setIsLoading(false);
    }
  };
  return {
    fetchVaultItems,
    setVaultItems,
    vaultItems,
    isLoading,
    error,
  };
};

export default useGetVaultItems;
