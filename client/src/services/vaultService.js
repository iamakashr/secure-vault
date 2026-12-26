import apiClient from "./api/client.js";
import { API_ENDPOINT } from "./api/endpoints.js";

export const createVaultItem = async (itemData) => {
  const response = await apiClient.post(API_ENDPOINT.VAULT.CREATE, itemData);

  return response.data;
};

export const getVaultItems = async () => {
  const response = await apiClient.get(API_ENDPOINT.VAULT.GET_ALL);

  return response.data;
};

export const getVaultItemById = async (itemId) => {
  const response = await apiClient.get(API_ENDPOINT.VAULT.GET_BY_ID(itemId));
  return response.data;
};

export const updateVaultItemById = async (itemId, updatedData) => {
  const response = await apiClient.patch(
    API_ENDPOINT.VAULT.UPDATE(itemId),
    updatedData,
  );
  return response.data;
};

export const deleteVaultItemById = async (itemId) => {
  const response = await apiClient.delete(API_ENDPOINT.VAULT.DELETE(itemId));
  return response.data;
};
