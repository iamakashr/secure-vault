import apiClient from "./api/client.js";
import { API_ENDPOINT } from "./api/endpoints.js";

export const createVaultItem = async (itemData) => {
  const response = await apiClient.post(API_ENDPOINT.VAULT.CREATE, itemData);

  return response.data;
};
